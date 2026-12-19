# 34 Fine-tune: an option set through the daemon is kept and applied

## What it does
The footer-hiding option is turned on; the page gets its class and the daemon keeps it; your own setting is put back.

## Who gets it
Anyone who reads Hacker News in the Claude desktop app with an assistant beside them.

## Cost
No assistant request is needed: the check reads the open page.

## How to verify
1. option applied
2. option kept
3. setting put back

## What must NOT happen
Anything written to Hacker News (the skill is read-only).

## Evidence


No recording of its own: it reads the open session's page, which the film of the first scenario shows being started. Checked 2026-12-19 by runToolsLocal from CI/Scenarios.json (scenario HN34); only a scenario whose every step passed is written.

## Automated check
checked on the open session's page through its DevTools port
