# 08 Look: dark theme and wide layout

## What it does
Choosing the dark theme and the wide width puts their classes on the page; the look the user had is restored at the end.

## Who gets it
Anyone who reads Hacker News in a terminal with an assistant beside them.

## Cost
No assistant request is needed: the check reads the open page.

## How to verify
1. dark class set
2. wide class set
3. own look restored

## What must NOT happen
Anything written to Hacker News (the skill is read-only).

## Evidence
- claude: [page](media/launcher-claude-08-page.gif) / [mp4](media/launcher-claude-08.mp4) / [png](media/launcher-claude-08.png)

Recording: generated 2026-12-20 by runToolsLocal from CI/Scenarios.json (scenario HN08): one film of the run, cut between the marks of the steps; only an agent whose every step passed is written.

## Automated check
checked on the open session's page through its DevTools port
