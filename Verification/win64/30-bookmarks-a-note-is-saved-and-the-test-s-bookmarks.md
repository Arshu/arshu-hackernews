# 30 Bookmarks: a note is saved, and the test's bookmarks are removed

## What it does
A note is typed on the first bookmark and read back from the daemon; then every bookmark is removed with its × button.

## Who gets it
Anyone who reads Hacker News in a terminal with an assistant beside them.

## Cost
No assistant request is needed: the check reads the open page.

## How to verify
1. note typed
2. note saved
3. bookmarks removed

## What must NOT happen
Anything written to Hacker News (the skill is read-only).

## Evidence
- claude: [page](media/launcher-claude-30-page.gif) / [mp4](media/launcher-claude-30.mp4) / [png](media/launcher-claude-30.png)

Recording: generated 2026-12-20 by runToolsLocal from CI/Scenarios.json (scenario HN30): one film of the run, cut between the marks of the steps; only an agent whose every step passed is written.

## Automated check
checked on the open session's page through its DevTools port
