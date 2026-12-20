# 16 Triage: stories already opened are dimmed

## What it does
With the option on, opening a story's link dims its row; the page's own memory and your setting are put back.

## Who gets it
Anyone who reads Hacker News in a terminal with an assistant beside them.

## Cost
No assistant request is needed: the check reads the open page.

## How to verify
1. option on
2. row dimmed
3. memory and setting put back

## What must NOT happen
Anything written to Hacker News (the skill is read-only).

## Evidence
- claude: [page](media/launcher-claude-16-page.gif) / [mp4](media/launcher-claude-16.mp4) / [png](media/launcher-claude-16.png)

Recording: generated 2026-12-20 by runToolsLocal from CI/Scenarios.json (scenario HN16): one film of the run, cut between the marks of the steps; only an agent whose every step passed is written.

## Automated check
checked on the open session's page through its DevTools port
