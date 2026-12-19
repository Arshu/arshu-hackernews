# 07 The front page rows are the real front page

## What it does
The story rows keep their title link and gain the skill's star, mute and article buttons.

## Who gets it
Anyone who reads Hacker News in the Claude desktop app with an assistant beside them.

## Cost
No assistant request is needed: the check reads the open page.

## How to verify
1. 30 story rows
2. each has a title link
3. each has a star, a mute and an article button

## What must NOT happen
Anything written to Hacker News (the skill is read-only).

## Evidence


No recording of its own: it reads the open session's page, which the film of the first scenario shows being started. Checked 2026-12-19 by runToolsLocal from CI/Scenarios.json (scenario HN07); only a scenario whose every step passed is written.

## Automated check
checked on the open session's page through its DevTools port
