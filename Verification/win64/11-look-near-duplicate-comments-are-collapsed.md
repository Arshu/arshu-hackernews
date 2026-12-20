# 11 Look: near-duplicate comments are collapsed

## What it does
A copy of a long comment, put under the original on the busiest thread, is folded as a repeat when the option is on; the copy is then removed and your own setting put back.

## Who gets it
Anyone who reads Hacker News in a terminal with an assistant beside them.

## Cost
No assistant request is needed: the check reads the open page.

## How to verify
1. option on
2. the copy is folded
3. page and setting put back

## What must NOT happen
Anything written to Hacker News (the skill is read-only).

## Evidence
- claude: [page](media/launcher-claude-11-page.gif) / [mp4](media/launcher-claude-11.mp4) / [png](media/launcher-claude-11.png)

Recording: generated 2026-12-20 by runToolsLocal from CI/Scenarios.json (scenario HN11): one film of the run, cut between the marks of the steps; only an agent whose every step passed is written.

## Automated check
checked on the open session's page through its DevTools port
