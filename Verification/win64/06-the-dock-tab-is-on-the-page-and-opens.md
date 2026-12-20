# 06 The dock tab is on the page and opens

## What it does
The dock tab sits on the front page; pressing it opens the dock panel.

## Who gets it
Anyone who reads Hacker News in a terminal with an assistant beside them.

## Cost
No assistant request is needed: the check reads the open page.

## How to verify
1. the tab is on the page
2. the dock opens

## What must NOT happen
Anything written to Hacker News (the skill is read-only).

## Evidence
- claude: [page](media/launcher-claude-06-page.gif) / [mp4](media/launcher-claude-06.mp4) / [png](media/launcher-claude-06.png)

Recording: generated 2026-12-20 by runToolsLocal from CI/Scenarios.json (scenario HN06): one film of the run, cut between the marks of the steps; only an agent whose every step passed is written.

## Automated check
checked on the open session's page through its DevTools port
