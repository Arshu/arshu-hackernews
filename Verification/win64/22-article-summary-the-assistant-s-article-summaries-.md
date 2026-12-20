# 22 Article summary: the assistant's article summaries are kept

## What it does
The queued article requests were handled: the assistant either kept a summary with a reading time or said why it could not; at least one summary is kept and shows its reading-time badge.

## Who gets it
Anyone who reads Hacker News in a terminal with an assistant beside them.

## Cost
The assistant's work was done by the scenario before (HN requests); this check reads what it left.

## How to verify
1. article requests handled
2. a summary kept
3. badge on a listed story

## What must NOT happen
Anything written to Hacker News (the skill is read-only).

## Evidence


No recording of its own: it reads the open session's page, which the film of the first scenario shows being started. Checked 2026-12-20 by runToolsLocal from CI/Scenarios.json (scenario HN22); only a scenario whose every step passed is written.

## Automated check
checked on the open session's page through its DevTools port
