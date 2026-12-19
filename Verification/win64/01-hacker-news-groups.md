# 01 Hacker News grouped by topic in the Claude desktop app

## What it does
The arshu-hackernews skill used from the Claude desktop app (claudeapp): the launcher starts inside the app, the assistant opens Hacker News in the shared browser and adds the topic groups.

## Who gets it
Anyone who reads Hacker News in the Claude desktop app with an assistant beside them.

## Cost
The assistant's own usage; the AI cost bar at the bottom of the page shows it.

## How to verify
1. the launcher opened its browser beside the app
2. the dock tab of the skill is on the Hacker News page
3. the topic groups show as chips in the dock and rows on the page are coloured by group

## What must NOT happen
The launcher must not open a terminal of its own, and nothing is posted or changed on Hacker News (the skill is read-only).

## Evidence
- claudeapp: [page](media/launcher-claudeapp-01-page.gif) / [mp4](media/launcher-claudeapp-01.mp4)

Recording: generated 2026-12-19 by runToolsLocal from CI/Scenarios.json (scenario HN): one film of the run, cut between the marks of the steps; only an agent whose every step passed is written.

## Automated check
CI/Verification/hackernews/01-groups.json (UI Automation, the page read through its DevTools port)
