# HN20 Article summary: the book button queues a request

## What it does
Pressing the first story's book button queues one article request; the button shows it as queued; the request is then removed and the button returns.

## Who gets it
Anyone who reads Hacker News in a terminal with an assistant beside them.

## Cost
No assistant request is needed: the check reads the open page.

## How to verify
1. request queued
2. button shows queued
3. request removed

## What must NOT happen
Anything written to Hacker News (the skill is read-only).

## Result
pass on 2026-12-26

## Evidence
- [page](media/HN20.gif) / [mp4](media/HN20.mp4)

[Back to the index](../README.md)
