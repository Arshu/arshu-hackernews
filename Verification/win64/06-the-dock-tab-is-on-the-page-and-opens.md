# 06 The dock tab is on the page and opens

## What it does
The dock tab sits on the front page; pressing it opens the dock panel.

## Who gets it
Anyone who reads Hacker News in the Claude desktop app with an assistant beside them.

## Cost
No assistant request is needed: the check reads the open page.

## How to verify
1. the tab is on the page
2. the dock opens

## What must NOT happen
Anything written to Hacker News (the skill is read-only).

## Evidence


No recording of its own: it reads the open session's page, which the film of the first scenario shows being started. Checked 2026-12-19 by runToolsLocal from CI/Scenarios.json (scenario HN06); only a scenario whose every step passed is written.

## Automated check
checked on the open session's page through its DevTools port
