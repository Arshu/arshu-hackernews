// node openpage.mjs <runfolder> <url>: opens the url in a new tab of the open session's shared browser (its DevTools port is in the session file).
import fs from 'node:fs'; import path from 'node:path';
const [, , folder, url] = process.argv;
const s = JSON.parse(fs.readFileSync(path.join(folder, '.arshu', 'arshu-launcher', 'session.json'), 'utf8'));
const r = await fetch(`${s.cdp}/json/new?${url}`, { method: 'PUT' });
console.log('opened', url, r.status); process.exit(r.ok ? 0 : 1);
