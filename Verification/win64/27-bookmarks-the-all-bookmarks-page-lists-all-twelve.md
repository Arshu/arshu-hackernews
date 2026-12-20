# 27 Bookmarks: the all-bookmarks page lists all twelve

## What it does
The link opens the bookmarks page; it shows twelve bookmarks and has no dock tab.

## Who gets it
Anyone who reads Hacker News in a terminal with an assistant beside them.

## Cost
No assistant request is needed: the check reads the open page.

## How to verify
1. page opens
2. twelve listed
3. no dock

## What must NOT happen
Anything written to Hacker News (the skill is read-only).

## Evidence
- claude: [page](media/launcher-claude-27-page.gif) / [mp4](media/launcher-claude-27.mp4) / [png](media/launcher-claude-27.png)

Recording: generated 2026-12-20 by runToolsLocal from CI/Scenarios.json (scenario HN27): one film of the run, cut between the marks of the steps; only an agent whose every step passed is written.

## Automated check
checked on the open session's page through its DevTools port
