# 14 Triage: a group can be added

## What it does
A group named Verify is added through the daemon; its chip shows in the dock; it is then removed and the chip goes.

## Who gets it
Anyone who reads Hacker News in a terminal with an assistant beside them.

## Cost
No assistant request is needed: the check reads the open page.

## How to verify
1. group added
2. its chip is in the dock
3. group removed

## What must NOT happen
Anything written to Hacker News (the skill is read-only).

## Evidence
- claude: [page](media/launcher-claude-14-page.gif) / [mp4](media/launcher-claude-14.mp4) / [png](media/launcher-claude-14.png)

Recording: generated 2026-12-20 by runToolsLocal from CI/Scenarios.json (scenario HN14): one film of the run, cut between the marks of the steps; only an agent whose every step passed is written.

## Automated check
checked on the open session's page through its DevTools port
