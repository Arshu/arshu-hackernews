// arshu-hackernews: records the walkthrough, or runs and records the verification. The dock's two buttons start it, or:
//   node walkthrough.mjs walkthrough|verify [id ...]
// No assistant drives it; the parts that need one are answered by the terminal agent running the skill (costs its tokens; HN_NO_AI=1 skips the
// verification's AI checks). It plays in a new tab of the session's browser, so it can be watched (do not use
// Hacker News in that window meanwhile). The user's options, bookmarks and annotations are set aside first (hn.mjs backup), the run
// starts clean, and they are put back afterwards, also after a failure. Nothing is written to Hacker News.
// Output, under the working folder: ArshuCaptures/hn-<mode>/  (one GIF per part, report.md). GIFs need ffmpeg; the checks do not.
import { createRequire } from 'node:module';
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { flattenThread } from './hn-worker.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const HN = 'https://news.ycombinator.com/';
const [mode, ...only] = process.argv.slice(2);
if (!['walkthrough', 'verify', 'wait', 'thread'].includes(mode)) { console.error('usage: node walkthrough.mjs walkthrough|verify [id ...] | wait [seconds] | thread <item id>'); process.exit(2); }
const OUT = path.resolve('ArshuCaptures', `hn-${mode}`);
const OS = { win32: 'win64', darwin: 'osxarm64' }[process.platform] || 'linux64';
const cell = (t) => String(t || '').replace(/\|/g, '/').replace(/\s+/g, ' ');
const pageName = (p) => `${p.id}-${p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48)}.md`;
function writePage(p, r) {
  const section = (title, text) => (text ? [`## ${title}`, text, ''] : []);
  fs.mkdirSync(path.join(OUT, OS), { recursive: true });
  fs.writeFileSync(path.join(OUT, OS, pageName(p)), [`# ${p.id} ${p.title}`, '',
    ...section('What it does', p.what || p.task), ...section('Who gets it', p.who), ...section('Cost', p.cost || 'No assistant request is made.'),
    ...section('How to verify', (p.verify || p.steps.filter((s) => s.name).map((s) => s.name)).map((v, i) => `${i + 1}. ${v}`).join('\n')),
    ...section('What must NOT happen', p.mustNot || 'Nothing is written to Hacker News (the skill is read-only).'),
    ...section('AI', p.ai ? 'This part uses AI: the assistant answers (or has answered) a request made on the page. Its wording differs from run to run.' : ''),
    ...section('Result', `${r.result} on ${r.date}${r.note ? `: ${r.note}` : ''}`),
    ...section('Evidence', r.media ? `- [page](media/${p.id}.gif) / [mp4](media/${p.id}.mp4)` : 'No recording.'),
    '[Back to the index](../README.md)', ''].join('\n'));
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function loadPlaywright() {
  for (const base of [process.cwd(), path.join(os.homedir(), '.arshu-browser', 'node')]) {
    const require = createRequire(path.join(base, 'arshu-hackernews.cjs'));
    for (const name of ['playwright', 'playwright-core']) { try { return require(require.resolve(name)); } catch { /* next */ } }
  }
  throw new Error('no Playwright: run  node <skills>/arshu-browser/browser.mjs setup');
}


// ------------------------------------------------------------------ the parts of the walkthrough (verification: verification.json)
const click = (selector, hold = 1.5) => ({ do: 'click', selector, hold });
const open = (url, hold = 2) => ({ do: 'open', url, hold });
const see = (name, text, hold = 2) => ({ do: 'pageEval', name, text, hold });
const dock = [see('the dock opens', "(()=>{if(!document.documentElement.classList.contains('hn-open'))document.getElementById('hn-tab').click();return true})()", 1)];
const thread = [
  see('a discussion was opened', "(()=>{const a=[...document.querySelectorAll('.subline a[href^=\"item?id=\"]')].find(x=>{const n=parseInt(x.textContent);return n>=30&&n<=90});if(!a)return false;location.href=a.href;return true})()", 1),
  see('the thread is shown', "location.pathname==='/item'&&!!document.getElementById('hn-tab')", 1),
];
const WALKTHROUGH = [
  { id: '00', title: 'Open Hacker News', steps: [open(HN + 'news'), see('the HN tab is on the page', "!!document.getElementById('hn-tab')", 3)] },
  { id: '01', title: 'The dock', steps: [open(HN + 'news', 1), click('#hn-tab', 2),
    { do: 'select', selector: '[data-opt="dock"]', value: 'left', hold: 2 }, { do: 'select', selector: '[data-opt="dock"]', value: 'right', hold: 2 }] },
  { id: '02', title: 'Front page signals', steps: [open(HN + 'news', 1), see('topic rows are coloured', "document.querySelectorAll('tr.hn-g').length>0", 4)] },
  { id: '03', title: 'Topic groups', steps: [open(HN + 'news', 1), ...dock, click('#hn-panel .chip', 3), click('#hn-panel .chip', 2)] },
  { id: '04', title: 'Article summary', ai: true, steps: [open(HN + 'news', 1),
    see('the book button of an article was pressed', "(()=>{const b=[...document.querySelectorAll('[data-article]')].find(x=>{const r=document.querySelector('tr.athing[id=\"'+x.dataset.article+'\"]'),a=r&&r.querySelector('.titleline a');return a&&/^https?:/.test(a.getAttribute('href'))&&r.querySelector('.sitestr')&&!/pdf|youtube|twitter|x\\.com/i.test(a.href)});if(!b)return false;window.__hnArt=b.dataset.article;b.scrollIntoView({block:'center'});b.click();return true})()", 2),
    { do: 'assistant' },
    see('the row shows the reading time', "!!document.getElementById(window.__hnArt).nextElementSibling.querySelector('.hn-art[title]:not([data-article]):not(.hn-queued)')", 1),
    { do: 'tip', script: "document.getElementById(window.__hnArt).nextElementSibling.querySelector('.hn-art[title]:not([data-article]):not(.hn-queued)')", hold: 3 }] },
  { id: '05', title: 'Reading a thread', steps: [open(HN + 'news', 1),
    see('a discussion was opened', "(()=>{const a=[...document.querySelectorAll('.subline a[href^=\"item?id=\"]')].find(x=>{const n=parseInt(x.textContent);return n>=30&&n<=200});if(!a)return false;location.href=a.href;return true})()", 2),
    see('the thread is shown', "location.pathname==='/item'&&!!document.getElementById('hn-tab')", 2), ...dock,
    { do: 'select', selector: '[data-opt="visual.theme"]', value: 'dark', hold: 3 }, { do: 'select', selector: '[data-opt="visual.theme"]', value: 'sepia', hold: 3 }] },
  { id: '06', title: 'Thread summary', ai: true, steps: [open(HN + 'news', 1), ...thread, ...dock, click('[data-ask="summary"]', 1.5), { do: 'assistant' },
    see('the summary box is on the thread', "(()=>{const b=document.getElementById('hn-sum');if(!b)return false;b.scrollIntoView({block:'start',behavior:'smooth'});return b.querySelectorAll('li').length>0})()", 4)] },
  { id: '07', title: 'Label comments', ai: true, steps: [open(HN + 'news', 1), ...thread, ...dock, click('[data-ask="labels"]', 1.5), { do: 'assistant' },
    see('a labelled comment is shown', "(async()=>{const st=await window.__hnBridge({type:'hello'});const r=[...document.querySelectorAll('tr.comtr')].find(x=>st.annotations.comments[x.id]&&st.annotations.comments[x.id].label!=='good')||[...document.querySelectorAll('tr.comtr')].find(x=>st.annotations.comments[x.id]);if(!r)return false;r.scrollIntoView({block:'center',behavior:'smooth'});return true})()", 4)] },
  { id: '08', title: 'Bookmarks', steps: [open(HN + 'news', 1), ...dock, click('.hn-star', 1.5), click('#hn-allbm', 1), { do: 'pageUse', text: 'arshu-bookmarks' },
    see('the bookmarks page lists it', "location.pathname==='/arshu-bookmarks'&&document.body.innerText.length>40", 3)] },
  { id: '09', title: 'Cost and the guard', steps: [open(HN + 'news', 1),
    see('scrolled to the foot of the page', "(()=>{window.scrollTo({top:document.body.scrollHeight,behavior:'smooth'});return !!document.getElementById('hn-foot')})()", 4)] },
  { id: '10', title: 'Worth joining', steps: [{ do: 'persona', name: 'contributor' }, open(HN + 'news', 1), ...dock,
    see('the dock has the Worth joining list', "document.getElementById('hn-panel').textContent.includes('Worth joining')", 4)] },
];

const TASKS = {
  '00': "Hacker News opens with the skill on the page.",
  '01': "The dock opens and moves to the left and back to the right.",
  '02': "Stories carry topic colours, karma and velocity marks.",
  '03': "A topic chip filters the front page to one group.",
  '04': "The assistant summarises a story's article on request.",
  '06': "The assistant summarises a discussion, citing comments.",
  '07': "The assistant labels comments and folds the low-value ones.",
  '05': "A discussion is read with the dark and sepia themes.",
  '08': "A story is starred and shows on the bookmarks page.",
  '09': "The reminder not to post AI-written text stays at the foot of the page.",
  '10': "The contributor persona lists early, quiet threads worth joining.",
};
for (const p of WALKTHROUGH) p.task = TASKS[p.id];

// ------------------------------------------------------------------ the assistant's part: the terminal agent running this skill (claude,
// codex or pi) answers, never a process of this script. The script writes what it waits for to ASKS; `walkthrough.mjs wait` hands that to
// the agent, which answers with hn.mjs annotate. The script only watches the queue. This costs the session's tokens.
const ASKS = path.join(os.homedir(), '.arshu-hackernews', 'run-asks.json');
const tell = (v) => { fs.mkdirSync(path.dirname(ASKS), { recursive: true }); fs.writeFileSync(ASKS, JSON.stringify({ at: Date.now(), ...v })); };
const NOBODY_S = 180, ANSWER_S = 600;

async function assistant(hn) {
  const rows = () => JSON.parse(hn('requests', '--all').stdout).requests;
  const rids = rows().filter((r) => r.status === 'queued').map((r) => r.rid);
  if (!rids.length) throw new Error('nothing was queued for the assistant');
  tell({ rids });
  console.log('waiting for the terminal agent (walkthrough.mjs wait)');
  const started = Date.now();
  for (;;) {
    await sleep(2000);
    const mine = rows().filter((r) => rids.includes(r.rid));
    if (mine.every((r) => r.status === 'done' || r.status === 'failed')) {
      if (mine.every((r) => r.status === 'failed')) throw new Error('the assistant answered nothing: ' + mine[0].error);
      break;
    }
    const waited = (Date.now() - started) / 1000;
    if (waited > NOBODY_S && mine.every((r) => r.status === 'queued')) throw new Error(`no terminal agent took the request in ${NOBODY_S} s: it must run walkthrough.mjs wait`);
    if (waited > ANSWER_S) throw new Error(`the terminal agent did not finish in ${ANSWER_S} s`);
  }
  fs.rmSync(ASKS, { force: true });
}

// for the agent: blocks until a run needs an answer (exit 0, prints the requests), the run ends (exit 4) or the time is up (exit 3)
async function waitForRun(seconds) {
  const since = Date.now();
  while (Date.now() - since < seconds * 1000) {
    let v = null;
    try { v = JSON.parse(fs.readFileSync(ASKS, 'utf8')); } catch { /* nothing asked */ }
    if (v?.done && v.at >= since) { console.log('the run has finished'); return 4; }
    if (v?.rids) {
      const queue = JSON.parse(fs.readFileSync(path.join(path.dirname(ASKS), 'requests.json'), 'utf8'));
      const open = queue.filter((r) => v.rids.includes(r.rid) && r.status === 'queued');
      if (open.length) { console.log(JSON.stringify({ requests: open })); return 0; }
    }
    await sleep(2000);
  }
  console.log('nothing was asked yet');
  return 3;
}

if (mode === 'wait') process.exit(await waitForRun(Number(only[0]) || 540));
if (mode === 'thread') {
  // the comments of one discussion, read without touching the browser (the run's tab may be elsewhere)
  const reply = await fetch(`https://hn.algolia.com/api/v1/items/${Number(only[0])}`, { signal: AbortSignal.timeout(15000) });
  console.log(JSON.stringify(reply.ok ? flattenThread(await reply.json(), { maxComments: 80, maxChars: 500 }) : { error: `Algolia answered ${reply.status}` }));
  process.exit(reply.ok ? 0 : 1);
}

// ------------------------------------------------------------------ recording: DevTools screencast frames, joined by ffmpeg
const ffmpeg = spawnSync('ffmpeg', ['-version'], { windowsHide: true }).status === 0;
let frames = null, cast = null;
// the launcher's bar shows the user's folder and AI cost, and the record buttons an old status: both kept out of this run's tabs, so out of the recordings
const bare = new WeakSet();
const HIDE = "(()=>{const add=()=>{const s=document.createElement('style');s.textContent='#jc-costbar,#hn-rec{display:none!important}';document.documentElement.appendChild(s)};document.documentElement?add():addEventListener('DOMContentLoaded',add)})()";
async function follow(page) {
  if (!bare.has(page)) { bare.add(page); await page.addInitScript(HIDE); }
  await page.evaluate(HIDE).catch(() => {});
  if (!ffmpeg || !frames || (cast && cast.page === page)) return;
  await cast?.session.send('Page.stopScreencast').catch(() => {});
  const session = await page.context().newCDPSession(page);
  session.on('Page.screencastFrame', (f) => { frames?.push({ data: f.data, at: Date.now() }); session.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {}); });
  await session.send('Page.startScreencast', { format: 'jpeg', quality: 85, maxWidth: 1280, maxHeight: 800 });
  cast = { page, session };
}

// frames arrive only when the picture changes; a still stretch is held at most 3 s, so a wait never becomes a dead zone
function makeMedia(sent, end, base) {
  const list = sent.filter((f, i) => i === 0 || f.data !== sent[i - 1].data);
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'hn-frames-'));
  const lines = [];
  let length = 0;
  list.forEach((f, i) => {
    const name = `${String(i).padStart(5, '0')}.jpg`;
    fs.writeFileSync(path.join(dir, name), Buffer.from(f.data, 'base64'));
    const seconds = Math.min(2.5, Math.max(0.04, ((list[i + 1]?.at ?? end) - f.at) / 1000));
    length += seconds;
    lines.push(`file '${name}'`, `duration ${seconds.toFixed(3)}`);
  });
  lines.push(`file '${String(list.length - 1).padStart(5, '0')}.jpg'`);
  fs.writeFileSync(path.join(dir, 'list.txt'), lines.join('\n'));
  const make = (...out) => {
    const r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', 'list.txt', ...out], { cwd: dir, windowsHide: true, encoding: 'utf8' });
    if (r.status !== 0) throw new Error('ffmpeg: ' + String(r.stderr).trim().split('\n')[0]);
  };
  // whatever stands still in the picture (also when frames differ by a few pixels) lasts at most 2 s; the end is held 1.5 s
  const still = "fps=10,mpdecimate,setpts='if(eq(N,0),0,PREV_OUTPTS+min(PTS-PREV_INPTS,2/TB))',fps=10,tpad=stop_mode=clone:stop_duration=1.5";
  try {
    make('-filter_complex', `${still},scale=960:-2:flags=lanczos,split[a][b];[a]palettegen=max_colors=128[p];[b][p]paletteuse=dither=bayer`, `${base}.gif`);
    make('-vf', `${still},scale=1280:-2`, '-pix_fmt', 'yuv420p', `${base}.mp4`);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
  return Math.round(Number(spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', `${base}.mp4`], { windowsHide: true, encoding: 'utf8' }).stdout) || length);
}

// ------------------------------------------------------------------ main
const hn = (...args) => spawnSync(process.execPath, [path.join(HERE, 'hn.mjs'), ...args], { windowsHide: true, encoding: 'utf8' });
const answer = (r) => { try { return JSON.parse(r.stdout); } catch { return { ok: false, error: (r.stdout + r.stderr).trim().slice(-300) }; } };
const results = [];
let context, before, saved = false, storage = null, first = null;
// the tabs this run opened: the user's own tabs are never driven or closed
const mine = () => context.pages().filter((p) => !before.has(p));
try {
  const { chromium } = loadPlaywright();
  const started = answer(hn('start'));
  if (started.ok === false || !started.cdp) throw new Error('the daemon did not start: ' + started.error);
  context = (await chromium.connectOverCDP(started.cdp)).contexts()[0];
  before = new Set(context.pages());
  first = [...before].pop();
  const backup = answer(hn('backup'));
  if (backup.ok === false) throw new Error(backup.error);
  saved = true;

  let page = await context.newPage();
  await page.goto(HN + 'news', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => !!window.__hnBridge && !!document.getElementById('hn-tab'), null, { timeout: 60000 });
  // the page's own memory (opened stories, the open dock) starts clean too
  storage = await page.evaluate(() => { const own = Object.entries(localStorage).filter(([k]) => k.startsWith('hn-') || k === 'vt'); for (const [k] of own) localStorage.removeItem(k); return own; });
  await page.evaluate(() => window.__hnBridge({ type: 'choose', name: 'reader' }));
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.bringToFront();

  // a pointer drawn into the page (a page capture has no system pointer)
  const point = async (selector) => {
    const target = page.locator(selector).first();
    await target.scrollIntoViewIfNeeded();
    const box = await target.boundingBox();
    if (box) await page.evaluate(([x, y]) => {
      let dot = document.getElementById('hn-pointer');
      if (!dot) { dot = document.createElement('div'); dot.id = 'hn-pointer'; dot.style.cssText = 'position:fixed;z-index:2147483647;width:18px;height:18px;margin:-9px;border-radius:50%;border:3px solid #d00;pointer-events:none;transition:left .6s,top .6s;left:50%;top:50%'; document.documentElement.append(dot); }
      dot.getBoundingClientRect(); dot.style.left = x + 'px'; dot.style.top = y + 'px';
    }, [box.x + box.width / 2, box.y + box.height / 2]);
    await sleep(800);
    return target;
  };
  const run = async (s) => {
    if (s.do === 'wait') await sleep(Math.min(s.seconds || 1, 10) * 1000);
    else if (s.do === 'open') { await page.bringToFront(); await page.goto(s.url, { waitUntil: 'domcontentloaded' }); await page.waitForSelector('#hn-tab', { timeout: 30000 }); await follow(page); }
    else if (s.do === 'persona') { hn('reset'); const r = hn('persona', 'choose', s.name); if (r.status !== 0) throw new Error('persona: ' + r.stdout.trim()); }
    else if (s.do === 'click') await (await point(s.selector)).click();
    else if (s.do === 'assistant') {
      // the wait for the answer is not shown: of the frames that arrived during it only the last is kept, the page as it is afterwards
      const from = frames?.length || 0;
      await assistant(hn);
      if (frames && frames.length > from) frames.splice(from, frames.length - from - 1);
    }
    else if (s.do === 'tip') {
      // a page capture shows no native tooltip: draw the element's own title beside it
      await page.evaluate(`(()=>{const e=${s.script};if(!e)return;e.scrollIntoView({block:'center'});const at=e.getBoundingClientRect(),d=document.createElement('div');d.id='hn-tip';d.textContent=e.title;d.style.cssText='position:fixed;z-index:2147483647;max-width:420px;padding:8px 10px;font:13px/1.4 system-ui;background:#222;color:#fff;border-radius:6px;left:'+Math.min(at.left,innerWidth-440)+'px;top:'+(at.bottom+8)+'px';document.body.append(d)})()`);
    }
    else if (s.do === 'select') await (await point(s.selector)).selectOption(s.value);
    else if (s.do === 'pageUse') {
      // only this run's tabs; a link with target=_blank opens its tab a moment after the click, so wait for it
      const match = () => mine().filter((p) => p.url().includes(s.text)).pop();
      for (let i = 0; i < 40 && !match(); i++) await sleep(250);
      if (match()) page = match();
      else if (s.text === 'ycombinator') { page = await context.newPage(); await page.goto(HN + 'news', { waitUntil: 'domcontentloaded' }); }
      else throw new Error('no page with ' + s.text);
      await page.bringToFront(); await page.waitForLoadState('domcontentloaded'); await follow(page);
    } else if (s.do === 'pageClose') { await page.close(); page = mine().pop() || await context.newPage(); await page.bringToFront(); await follow(page); }
    else if (s.do === 'pageEval') {
      const until = Date.now() + (s.seconds || 30) * 1000;
      let last = 'false';
      for (;;) {
        try { if (await page.evaluate(s.text)) break; last = 'false'; } catch (e) { last = e.message.split('\n')[0]; }   // a navigation in progress: try again
        if (Date.now() > until) throw new Error(`not so after ${s.seconds || 30} s: ${s.name} (${last})`);
        await sleep(500);
      }
    } else throw new Error('unknown step ' + s.do);
    if (s.hold) await sleep(s.hold * 1000);
  };

  const all = mode === 'verify' ? JSON.parse(fs.readFileSync(path.join(HERE, 'verification.json'), 'utf8')) : WALKTHROUGH;
  const parts = only.length ? all.filter((p) => only.includes(p.id)) : all;
  fs.mkdirSync(path.join(OUT, OS, 'media'), { recursive: true });
  let n = 0;
  const takes = [];
  for (const part of parts) {
    console.log(`${++n}/${parts.length} ${part.id} ${part.title}`);
    const r = { id: part.id, title: part.title, task: part.task || part.title, page: pageName(part), ai: !!part.ai, result: 'pass', media: false, clean: true, note: '', date: new Date().toISOString().slice(0, 10) };
    results.push(r);
    if (part.ai && process.env.HN_NO_AI) { r.result = 'skipped'; r.note = 'needs the assistant (HN_NO_AI is set)'; writePage(part, r); continue; }
    const started = Date.now();
    frames = []; cast = null;
    try {
      await follow(page);
      for (const step of part.steps) await run(step);
      await sleep(1000);
    } catch (e) { r.result = 'FAIL'; r.note = e.message.split('\n')[0]; }
    await cast?.session.send('Page.stopScreencast').catch(() => {});
    const taken = frames; frames = null;
    r.seconds = Math.round((Date.now() - started) / 1000);
    if (ffmpeg && taken.length) takes.push({ part, r, taken, end: Date.now() });
    else writePage(part, r);
  }
  console.log('making the GIFs and videos');
  for (const { part, r, taken, end } of takes) {
    try { r.clip = makeMedia(taken, end, path.join(OUT, OS, 'media', part.id)); r.media = true; } catch (e) { r.note += ` ${e.message}`; }
    writePage(part, r);
  }
} catch (e) {
  results.push({ id: '-', title: 'the run itself', result: 'FAIL', note: e.message.split('\n')[0] });
  fs.mkdirSync(OUT, { recursive: true });
} finally {
  if (context && saved) {
    const tab = mine().find((p) => p.url().startsWith(HN));
    if (tab && storage) await tab.evaluate((own) => { for (const k of Object.keys(localStorage)) if (k.startsWith('hn-') || k === 'vt') localStorage.removeItem(k); for (const [k, v] of own) localStorage.setItem(k, v); }, storage).catch(() => {});
    for (const p of mine()) await p.close().catch(() => {});
    const restore = answer(hn('restore'));
    if (restore.ok === false) results.push({ id: '-', title: 'putting your data back', result: 'FAIL', note: restore.error });
    await first?.bringToFront().catch(() => {});
  }
}

tell({ done: true });

// ------------------------------------------------------------------ the result pages: an index and one page per part, in the layout of
// the repository's Verification/ folder. A run of some ids keeps the other rows of the last run.
function writeIndex() {
  const store = path.join(OUT, 'results.json');
  let rows = [];
  try { if (only.length) rows = JSON.parse(fs.readFileSync(store, 'utf8')); } catch { /* the first run */ }
  rows = [...rows.filter((r) => !results.some((x) => x.id === r.id)), ...results].sort((a, b) => a.id.localeCompare(b.id));
  fs.writeFileSync(store, JSON.stringify(rows, null, 2));
  const count = (k) => rows.filter((r) => r.result === k).length;
  const summary = `${count('pass')} passed, ${count('FAIL')} failed, ${count('skipped')} skipped`;
  const total = (k) => rows.reduce((n, r) => n + (r[k] || 0), 0);
  const clock = (t) => `${Math.floor(t / 60)} min ${t % 60} s`;
  const what = mode === 'verify' ? 'Verification' : 'Walkthrough';
  fs.writeFileSync(path.join(OUT, 'README.md'), [`# ${what}: Arshu Hacker News`, '',
    `Run by the skill itself in the session's browser, starting from a clean state: ${summary}${ffmpeg ? '' : ' (no ffmpeg: nothing recorded)'}.`, '',
    '## Scenarios', '', `Total: the run ${clock(total('seconds'))}, the clips ${clock(total('clip'))}.`, '',
    'Rows marked **AI** use the assistant: they cost tokens and their wording differs from run to run.', '',
    '| # | AI | Task | Document | Media | Result | Run | Clip | Date |', '|---|----|------|----------|-------|--------|-----|------|------|',
    ...rows.map((r) => `| ${r.id} | ${r.ai ? '**AI**' : ''} | ${cell(r.task)} | ${r.page ? `[${r.id} ${OS}](${OS}/${r.page})` : ''} | ${r.media ? `[media](#media-${r.id.toLowerCase()})` : ''} | ${OS}: ${r.result}${r.note ? ` (${cell(r.note)})` : ''} | ${r.seconds === undefined ? '' : `${r.seconds} s`} | ${r.clip === undefined ? '' : `${r.clip} s`} | ${OS}: ${r.date || ''} |`), '',
    '## Media', '',
    ...rows.filter((r) => r.media).flatMap((r) => [`### Media ${r.id}`, '', '| OS | Links |', '|----|-------|', `| **${OS}** | [page](${OS}/media/${r.id}.gif) / [mp4](${OS}/media/${r.id}.mp4) |`, '']),
  ].join('\n'));
  return summary;
}

fs.mkdirSync(OUT, { recursive: true });
const summary = writeIndex();
console.log(`${summary}: ${path.join(OUT, 'README.md')}`);
process.exit(results.some((r) => r.result === 'FAIL') ? 1 : 0);
