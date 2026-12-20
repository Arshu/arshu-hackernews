# 24 Label comments: the assistant's labels mark or fold comments

## What it does
The thread's comments carry labels; every comment labelled as substantive has its mark, and folded ones show why. The test's requests are then cleared.

## Who gets it
Anyone who reads Hacker News in a terminal with an assistant beside them.

## Cost
The assistant's work was done by the scenario before (HN requests); this check reads what it left.

## How to verify
1. labels kept
2. marks on the page
3. requests cleared

## What must NOT happen
Anything written to Hacker News (the skill is read-only).

## Evidence
- claude: [page](media/launcher-claude-24-page.gif) / [mp4](media/launcher-claude-24.mp4)

Recording: generated 2026-12-20 by runToolsLocal from CI/Scenarios.json (scenario HN24): one film of the run, cut between the marks of the steps; only an agent whose every step passed is written.

## Automated check
checked on the open session's page through its DevTools port
