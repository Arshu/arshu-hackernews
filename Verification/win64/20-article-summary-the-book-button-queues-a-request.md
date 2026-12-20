# 20 Article summary: the book button queues a request

## What it does
Pressing the first story's book button queues one article request; the button shows it as queued; the request is then removed and the button returns.

## Who gets it
Anyone who reads Hacker News in a terminal with an assistant beside them.

## Cost
No assistant request is needed: the check reads the open page.

## How to verify
1. request queued
2. button shows queued
3. request removed

## What must NOT happen
Anything written to Hacker News (the skill is read-only).

## Evidence
- claude: [page](media/launcher-claude-20-page.gif) / [mp4](media/launcher-claude-20.mp4) / [png](media/launcher-claude-20.png)

Recording: generated 2026-12-20 by runToolsLocal from CI/Scenarios.json (scenario HN20): one film of the run, cut between the marks of the steps; only an agent whose every step passed is written.

## Automated check
checked on the open session's page through its DevTools port
