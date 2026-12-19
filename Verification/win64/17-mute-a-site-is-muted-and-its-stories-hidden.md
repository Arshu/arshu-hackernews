# 17 Mute: a site is muted and its stories hidden

## What it does
The site of the first story is muted through the daemon; its rows are hidden and counted as muted.

## Who gets it
Anyone who reads Hacker News in the Claude desktop app with an assistant beside them.

## Cost
No assistant request is needed: the check reads the open page.

## How to verify
1. muted
2. rows hidden
3. count

## What must NOT happen
Anything written to Hacker News (the skill is read-only).

## Evidence


No recording of its own: it reads the open session's page, which the film of the first scenario shows being started. Checked 2026-12-19 by runToolsLocal from CI/Scenarios.json (scenario HN17); only a scenario whose every step passed is written.

## Automated check
checked on the open session's page through its DevTools port
