# Verification: Arshu Hacker News

The scenario pages and recordings of this skill were made with the launcher before it was renamed Arshu and before it worked inside Claude Desktop and Codex Desktop, so they were removed. They are being re-recorded with the current launcher, mainly in Claude Desktop. Until a scenario is recorded again it is not claimed here.

The launcher's own verification reports are at <https://launcher.arshucs.com/Verification/verification-report.html>.

## Scenarios

Each row is a scenario that ran in the Claude desktop app (`claudeapp`) and passed, with its recording and the date. A scenario that is not listed has not been verified again yet.

| # | Task | Document | Media | Result | Date |
|---|------|----------|-------|--------|------|
| 01 | In the Claude desktop app the person asks for the Hacker News front page grouped by topic, and the assistant opens it in the shared browser. | [01 win64](win64/01-hacker-news-groups.md) | [media](#media-01) | win64: recorded (claudeapp); asserted by runToolsLocal | win64: 2026-12-19 |

## Media

<!-- media:start -->

### Media 01

| OS | Harness | Links |
|----|---------|-------|
| **win64** | `claudeapp` | [page](win64/media/launcher-claudeapp-01-page.gif) / [mp4](win64/media/launcher-claudeapp-01.mp4) |

<!-- media:end -->

## Timings

Seconds each scenario took (the sum of its steps), per platform and harness; written by runToolsLocal after every run.

<!-- timings:start -->

| Scenario | win64 claudeapp |
|---|---|
| HN | 122.1 s |
| **total** | 2.0 min (1 of 1) |
| measured | 2026-12-19 I9PC |

<!-- timings:end -->
