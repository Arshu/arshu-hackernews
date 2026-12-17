#!/usr/bin/env node
// joint-hackernews-monitor: follow Hacker News without a browser. Watches (replies to you, a user, a thread, a keyword) are
// polled from HN's public Algolia search by `monitor` (foreground) or `watch poll`; opt-in OS notifications carry counts only.
// READ-ONLY BY DESIGN: nothing here posts, replies, votes or submits, and nothing is sent to HN. No daemon, no Chromium,
// no Claude tokens. State: ~/.joint-hackernews-monitor/ (options.json, watch.json, monitor.json).
//
// Usage: node hn-monitor.mjs <command>      (node hn-monitor.mjs help)
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createWatcher, osNotify } from './hn-watch.mjs';

const HOME = path.join(os.homedir(), '.joint-hackernews-monitor');
const F = { options: path.join(HOME, 'options.json'), watch: path.join(HOME, 'watch.json'), lock: path.join(HOME, 'monitor.json') };

const USAGE = `Usage: node hn-monitor.mjs <command>
  monitor                    poll the watches and notify (foreground, Ctrl-C to stop; one monitor at a time)
  watch list | add me [name]|user <name>|thread <id or link>|keyword <word or domain> | remove <id> | seen [all|key] | poll
                             follow replies to you, a user, a thread or a keyword (read-only polling of HN's public search)
  notify on|off | quiet <startHour> <endHour> | batch <minutes> | status | test
                             opt-in OS notifications: counts only (never comment text), batched, silent in quiet hours (default 22-8)
  interval <seconds>         how often the watches are polled (minimum 90, default 120)
  me <name>                  your HN name, for \`watch add me\`
There is no command that posts, comments, replies, votes, flags or submits, by design.`;

const DEFAULTS = { identity: { user: '' }, watch: { intervalSec: 120, items: [], notify: { on: false, quietStart: 22, quietEnd: 8, batchMinutes: 10 } } };
const clone = (x) => JSON.parse(JSON.stringify(x));
const isObj = (x) => x && typeof x === 'object' && !Array.isArray(x);
function merge(base, over) {
  for (const [k, v] of Object.entries(over || {})) base[k] = isObj(v) && isObj(base[k]) ? merge(base[k], v) : v;
  return base;
}
const readJson = (f, d) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return d; } };
const writeJson = (f, v) => { fs.mkdirSync(HOME, { recursive: true }); fs.writeFileSync(f, JSON.stringify(v, null, 2)); };
const loadOptions = () => merge(clone(DEFAULTS), readJson(F.options, {}));
const print = (r) => { console.log(JSON.stringify(r, null, 2)); process.exitCode = r.ok === false ? 1 : 0; };

// the watcher on the files; the options are re-read for every watcher, so edits apply on the next round
function localWatcher(log) {
  const options = loadOptions();
  return createWatcher({ file: F.watch, getOptions: () => options, saveOptions: () => writeJson(F.options, options), log });
}

function notifyCmd(args) {
  const [action = 'status', a, b] = args;
  if (action === 'test') return osNotify('Hacker News', 'a test notification: 2 replies (1 looks like a question)').then(print);
  const o = loadOptions();
  const hour = (x) => { const n = Number(x); if (!Number.isInteger(n) || n < 0 || n > 23) throw new Error('hours are 0-23'); return n; };
  if (action === 'on' || action === 'off') o.watch.notify.on = action === 'on';
  else if (action === 'quiet') { o.watch.notify.quietStart = hour(a); o.watch.notify.quietEnd = hour(b); }
  else if (action === 'batch') { const n = Number(a); if (!(n >= 1 && n <= 1440)) throw new Error('batch <minutes 1-1440>'); o.watch.notify.batchMinutes = n; }
  else if (action !== 'status') throw new Error('notify on|off | quiet <startHour> <endHour> | batch <minutes> | status | test');
  if (action !== 'status') writeJson(F.options, o);
  print({ ok: true, notify: o.watch.notify });
}

async function monitor() {
  const other = readJson(F.lock, null);
  if (other) { try { process.kill(other.pid, 0); throw new Error(`a monitor is already running (pid ${other.pid})`); } catch (e) { if (e.message.startsWith('a monitor')) throw e; } }
  writeJson(F.lock, { pid: process.pid });
  const done = () => { try { fs.unlinkSync(F.lock); } catch { /* gone */ } process.exit(0); };
  process.on('SIGINT', done); process.on('SIGTERM', done);
  const o = loadOptions();
  console.log(`[hn-monitor] polling ${o.watch.items.length} watch(es), no browser (Ctrl-C to stop). notifications: ` + (o.watch.notify.on ? 'on' : 'off (node hn-monitor.mjs notify on)'));
  for (;;) {
    const w = localWatcher((s) => console.log('[hn-monitor] ' + s));
    try { await w.poll(); if (w.view().error) console.log('[hn-monitor] ' + w.view().error); } catch (e) { console.log('[hn-monitor] watch: ' + e.message); }
    const every = Math.max(90, Number(loadOptions().watch.intervalSec) || 120);
    await new Promise((r) => setTimeout(r, every * 1000));
  }
}

const [cmd, ...rest] = process.argv.slice(2);
try {
  if (cmd === 'monitor') await monitor();
  else if (cmd === 'watch') {
    const [action = 'list', a, ...more] = rest;
    const w = localWatcher();
    if (action === 'add') print(w.add(a, more.join(' ')));
    else if (action === 'remove') print(w.remove(String(a)));
    else if (action === 'seen') print(w.seen(a));
    else if (action === 'poll') { await w.poll(); print({ ok: true, ...w.view() }); }
    else print({ ok: true, ...w.view() });
  }
  else if (cmd === 'notify') await notifyCmd(rest);
  else if (cmd === 'interval') {
    const n = Number(rest[0]);
    if (!(n >= 90 && n <= 86400)) throw new Error('interval <seconds 90-86400>');
    const o = loadOptions(); o.watch.intervalSec = n; writeJson(F.options, o); print({ ok: true, intervalSec: n });
  }
  else if (cmd === 'me') {
    if (!/^[A-Za-z0-9_-]{2,15}$/.test(String(rest[0] || ''))) throw new Error('me <HN name>');
    const o = loadOptions(); o.identity.user = rest[0]; writeJson(F.options, o); print({ ok: true, user: rest[0] });
  }
  else { console.log(USAGE); process.exitCode = cmd && cmd !== 'help' ? 1 : 0; }
} catch (e) {
  console.error(JSON.stringify({ ok: false, error: e.message }));
  process.exitCode = 1;
}
