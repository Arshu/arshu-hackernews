# 29 Bookmarks: search narrows the list

## What it does
A long word of the first bookmark's title is typed in the search box.

## Who gets it
Anyone who reads Hacker News in the Claude desktop app with an assistant beside them.

## Cost
No assistant request is needed: the check reads the open page.

## How to verify
1. list narrowed
2. count says n of 12 match
3. clear restores

## What must NOT happen
Anything written to Hacker News (the skill is read-only).

## Evidence


No recording of its own: it reads the open session's page, which the film of the first scenario shows being started. Checked 2026-12-19 by runToolsLocal from CI/Scenarios.json (scenario HN29); only a scenario whose every step passed is written.

## Automated check
checked on the open session's page through its DevTools port
