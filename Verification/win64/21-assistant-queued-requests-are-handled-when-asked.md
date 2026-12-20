# 21 Assistant: queued requests are handled when asked

## What it does
The requests queue is read by the assistant in a terminal when asked; each request ends done.

## Who gets it
Anyone who reads Hacker News in a terminal with an assistant beside them.

## Cost
The assistant's own usage for four small requests; the AI cost bar at the bottom of the page shows it.

## How to verify
1. four requests were queued on the page
2. the assistant was asked to handle them
3. all four requests end done

## What must NOT happen
Anything written to Hacker News (the skill is read-only).

## Evidence
- claude: [page](media/launcher-claude-21-page.gif) / [mp4](media/launcher-claude-21.mp4)

Recording: generated 2026-12-20 by runToolsLocal from CI/Scenarios.json (scenario HN21): one film of the run, cut between the marks of the steps; only an agent whose every step passed is written.

## Automated check
CI/Verification/hackernews/21-requests.json (UI Automation, the page read through its DevTools port)
