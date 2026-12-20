# 19 Alerts: a word marks matching stories

## What it does
The word 'the' is set as an alert; matching rows carry the alert mark and the dock tab counts them; the alert is then cleared.

## Who gets it
Anyone who reads Hacker News in a terminal with an assistant beside them.

## Cost
No assistant request is needed: the check reads the open page.

## How to verify
1. rows marked
2. tab counts them
3. cleared

## What must NOT happen
Anything written to Hacker News (the skill is read-only).

## Evidence
- claude: [page](media/launcher-claude-19-page.gif) / [mp4](media/launcher-claude-19.mp4) / [png](media/launcher-claude-19.png)

Recording: generated 2026-12-20 by runToolsLocal from CI/Scenarios.json (scenario HN19): one film of the run, cut between the marks of the steps; only an agent whose every step passed is written.

## Automated check
checked on the open session's page through its DevTools port
