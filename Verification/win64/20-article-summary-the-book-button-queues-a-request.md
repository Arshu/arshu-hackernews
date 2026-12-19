# 20 Article summary: the book button queues a request

## What it does
Pressing the first story's book button queues one article request; the button shows it as queued; the request is then removed and the button returns.

## Who gets it
Anyone who reads Hacker News in the Claude desktop app with an assistant beside them.

## Cost
No assistant request is needed: the check reads the open page.

## How to verify
1. request queued
2. button shows queued
3. request removed

## What must NOT happen
Anything written to Hacker News (the skill is read-only).

## Evidence


No recording of its own: it reads the open session's page, which the film of the first scenario shows being started. Checked 2026-12-19 by runToolsLocal from CI/Scenarios.json (scenario HN20); only a scenario whose every step passed is written.

## Automated check
checked on the open session's page through its DevTools port
