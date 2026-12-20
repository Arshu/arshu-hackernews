# 32 The skill writes nothing to Hacker News

## What it does
Every request the page makes while options are changed and the dock opened is a read; no form is submitted.

## Who gets it
Anyone who reads Hacker News in a terminal with an assistant beside them.

## Cost
No assistant request is needed: the check reads the open page.

## How to verify
1. requests watched
2. options changed and dock opened
3. only reads, no form

## What must NOT happen
Anything written to Hacker News (the skill is read-only).

## Evidence


No recording of its own: it reads the open session's page, which the film of the first scenario shows being started. Checked 2026-12-20 by runToolsLocal from CI/Scenarios.json (scenario HN32); only a scenario whose every step passed is written.

## Automated check
checked on the open session's page through its DevTools port
