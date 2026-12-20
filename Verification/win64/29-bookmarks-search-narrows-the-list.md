# 29 Bookmarks: search narrows the list

## What it does
A long word of the first bookmark's title is typed in the search box.

## Who gets it
Anyone who reads Hacker News in a terminal with an assistant beside them.

## Cost
No assistant request is needed: the check reads the open page.

## How to verify
1. list narrowed
2. count says n of 12 match
3. clear restores

## What must NOT happen
Anything written to Hacker News (the skill is read-only).

## Evidence
- claude: [page](media/launcher-claude-29-page.gif) / [mp4](media/launcher-claude-29.mp4) / [png](media/launcher-claude-29.png)

Recording: generated 2026-12-20 by runToolsLocal from CI/Scenarios.json (scenario HN29): one film of the run, cut between the marks of the steps; only an agent whose every step passed is written.

## Automated check
checked on the open session's page through its DevTools port
