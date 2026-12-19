# 12 Triage: high-karma submitters are marked

## What it does
With the karma option on, rows of high-karma submitters get a coloured mark; with it off there is none.

## Who gets it
Anyone who reads Hacker News in the Claude desktop app with an assistant beside them.

## Cost
No assistant request is needed: the check reads the open page.

## How to verify
1. marks with the option on
2. none with it off
3. back on at the end

## What must NOT happen
Anything written to Hacker News (the skill is read-only).

## Evidence


No recording of its own: it reads the open session's page, which the film of the first scenario shows being started. Checked 2026-12-19 by runToolsLocal from CI/Scenarios.json (scenario HN12); only a scenario whose every step passed is written.

## Automated check
checked on the open session's page through its DevTools port
