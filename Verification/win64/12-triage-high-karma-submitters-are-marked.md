# 12 Triage: high-karma submitters are marked

## What it does
With the karma option on, rows of high-karma submitters get a coloured mark; with it off there is none.

## Who gets it
Anyone who reads Hacker News in a terminal with an assistant beside them.

## Cost
No assistant request is needed: the check reads the open page.

## How to verify
1. marks with the option on
2. none with it off
3. back on at the end

## What must NOT happen
Anything written to Hacker News (the skill is read-only).

## Evidence
- claude: [page](media/launcher-claude-12-page.gif) / [mp4](media/launcher-claude-12.mp4) / [png](media/launcher-claude-12.png)

Recording: generated 2026-12-20 by runToolsLocal from CI/Scenarios.json (scenario HN12): one film of the run, cut between the marks of the steps; only an agent whose every step passed is written.

## Automated check
checked on the open session's page through its DevTools port
