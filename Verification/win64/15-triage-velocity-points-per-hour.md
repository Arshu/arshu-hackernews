# 15 Triage: velocity (points per hour)

## What it does
With the velocity option on, fast-rising stories carry a badge with their rate; with it off there is none.

## Who gets it
Anyone who reads Hacker News in a terminal with an assistant beside them.

## Cost
No assistant request is needed: the check reads the open page.

## How to verify
1. badges with the option on
2. none with it off
3. back on at the end

## What must NOT happen
Anything written to Hacker News (the skill is read-only).

## Evidence
- claude: [page](media/launcher-claude-15-page.gif) / [mp4](media/launcher-claude-15.mp4) / [png](media/launcher-claude-15.png)

Recording: generated 2026-12-20 by runToolsLocal from CI/Scenarios.json (scenario HN15): one film of the run, cut between the marks of the steps; only an agent whose every step passed is written.

## Automated check
checked on the open session's page through its DevTools port
