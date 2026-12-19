# 28 Bookmarks: paging

## What it does
Ten per page shows page 1 of 2, and Next shows the last two.

## Who gets it
Anyone who reads Hacker News in the Claude desktop app with an assistant beside them.

## Cost
No assistant request is needed: the check reads the open page.

## How to verify
1. ten per page
2. page 1 of 2
3. page 2 of 2 has two

## What must NOT happen
Anything written to Hacker News (the skill is read-only).

## Evidence


No recording of its own: it reads the open session's page, which the film of the first scenario shows being started. Checked 2026-12-19 by runToolsLocal from CI/Scenarios.json (scenario HN28); only a scenario whose every step passed is written.

## Automated check
checked on the open session's page through its DevTools port
