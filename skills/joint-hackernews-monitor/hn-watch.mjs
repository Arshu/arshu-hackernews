// joint-hackernews-monitor: the Watch core, used by hn-monitor.mjs (no browser, no daemon, no Claude tokens).
// Read-only polling of HN's public Algolia search; nothing is sent to HN and nothing is posted. Events live in a state
// file; the baseline of a watch is the moment it was added. OS notifications are opt-in, batched, silent in quiet hours,
// and carry only counts: never a comment's text, an author or a title.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

export const nowS = () => Math.floor(Date.now() / 1000);
const plain = (h) => String(h || '').replace(/<[^>]+>/g, ' ').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const isQuestion = (t) => /\?(\s|$|["')])/.test(t);          // free and rough: a question mark; the user decides what needs a reply
export const alg = async (q) => {
  const r = await fetch(`https://hn.algolia.com/api/v1/${q}`, { signal: AbortSignal.timeout(10000) });
  if (!r.ok) throw new Error(`Algolia answered ${r.status}`);
  return (await r.json()).hits || [];
};

// ---- notifications
const KIND_WORDS = { reply: ['reply', 'replies'], comment: ['new comment', 'new comments'], mention: ['mention', 'mentions'], activity: ['new item from a followed user', 'new items from followed users'] };
// Pure: is a notification due now, and what does it say? `hour` is the local hour (0-23). Quiet hours wrap midnight.
export function notifyPlan(events, state, n, nowSec, hour) {
  if (!n || !n.on) return null;
  const pending = events.filter((e) => !e.seen && !e.notified);
  if (!pending.length) return null;
  const qs = Number(n.quietStart), qe = Number(n.quietEnd);
  const quiet = qs !== qe && (qs < qe ? hour >= qs && hour < qe : hour >= qs || hour < qe);
  if (quiet) return null;
  if (nowSec - (state.lastNotify || 0) < Math.max(1, Number(n.batchMinutes) || 10) * 60) return null;
  const by = {};
  for (const e of pending) by[e.kind] = (by[e.kind] || 0) + 1;
  const parts = Object.keys(by).map((k) => `${by[k]} ${(KIND_WORDS[k] || [k, k])[by[k] === 1 ? 0 : 1]}`);
  const questions = pending.filter((e) => e.question).length;
  return { pending, title: 'Hacker News', body: parts.join(', ') + (questions ? ` (${questions} look${questions === 1 ? 's' : ''} like a question)` : '') };
}
// The body is built from counts only, but it still travels in environment variables, never inside a command line.
export function osNotify(title, body) {
  const env = { ...process.env, HN_T: title, HN_B: body };
  let child;
  if (process.platform === 'win32') {
    const ps = `[Windows.UI.Notifications.ToastNotificationManager, Windows.UI.Notifications, ContentType = WindowsRuntime] | Out-Null
$t = [Windows.UI.Notifications.ToastNotificationManager]::GetTemplateContent('ToastText02')
$x = $t.GetElementsByTagName('text')
$x.Item(0).AppendChild($t.CreateTextNode($env:HN_T)) | Out-Null
$x.Item(1).AppendChild($t.CreateTextNode($env:HN_B)) | Out-Null
[Windows.UI.Notifications.ToastNotificationManager]::CreateToastNotifier('{1AC14E77-02E7-4E5D-B744-2EB1AE5198B7}\\WindowsPowerShell\\v1.0\\powershell.exe').Show([Windows.UI.Notifications.ToastNotification]::new($t))`;
    child = spawn('powershell.exe', ['-NoProfile', '-NonInteractive', '-EncodedCommand', Buffer.from(ps, 'utf16le').toString('base64')], { env, stdio: 'ignore', windowsHide: true });
  } else if (process.platform === 'darwin') {
    child = spawn('osascript', ['-e', 'display notification (system attribute "HN_B") with title (system attribute "HN_T")'], { env, stdio: 'ignore' });
  } else {
    child = spawn('notify-send', [title, body], { env, stdio: 'ignore' });
  }
  return new Promise((resolve) => { child.on('error', (e) => resolve({ ok: false, error: e.message })); child.on('exit', (c) => resolve(c === 0 ? { ok: true } : { ok: false, error: `notifier exited ${c}` })); });
}

// ---- the watcher
export function createWatcher({ file, getOptions, saveOptions, onChange = () => {}, log = () => {} }) {
  const readJson = (f, d) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return d; } };
  const state = readJson(file, { events: [], since: {}, error: '', checked: 0, lastNotify: 0 });
  const save = () => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, JSON.stringify(state, null, 2)); };
  const items = () => getOptions().watch.items;

  const event = (w, kind, hit) => {
    const key = `${w.id}:${hit.objectID}`;
    if (state.events.some((e) => e.key === key)) return 0;
    const text = plain(hit.comment_text || hit.story_text || hit.title || '');
    state.events.push({ key, watch: w.id, label: w.label, kind, id: String(hit.objectID), root: String(hit.story_id || hit.objectID), rootTitle: String(hit.story_title || hit.title || '').slice(0, 120),
      author: String(hit.author || ''), preview: text.slice(0, 140), question: kind !== 'mention' && isQuestion(text), at: hit.created_at_i || nowS(), seen: false, notified: false });
    return 1;
  };
  const pollOne = async (w) => {
    const since = (k) => state.since[`${w.id}:${k}`] ?? state.since[w.id] ?? nowS();
    const bump = (k, t) => { state.since[`${w.id}:${k}`] = Math.max(since(k), t || 0); };
    const begin = (k) => { if (state.since[`${w.id}:${k}`] === undefined) state.since[`${w.id}:${k}`] = state.since[w.id] ?? nowS(); };
    let added = 0;
    if (w.type === 'thread') {
      for (const h of await alg(`search_by_date?tags=comment,story_${w.value}&numericFilters=created_at_i>${since('t')}&hitsPerPage=50`)) { added += event(w, 'comment', h); bump('t', h.created_at_i); }
    } else if (w.type === 'keyword') {
      for (const h of await alg(`search_by_date?query=${encodeURIComponent(w.value)}&tags=(story,comment)&numericFilters=created_at_i>${since('k')}&hitsPerPage=30`)) { added += event(w, 'mention', h); bump('k', h.created_at_i); }
    } else if (w.type === 'user') {
      for (const h of await alg(`search_by_date?tags=author_${w.value}&numericFilters=created_at_i>${since('u')}&hitsPerPage=30`)) { added += event(w, 'activity', h); bump('u', h.created_at_i); }
    } else if (w.type === 'me') {
      const me = w.value;
      for (const c of await alg(`search_by_date?tags=comment,author_${me}&numericFilters=created_at_i>${nowS() - 3 * 86400}&hitsPerPage=10`)) {   // direct replies to my recent comments
        const k = `c${c.objectID}`; begin(k);
        for (const h of await alg(`search_by_date?tags=comment&numericFilters=parent_id=${c.objectID},created_at_i>${since(k)}&hitsPerPage=20`)) { if (h.author !== me) added += event(w, 'reply', h); bump(k, h.created_at_i); }
      }
      for (const s of await alg(`search_by_date?tags=story,author_${me}&numericFilters=created_at_i>${nowS() - 7 * 86400}&hitsPerPage=5`)) {      // everything new under my submissions
        const k = `s${s.objectID}`; begin(k);
        for (const h of await alg(`search_by_date?tags=comment,story_${s.objectID}&numericFilters=created_at_i>${since(k)}&hitsPerPage=50`)) { if (h.author !== me) added += event(w, 'comment', h); bump(k, h.created_at_i); }
      }
    }
    return added;
  };

  // after a poll (and on the quiet-hours boundary): send one batched notification if the user opted in and it is due
  const notifyTick = async () => {
    const d = new Date();
    const plan = notifyPlan(state.events, state, getOptions().watch.notify, nowS(), d.getHours());
    if (!plan) return null;
    const r = await osNotify(plan.title, plan.body);
    if (r.ok) { for (const e of plan.pending) e.notified = true; state.lastNotify = nowS(); save(); }
    else log('notification failed: ' + r.error);
    return { ...r, body: plan.body };
  };

  let pollP = null;
  const doPoll = async () => {
    const before = JSON.stringify([state.error, state.events.length]);
    let error = '';
    for (const w of items()) { try { await pollOne(w); } catch (e) { error = `${w.label}: ${e.message}`; } }
    state.error = error; state.checked = nowS();
    state.events = state.events.sort((a, b) => a.at - b.at).slice(-200);
    save();
    await notifyTick();
    if (JSON.stringify([state.error, state.events.length]) !== before) onChange();
  };
  // one poll at a time; a caller during a poll waits for that one (so `watch poll` returns the finished state)
  const poll = () => pollP || (items().length ? (pollP = doPoll().finally(() => { pollP = null; })) : Promise.resolve());

  const add = (type, value) => {
    const options = getOptions();
    type = String(type); value = String(value || '').trim();
    if (type === 'me') value = value || options.identity.user;
    if (type === 'thread') value = (value.match(/(\d{3,12})\s*$/) || [])[1] || value;
    const user = /^[A-Za-z0-9_-]{2,15}$/, ok = { me: user, user, thread: /^\d{3,12}$/, keyword: /^[\w .+#@/-]{2,60}$/ }[type];
    if (!ok || !ok.test(value)) return { ok: false, error: type === 'me' && !value ? 'your HN name is read from the page header once you are logged in in the window; or: watch add me <name>' : `bad ${type}: ${value}` };
    if (options.watch.items.some((w) => w.type === type && w.value.toLowerCase() === value.toLowerCase())) return { ok: true, duplicate: true };
    const id = `${type}-${value}`.toLowerCase().replace(/[^\w-]/g, '');
    options.watch.items.push({ id, type, value, label: type === 'me' ? `me (${value})` : `${type} ${value}` });
    state.since[id] = nowS();
    saveOptions(); save(); onChange();
    return { ok: true, id };
  };
  const remove = (id) => {
    const options = getOptions(), n = options.watch.items.length;
    options.watch.items = options.watch.items.filter((w) => w.id !== id);
    if (options.watch.items.length === n) return { ok: false, error: `no watch "${id}"` };
    state.events = state.events.filter((e) => e.watch !== id);
    for (const k of Object.keys(state.since)) if (k === id || k.startsWith(id + ':')) delete state.since[k];
    saveOptions(); save(); onChange();
    return { ok: true };
  };
  const seen = (key) => {
    for (const e of state.events) if (!key || key === 'all' || e.key === key) e.seen = true;
    save(); onChange();
    return { ok: true };
  };
  const view = () => ({ items: items(), unseen: state.events.filter((e) => !e.seen).length, events: state.events.slice(-40).reverse(), error: state.error, checked: state.checked });
  return { state, poll, add, remove, seen, view, notifyTick };
}
