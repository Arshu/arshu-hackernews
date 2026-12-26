// For the author of this repository, not downloaded with the skill (it is not in manifest.json): copies the last recorded runs into what GitHub and the website show.
//   node skills/arshu-hackernews/publishResults.mjs [captures folder] [repository folder]
// Verification/ is replaced by the last Record Verification (hn-verify), and assets/hackernews-groups.gif by the Topic groups clip of the
// last Record Walkthrough (hn-walkthrough), with its caption. The captures folder is ArshuCaptures of the folder the launcher was started
// in (default: this repository's). Nothing is committed: look at the recordings and `git diff` first.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = path.resolve(process.argv[3] || path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..'));
const CAPTURES = path.resolve(process.argv[2] || path.join(REPO, 'ArshuCaptures'));
const VERIFY = path.join(CAPTURES, 'hn-verify'), WALK = path.join(CAPTURES, 'hn-walkthrough');
const stop = (why) => { console.error('nothing was changed: ' + why); process.exit(1); };
const rows = (dir) => { try { return JSON.parse(fs.readFileSync(path.join(dir, 'results.json'), 'utf8')); } catch { return stop(`no run in ${dir}`); } };

// everything is checked before anything is written
const verified = rows(VERIFY);
const bad = verified.filter((r) => r.result !== 'pass');
if (bad.length) stop(`the verification has parts that did not pass: ${bad.map((r) => r.id).join(', ')}`);
const parts = JSON.parse(fs.readFileSync(path.join(REPO, 'skills', 'arshu-hackernews', 'verification.json'), 'utf8'));
const missing = parts.filter((p) => !verified.some((r) => r.id === p.id)).map((p) => p.id);
if (missing.length) stop(`the verification was not run for: ${missing.join(', ')}`);
const groups = rows(WALK).find((r) => r.id === '03');
if (!groups || groups.result !== 'pass' || !groups.media) stop('the walkthrough has no passed and recorded part 03 (Topic groups)');
const old = [...verified, groups].filter((r) => r.media && !r.clean).map((r) => r.id);
if (old.length) stop(`these were recorded with the launcher's bar in view (your folder path), record them again: ${old.join(', ')}`);
const pages = [];
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).forEach((e) => {
  const f = path.join(dir, e.name);
  if (e.isDirectory()) walk(f); else if (f.endsWith('.md')) pages.push(f);
});
walk(VERIFY);
const leaks = pages.filter((f) => /\b[A-Za-z]:\\|\/Users\/|\/home\//.test(fs.readFileSync(f, 'utf8')));
if (leaks.length) stop(`a local path is written in: ${leaks.join(', ')}`);

const to = path.join(REPO, 'Verification');
fs.rmSync(to, { recursive: true, force: true });
fs.cpSync(VERIFY, to, { recursive: true, filter: (f) => path.basename(f) !== 'results.json' });
const index = path.join(to, 'README.md');
fs.writeFileSync(index, fs.readFileSync(index, 'utf8').replace('## Scenarios',
  "The launcher's own verification reports are at <https://launcher.arshucs.com/Verification/verification-report.html>.\n\n## Scenarios"));

const gif = fs.readFileSync(path.join(WALK, 'win64', 'media', '03.gif'));
fs.writeFileSync(path.join(REPO, 'assets', 'hackernews-groups.gif'), gif);
const width = gif.readUInt16LE(6), height = gif.readUInt16LE(8);
const caption = 'The Hacker News page in the shared browser with the skill: stories carry topic chips and coloured rows, and clicking a topic in the dock picks its stories out. The skill records this itself.';
const alt = 'A recording of the Hacker News page with the skill: topic chips on the stories and a topic clicked in the dock';
const rewrite = (name, pairs) => {
  const file = path.join(REPO, name);
  let text = fs.readFileSync(file, 'utf8');
  for (const [from, into] of pairs) text = text.replace(from, into);
  fs.writeFileSync(file, text);
};
rewrite('index.html', [
  [/(<h2>See it run<\/h2>\s*<p class="note">)[^\n]*?(<\/p>)/, `$1${caption}$2`],
  [/(src="assets\/hackernews-groups\.gif" width=")\d+(" height=")\d+(" alt=")[^"]*/, `$1${width}$2${height}$3${alt}`],
]);
rewrite('README.md', [
  [/In Claude Desktop, with the launcher open:[^\n\r]*/, caption],
  [/!\[[^\]]*\](?=\(assets\/hackernews-groups\.gif\))/, `![${alt}]`],
]);
console.log(`published ${verified.length} verification rows and the Topic groups clip into ${REPO}\nlook at them (and at any user name in the recordings) before you commit`);
