# HN21 Assistant: queued requests are handled when asked

## What it does
The requests queue is read by the assistant in a terminal when asked; each request ends done.

## Who gets it
Anyone who reads Hacker News in a terminal with an assistant beside them.

## Cost
The assistant's own usage for four small requests; the AI cost bar at the bottom of the page shows it.

## How to verify
1. four requests were queued on the page
2. the assistant was asked to handle them
3. all four requests end done

## What must NOT happen
Anything written to Hacker News (the skill is read-only).

## AI
This part uses AI: the assistant answers (or has answered) a request made on the page. Its wording differs from run to run.

## Result
pass on 2026-12-27

## Evidence
- [page](media/HN21.gif) / [mp4](media/HN21.mp4)

[Back to the index](../README.md)
