# 08 Look: dark theme and wide layout

## What it does
Choosing the dark theme and the wide width puts their classes on the page; the look the user had is restored at the end.

## Who gets it
Anyone who reads Hacker News in the Claude desktop app with an assistant beside them.

## Cost
No assistant request is needed: the check reads the open page.

## How to verify
1. dark class set
2. wide class set
3. own look restored

## What must NOT happen
Anything written to Hacker News (the skill is read-only).

## Evidence


No recording of its own: it reads the open session's page, which the film of the first scenario shows being started. Checked 2026-12-19 by runToolsLocal from CI/Scenarios.json (scenario HN08); only a scenario whose every step passed is written.

## Automated check
checked on the open session's page through its DevTools port
