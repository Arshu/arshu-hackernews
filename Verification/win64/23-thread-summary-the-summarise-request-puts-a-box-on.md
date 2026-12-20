# 23 Thread summary: the Summarise request puts a box on the thread page

## What it does
The thread page has the Discussion summary box with real text and its positions cite comments.

## Who gets it
Anyone who reads Hacker News in a terminal with an assistant beside them.

## Cost
The assistant's work was done by the scenario before (HN requests); this check reads what it left.

## How to verify
1. box on the thread
2. real text
3. positions cite comments

## What must NOT happen
Anything written to Hacker News (the skill is read-only).

## Evidence


No recording of its own: it reads the open session's page, which the film of the first scenario shows being started. Checked 2026-12-20 by runToolsLocal from CI/Scenarios.json (scenario HN23); only a scenario whose every step passed is written.

## Automated check
checked on the open session's page through its DevTools port
