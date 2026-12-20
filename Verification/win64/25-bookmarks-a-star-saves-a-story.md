# 25 Bookmarks: a star saves a story

## What it does
Pressing the first story's star saves it; the star shows filled and the daemon holds one bookmark.

## Who gets it
Anyone who reads Hacker News in a terminal with an assistant beside them.

## Cost
No assistant request is needed: the check reads the open page.

## How to verify
1. star pressed
2. star filled
3. one bookmark saved

## What must NOT happen
Anything written to Hacker News (the skill is read-only).

## Evidence
- claude: [page](media/launcher-claude-25-page.gif) / [mp4](media/launcher-claude-25.mp4) / [png](media/launcher-claude-25.png)

Recording: generated 2026-12-20 by runToolsLocal from CI/Scenarios.json (scenario HN25): one film of the run, cut between the marks of the steps; only an agent whose every step passed is written.

## Automated check
checked on the open session's page through its DevTools port
