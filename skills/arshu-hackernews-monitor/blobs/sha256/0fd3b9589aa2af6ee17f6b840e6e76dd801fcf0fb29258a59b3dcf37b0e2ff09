---
name: arshu-hackernews-monitor
description: Follow Hacker News without a browser - watch replies to your comments, new comments under your own submissions (a Show HN), a user, a thread or a keyword, and get opt-in OS notifications with counts only. Free, read-only, no daemon, no Chromium, no Claude tokens while it runs. Use for "monitor hacker news", "watch my HN replies", "notify me about HN", "/arshu-hackernews-monitor".
part-of: arshu-hackernews
---

# arshu-hackernews-monitor

Follows Hacker News for the user while they are away from the browser. Standalone: it needs no other skill.

## The rule: this skill never writes to Hacker News

Never post, comment, reply, submit, vote, favorite, flag, hide or log in for the user. It only **surfaces** activity:
**never draft, post or reply for the user**. If they ask for a reply, decline kindly and offer to summarise the
sub-thread (read the link they give) so they write their own words. `hn-monitor.mjs` has no write command and sends
nothing to HN; it reads HN's public Algolia search (`hn.algolia.com`), which allows normal reading. It is a good-faith
guard, not a security boundary.

## Use

`node <this folder>/hn-monitor.mjs help` lists everything. Node 20+ only; no Playwright, no browser.

1. **Watches** (the baseline of a watch is the moment it was added; older items never notify):
   - `watch add me <name>`: replies to your comments and every new comment under your own submissions, so a Show HN
     launch is covered. Set the name once with `me <name>`, then `watch add me`. Never ask for or type a password.
   - `watch add user <name>` (someone's new activity), `watch add thread <id or link>`, `watch add keyword <word or domain>` (mentions).
   - `watch list` (unseen count and the newest events with their links), `watch seen [all|key]`, `watch remove <id>`,
     `watch poll` (one poll now). A comment with a question mark gets `question: true` (rough, free).
2. **Notifications (opt-in, off by default)**: `notify on|off`, `notify quiet <startHour> <endHour>` (default 22 to 8,
   silent then; held items go out after), `notify batch <minutes>` (default 10: one notification per window),
   `notify status`, `notify test`. A notification carries **counts only** ("2 replies, 1 mention (1 looks like a
   question)"): never comment text, an author or a title. Only offer it when the user wants to be told while away.
3. **Run it**: `node hn-monitor.mjs monitor` in the foreground (Ctrl-C stops it; one monitor at a time; the polling
   interval is `interval <seconds>`, minimum 90, default 120). To keep it running, tell the user to start it in its own
   terminal; do not start a hidden background process for them without saying so.

When the user asks what is new, run `watch list` once and report: counts first, then the links worth opening.

## State

`~/.arshu-hackernews-monitor/` (`options.json`: watches, interval, notify settings, your name; `watch.json`: events;
`monitor.json`: the running monitor's pid). Nothing is written into the repository.
