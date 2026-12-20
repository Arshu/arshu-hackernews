# 18 Mute: undo shows the stories again

## What it does
The mute of the earlier scenario is undone; no row is hidden and nothing is muted.

## Who gets it
Anyone who reads Hacker News in a terminal with an assistant beside them.

## Cost
No assistant request is needed: the check reads the open page.

## How to verify
1. undone
2. rows shown
3. none muted

## What must NOT happen
Anything written to Hacker News (the skill is read-only).

## Evidence
- claude: [page](media/launcher-claude-18-page.gif) / [mp4](media/launcher-claude-18.mp4) / [png](media/launcher-claude-18.png)

Recording: generated 2026-12-20 by runToolsLocal from CI/Scenarios.json (scenario HN18): one film of the run, cut between the marks of the steps; only an agent whose every step passed is written.

## Automated check
checked on the open session's page through its DevTools port
