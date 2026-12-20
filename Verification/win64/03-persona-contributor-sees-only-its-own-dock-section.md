# 03 Persona: contributor sees only its own dock sections

## What it does
The persona is chosen, the daemon keeps its modules, the dock shows only their sections, a second choice is refused; all your own options are put back afterwards.

## Who gets it
Anyone who reads Hacker News in a terminal with an assistant beside them.

## Cost
No assistant request is needed: the check reads the open page.

## How to verify
1. persona chosen
2. modules kept
3. dock shows only those sections
4. second choice refused
5. your options put back

## What must NOT happen
Anything written to Hacker News (the skill is read-only).

## Evidence
- claude: [page](media/launcher-claude-03-page.gif) / [mp4](media/launcher-claude-03.mp4) / [png](media/launcher-claude-03.png)

Recording: generated 2026-12-20 by runToolsLocal from CI/Scenarios.json (scenario HN03): one film of the run, cut between the marks of the steps; only an agent whose every step passed is written.

## Automated check
checked on the open session's page through its DevTools port
