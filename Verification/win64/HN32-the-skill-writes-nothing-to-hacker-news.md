# HN32 The skill writes nothing to Hacker News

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

## Result
pass on 2026-12-26

## Evidence
- [page](media/HN32.gif) / [mp4](media/HN32.mp4)

[Back to the index](../README.md)
