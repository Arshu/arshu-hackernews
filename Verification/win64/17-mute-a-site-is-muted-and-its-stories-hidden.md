# 17 Mute: a site is muted and its stories hidden

## What it does
The site of the first story is muted through the daemon; its rows are hidden and counted as muted.

## Who gets it
Anyone who reads Hacker News in a terminal with an assistant beside them.

## Cost
No assistant request is needed: the check reads the open page.

## How to verify
1. muted
2. rows hidden
3. count

## What must NOT happen
Anything written to Hacker News (the skill is read-only).

## Evidence
- claude: [page](media/launcher-claude-17-page.gif) / [mp4](media/launcher-claude-17.mp4) / [png](media/launcher-claude-17.png)

Recording: generated 2026-12-20 by runToolsLocal from CI/Scenarios.json (scenario HN17): one film of the run, cut between the marks of the steps; only an agent whose every step passed is written.

## Automated check
checked on the open session's page through its DevTools port
