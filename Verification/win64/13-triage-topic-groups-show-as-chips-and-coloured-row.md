# 13 Triage: topic groups show as chips and coloured rows

## What it does
Each group has a chip with its story count, the counts add up to the 30 stories, and the rows of a group are coloured.

## Who gets it
Anyone who reads Hacker News in a terminal with an assistant beside them.

## Cost
No assistant request is needed: the check reads the open page.

## How to verify
1. chips with counts
2. counts add up to 30
3. rows coloured

## What must NOT happen
Anything written to Hacker News (the skill is read-only).

## Evidence
- claude: [page](media/launcher-claude-13-page.gif) / [mp4](media/launcher-claude-13.mp4) / [png](media/launcher-claude-13.png)

Recording: generated 2026-12-20 by runToolsLocal from CI/Scenarios.json (scenario HN13): one film of the run, cut between the marks of the steps; only an agent whose every step passed is written.

## Automated check
checked on the open session's page through its DevTools port
