# 09 Look: comment indent guides on a thread

## What it does
On the thread with the most comments, the indent-guides option puts its class on the page and the comment indents show a drawn guide; your own setting is put back.

## Who gets it
Anyone who reads Hacker News in a terminal with an assistant beside them.

## Cost
No assistant request is needed: the check reads the open page.

## How to verify
1. thread opened
2. guides drawn
3. setting put back

## What must NOT happen
Anything written to Hacker News (the skill is read-only).

## Evidence
- claude: [page](media/launcher-claude-09-page.gif) / [mp4](media/launcher-claude-09.mp4) / [png](media/launcher-claude-09.png)

Recording: generated 2026-12-20 by runToolsLocal from CI/Scenarios.json (scenario HN09): one film of the run, cut between the marks of the steps; only an agent whose every step passed is written.

## Automated check
checked on the open session's page through its DevTools port
