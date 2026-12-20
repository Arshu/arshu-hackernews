# 01 The Hacker News page opens with the dock and the topic groups

## What it does
The arshu-hackernews skill's page in the shared browser: the dock tab is on the page and the topic groups show as chips and coloured rows.

## Who gets it
Anyone who reads Hacker News in a terminal with an assistant beside them.

## Cost
The assistant's own usage; the AI cost bar at the bottom of the page shows it.

## How to verify
1. the launcher opened its browser beside the terminal
2. the dock tab of the skill is on the Hacker News page
3. the topic groups show as chips in the dock and rows on the page are coloured by group

## What must NOT happen
The skill must not write anything to Hacker News (it is read-only).

## Evidence
- claude: [page](media/launcher-claude-01-page.gif) / [mp4](media/launcher-claude-01.mp4)
- claudeapp: [page](media/launcher-claudeapp-01-page.gif) / [mp4](media/launcher-claudeapp-01.mp4)

Recording: generated 2026-12-20 by runToolsLocal from CI/Scenarios.json (scenario HN): one film of the run, cut between the marks of the steps; only an agent whose every step passed is written.

## Automated check
CI/Verification/hackernews/01-groups.json (UI Automation, the page read through its DevTools port)
