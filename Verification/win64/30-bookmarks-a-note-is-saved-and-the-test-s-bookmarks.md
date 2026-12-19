# 30 Bookmarks: a note is saved, and the test's bookmarks are removed

## What it does
A note is typed on the first bookmark and read back from the daemon; then every bookmark is removed with its × button.

## Who gets it
Anyone who reads Hacker News in the Claude desktop app with an assistant beside them.

## Cost
No assistant request is needed: the check reads the open page.

## How to verify
1. note typed
2. note saved
3. bookmarks removed

## What must NOT happen
Anything written to Hacker News (the skill is read-only).

## Evidence


No recording of its own: it reads the open session's page, which the film of the first scenario shows being started. Checked 2026-12-19 by runToolsLocal from CI/Scenarios.json (scenario HN30); only a scenario whose every step passed is written.

## Automated check
checked on the open session's page through its DevTools port
