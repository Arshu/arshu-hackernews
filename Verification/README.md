# Verification: Arshu Hacker News

The scenario pages and recordings of this skill were made with the launcher before it was renamed Arshu and before it worked inside Claude Desktop and Codex Desktop, so they were removed. They are being re-recorded with the current launcher, mainly in Claude Desktop. Until a scenario is recorded again it is not claimed here.

The launcher's own verification reports are at <https://launcher.arshucs.com/Verification/verification-report.html>.

## Scenarios

Each row is a scenario that ran in the Claude desktop app (`claudeapp`) and passed, with its recording and the date. A scenario that is not listed has not been verified again yet.

| # | Task | Document | Media | Result | Date |
|---|------|----------|-------|--------|------|
| 01 | In the Claude desktop app the person asks for the Hacker News front page grouped by topic, and the assistant opens it in the shared browser. | [01 win64](win64/01-hacker-news-groups.md) | [media](#media-01) | win64: recorded (claude, claudeapp); asserted by runToolsLocal | win64: 2026-12-20 |
| 03 | Choosing the contributor persona turns on its modules (triage, look, opportunities) and the dock shows only those sections. | [03 win64](win64/03-persona-contributor-sees-only-its-own-dock-section.md) | [media](#media-03) | win64: recorded (claude); asserted by runToolsLocal | win64: 2026-12-20 |
| 04 | Choosing the maker persona turns on its modules (look, bookmarks) and the dock shows only those sections. | [04 win64](win64/04-persona-maker-sees-only-its-own-dock-sections.md) | [media](#media-04) | win64: recorded (claude); asserted by runToolsLocal | win64: 2026-12-20 |
| 05 | Choosing the researcher persona turns on its modules (bookmarks, triage, look) and the dock shows only those sections. | [05 win64](win64/05-persona-researcher-sees-only-its-own-dock-sections.md) | [media](#media-05) | win64: recorded (claude); asserted by runToolsLocal | win64: 2026-12-20 |
| 06 | The skill's dock tab is on the Hacker News front page and opens the dock. | [06 win64](win64/06-the-dock-tab-is-on-the-page-and-opens.md) | [media](#media-06) | win64: recorded (claude); asserted by runToolsLocal | win64: 2026-12-20 |
| 07 | The page shows Hacker News's own front page rows with the skill's marks on them. | [07 win64](win64/07-the-front-page-rows-are-the-real-front-page.md) | | win64: checked on the open page; asserted by runToolsLocal | win64: 2026-12-20 |
| 08 | The look module's dark theme and wide layout are applied to the page, and the user's own look is put back. | [08 win64](win64/08-look-dark-theme-and-wide-layout.md) | [media](#media-08) | win64: recorded (claude); asserted by runToolsLocal | win64: 2026-12-20 |
| 09 | A thread page draws guide lines for the comment levels. | [09 win64](win64/09-look-comment-indent-guides-on-a-thread.md) | [media](#media-09) | win64: recorded (claude); asserted by runToolsLocal | win64: 2026-12-20 |
| 10 | In a thread the poster's own comments carry a mark. | [10 win64](win64/10-look-the-original-poster-is-highlighted-in-a-threa.md) | [media](#media-10) | win64: recorded (claude); asserted by runToolsLocal | win64: 2026-12-20 |
| 11 | A comment that repeats an earlier one is folded away. | [11 win64](win64/11-look-near-duplicate-comments-are-collapsed.md) | [media](#media-11) | win64: recorded (claude); asserted by runToolsLocal | win64: 2026-12-20 |
| 12 | Stories by high-karma submitters carry a mark, and turning the option off takes it away. | [12 win64](win64/12-triage-high-karma-submitters-are-marked.md) | [media](#media-12) | win64: recorded (claude); asserted by runToolsLocal | win64: 2026-12-20 |
| 13 | The topic groups show as chips with counts in the dock and the rows are coloured by group. | [13 win64](win64/13-triage-topic-groups-show-as-chips-and-coloured-row.md) | [media](#media-13) | win64: recorded (claude); asserted by runToolsLocal | win64: 2026-12-20 |
| 14 | A topic group added through the options gets its chip in the dock and is removed again. | [14 win64](win64/14-triage-a-group-can-be-added.md) | [media](#media-14) | win64: recorded (claude); asserted by runToolsLocal | win64: 2026-12-20 |
| 15 | Fast-rising stories show their points per hour, and turning the option off takes the badges away. | [15 win64](win64/15-triage-velocity-points-per-hour.md) | [media](#media-15) | win64: recorded (claude); asserted by runToolsLocal | win64: 2026-12-20 |
| 16 | A story whose link was opened is dimmed on the list. | [16 win64](win64/16-triage-stories-already-opened-are-dimmed.md) | [media](#media-16) | win64: recorded (claude); asserted by runToolsLocal | win64: 2026-12-20 |
| 17 | Muting a site hides its stories and the page counts them as muted. | [17 win64](win64/17-mute-a-site-is-muted-and-its-stories-hidden.md) | [media](#media-17) | win64: recorded (claude); asserted by runToolsLocal | win64: 2026-12-20 |
| 18 | Undoing a mute shows the stories again and your own mute list is as it was. | [18 win64](win64/18-mute-undo-shows-the-stories-again.md) | [media](#media-18) | win64: recorded (claude); asserted by runToolsLocal | win64: 2026-12-20 |
| 19 | A word set as an alert marks the stories that contain it, and clearing it removes the marks. | [19 win64](win64/19-alerts-a-word-marks-matching-stories.md) | [media](#media-19) | win64: recorded (claude); asserted by runToolsLocal | win64: 2026-12-20 |
| 20 | The book button on a story queues a request for the assistant to summarise the article, and the request can be taken back. | [20 win64](win64/20-article-summary-the-book-button-queues-a-request.md) | [media](#media-20) | win64: recorded (claude); asserted by runToolsLocal | win64: 2026-12-20 |
| 21 | Four requests are queued on the page (two article summaries, a thread summary, comment labels); the person tells the assistant to handle the HN requests and the assistant works through them. | [21 win64](win64/21-assistant-queued-requests-are-handled-when-asked.md) | [media](#media-21) | win64: recorded (claude); asserted by runToolsLocal | win64: 2026-12-20 |
| 22 | Both queued article requests were handled and their summaries are kept. | [22 win64](win64/22-article-summary-the-assistant-s-article-summaries-.md) | | win64: checked on the open page; asserted by runToolsLocal | win64: 2026-12-20 |
| 23 | The assistant's thread summary shows as a box at the top of the thread. | [23 win64](win64/23-thread-summary-the-summarise-request-puts-a-box-on.md) | [media](#media-23) | win64: recorded (claude); asserted by runToolsLocal | win64: 2026-12-20 |
| 24 | The assistant's labels for the thread's comments show on the page. | [24 win64](win64/24-label-comments-the-assistant-s-labels-mark-or-fold.md) | [media](#media-24) | win64: recorded (claude); asserted by runToolsLocal | win64: 2026-12-20 |
| 25 | A star saves a story to the bookmarks and shows as set. | [25 win64](win64/25-bookmarks-a-star-saves-a-story.md) | [media](#media-25) | win64: recorded (claude); asserted by runToolsLocal | win64: 2026-12-20 |
| 26 | With twelve stars the dock lists the latest five, newest first, and says so. | [26 win64](win64/26-bookmarks-the-dock-lists-the-latest-five-of-twelve.md) | [media](#media-26) | win64: recorded (claude); asserted by runToolsLocal | win64: 2026-12-20 |
| 27 | The link in the dock opens a page that lists every bookmark, with no dock. | [27 win64](win64/27-bookmarks-the-all-bookmarks-page-lists-all-twelve.md) | [media](#media-27) | win64: recorded (claude); asserted by runToolsLocal | win64: 2026-12-20 |
| 28 | The bookmarks page pages its list. | [28 win64](win64/28-bookmarks-paging.md) | [media](#media-28) | win64: recorded (claude); asserted by runToolsLocal | win64: 2026-12-20 |
| 29 | Search narrows the bookmarks and the count says how many match; clearing restores them. | [29 win64](win64/29-bookmarks-search-narrows-the-list.md) | [media](#media-29) | win64: recorded (claude); asserted by runToolsLocal | win64: 2026-12-20 |
| 30 | A note typed on a bookmark is saved by the daemon; the bookmarks the test made are then removed. | [30 win64](win64/30-bookmarks-a-note-is-saved-and-the-test-s-bookmarks.md) | [media](#media-30) | win64: recorded (claude); asserted by runToolsLocal | win64: 2026-12-20 |
| 31 | The digest of the bookmarks, which the assistant reads, lists the saved stories. | [31 win64](win64/31-bookmarks-the-digest-lists-what-was-saved.md) | | win64: checked on the open page; asserted by runToolsLocal | win64: 2026-12-20 |
| 32 | While the skill's page code runs, no form is submitted and no write request goes to Hacker News. | [32 win64](win64/32-the-skill-writes-nothing-to-hacker-news.md) | | win64: checked on the open page; asserted by runToolsLocal | win64: 2026-12-20 |
| 33 | The token-use level sets what an article request says it will read. | [33 win64](win64/33-token-cost-the-budget-changes-what-a-request-says-.md) | | win64: checked on the open page; asserted by runToolsLocal | win64: 2026-12-20 |
| 34 | An option changed through the daemon is saved and shows on the page. | [34 win64](win64/34-fine-tune-an-option-set-through-the-daemon-is-kept.md) | | win64: checked on the open page; asserted by runToolsLocal | win64: 2026-12-20 |
| 35 | The notice that reminds the reader not to post AI-generated text is fixed at the foot of the page. | [35 win64](win64/35-the-ai-cost-bar-sits-under-the-hacker-news-bar.md) | | win64: checked on the open page; asserted by runToolsLocal | win64: 2026-12-20 |
| 36 | Ending the session frees the port and closes the browser. | [36 win64](win64/36-end-the-session-closes-and-nothing-is-left.md) | | win64: checked on the open page; asserted by runToolsLocal | win64: 2026-12-20 |

## Media

<!-- media:start -->

### Media 01

| OS | Harness | Links |
|----|---------|-------|
| **win64** | `claude` | [page](win64/media/launcher-claude-01-page.gif) / [mp4](win64/media/launcher-claude-01.mp4) |
| **win64** | `claudeapp` | [page](win64/media/launcher-claudeapp-01-page.gif) / [mp4](win64/media/launcher-claudeapp-01.mp4) |

### Media 03

| OS | Harness | Links |
|----|---------|-------|
| **win64** | `claude` | [page](win64/media/launcher-claude-03-page.gif) / [mp4](win64/media/launcher-claude-03.mp4) / [png](win64/media/launcher-claude-03.png) |

### Media 04

| OS | Harness | Links |
|----|---------|-------|
| **win64** | `claude` | [page](win64/media/launcher-claude-04-page.gif) / [mp4](win64/media/launcher-claude-04.mp4) / [png](win64/media/launcher-claude-04.png) |

### Media 05

| OS | Harness | Links |
|----|---------|-------|
| **win64** | `claude` | [page](win64/media/launcher-claude-05-page.gif) / [mp4](win64/media/launcher-claude-05.mp4) / [png](win64/media/launcher-claude-05.png) |

### Media 06

| OS | Harness | Links |
|----|---------|-------|
| **win64** | `claude` | [page](win64/media/launcher-claude-06-page.gif) / [mp4](win64/media/launcher-claude-06.mp4) / [png](win64/media/launcher-claude-06.png) |

### Media 08

| OS | Harness | Links |
|----|---------|-------|
| **win64** | `claude` | [page](win64/media/launcher-claude-08-page.gif) / [mp4](win64/media/launcher-claude-08.mp4) / [png](win64/media/launcher-claude-08.png) |

### Media 09

| OS | Harness | Links |
|----|---------|-------|
| **win64** | `claude` | [page](win64/media/launcher-claude-09-page.gif) / [mp4](win64/media/launcher-claude-09.mp4) / [png](win64/media/launcher-claude-09.png) |

### Media 10

| OS | Harness | Links |
|----|---------|-------|
| **win64** | `claude` | [page](win64/media/launcher-claude-10-page.gif) / [mp4](win64/media/launcher-claude-10.mp4) / [png](win64/media/launcher-claude-10.png) |

### Media 11

| OS | Harness | Links |
|----|---------|-------|
| **win64** | `claude` | [page](win64/media/launcher-claude-11-page.gif) / [mp4](win64/media/launcher-claude-11.mp4) / [png](win64/media/launcher-claude-11.png) |

### Media 12

| OS | Harness | Links |
|----|---------|-------|
| **win64** | `claude` | [page](win64/media/launcher-claude-12-page.gif) / [mp4](win64/media/launcher-claude-12.mp4) / [png](win64/media/launcher-claude-12.png) |

### Media 13

| OS | Harness | Links |
|----|---------|-------|
| **win64** | `claude` | [page](win64/media/launcher-claude-13-page.gif) / [mp4](win64/media/launcher-claude-13.mp4) / [png](win64/media/launcher-claude-13.png) |

### Media 14

| OS | Harness | Links |
|----|---------|-------|
| **win64** | `claude` | [page](win64/media/launcher-claude-14-page.gif) / [mp4](win64/media/launcher-claude-14.mp4) / [png](win64/media/launcher-claude-14.png) |

### Media 15

| OS | Harness | Links |
|----|---------|-------|
| **win64** | `claude` | [page](win64/media/launcher-claude-15-page.gif) / [mp4](win64/media/launcher-claude-15.mp4) / [png](win64/media/launcher-claude-15.png) |

### Media 16

| OS | Harness | Links |
|----|---------|-------|
| **win64** | `claude` | [page](win64/media/launcher-claude-16-page.gif) / [mp4](win64/media/launcher-claude-16.mp4) / [png](win64/media/launcher-claude-16.png) |

### Media 17

| OS | Harness | Links |
|----|---------|-------|
| **win64** | `claude` | [page](win64/media/launcher-claude-17-page.gif) / [mp4](win64/media/launcher-claude-17.mp4) / [png](win64/media/launcher-claude-17.png) |

### Media 18

| OS | Harness | Links |
|----|---------|-------|
| **win64** | `claude` | [page](win64/media/launcher-claude-18-page.gif) / [mp4](win64/media/launcher-claude-18.mp4) / [png](win64/media/launcher-claude-18.png) |

### Media 19

| OS | Harness | Links |
|----|---------|-------|
| **win64** | `claude` | [page](win64/media/launcher-claude-19-page.gif) / [mp4](win64/media/launcher-claude-19.mp4) / [png](win64/media/launcher-claude-19.png) |

### Media 20

| OS | Harness | Links |
|----|---------|-------|
| **win64** | `claude` | [page](win64/media/launcher-claude-20-page.gif) / [mp4](win64/media/launcher-claude-20.mp4) / [png](win64/media/launcher-claude-20.png) |

### Media 21

| OS | Harness | Links |
|----|---------|-------|
| **win64** | `claude` | [page](win64/media/launcher-claude-21-page.gif) / [mp4](win64/media/launcher-claude-21.mp4) |

### Media 23

| OS | Harness | Links |
|----|---------|-------|
| **win64** | `claude` | [page](win64/media/launcher-claude-23-page.gif) / [mp4](win64/media/launcher-claude-23.mp4) |

### Media 24

| OS | Harness | Links |
|----|---------|-------|
| **win64** | `claude` | [page](win64/media/launcher-claude-24-page.gif) / [mp4](win64/media/launcher-claude-24.mp4) |

### Media 25

| OS | Harness | Links |
|----|---------|-------|
| **win64** | `claude` | [page](win64/media/launcher-claude-25-page.gif) / [mp4](win64/media/launcher-claude-25.mp4) / [png](win64/media/launcher-claude-25.png) |

### Media 26

| OS | Harness | Links |
|----|---------|-------|
| **win64** | `claude` | [page](win64/media/launcher-claude-26-page.gif) / [mp4](win64/media/launcher-claude-26.mp4) / [png](win64/media/launcher-claude-26.png) |

### Media 27

| OS | Harness | Links |
|----|---------|-------|
| **win64** | `claude` | [page](win64/media/launcher-claude-27-page.gif) / [mp4](win64/media/launcher-claude-27.mp4) / [png](win64/media/launcher-claude-27.png) |

### Media 28

| OS | Harness | Links |
|----|---------|-------|
| **win64** | `claude` | [page](win64/media/launcher-claude-28-page.gif) / [mp4](win64/media/launcher-claude-28.mp4) / [png](win64/media/launcher-claude-28.png) |

### Media 29

| OS | Harness | Links |
|----|---------|-------|
| **win64** | `claude` | [page](win64/media/launcher-claude-29-page.gif) / [mp4](win64/media/launcher-claude-29.mp4) / [png](win64/media/launcher-claude-29.png) |

### Media 30

| OS | Harness | Links |
|----|---------|-------|
| **win64** | `claude` | [page](win64/media/launcher-claude-30-page.gif) / [mp4](win64/media/launcher-claude-30.mp4) / [png](win64/media/launcher-claude-30.png) |

<!-- media:end -->

## Timings

Seconds each scenario took (the sum of its steps), per platform and harness; written by runToolsLocal after every run.

<!-- timings:start -->

| Scenario | win64 claude | win64 claudeapp |
|---|---|---|
| HN | 100.4 s | 209.5 s FAIL |
| HN03 | 19.3 s | 0.5 s FAIL |
| HN04 | 28.1 s | 0.5 s FAIL |
| HN05 | 28.3 s | 0.5 s FAIL |
| HN06 | 11.2 s | 0.5 s FAIL |
| HN07 | 2.0 s | 0.5 s FAIL |
| HN08 | 11.3 s | 0.5 s FAIL |
| HN09 | 4.9 s | 0.5 s FAIL |
| HN10 | 4.9 s | 0.5 s FAIL |
| HN11 | 3.8 s | 0.5 s FAIL |
| HN12 | 3.1 s | 0.5 s FAIL |
| HN13 | 3.0 s | 0.5 s FAIL |
| HN14 | 3.1 s | 0.5 s FAIL |
| HN15 | 3.1 s | 0.5 s FAIL |
| HN16 | 3.4 s | 0.5 s FAIL |
| HN17 | 3.0 s | 0.5 s FAIL |
| HN18 | 3.1 s | 0.5 s FAIL |
| HN19 | 3.1 s | 0.5 s FAIL |
| HN20 | 3.1 s | 0.5 s FAIL |
| HN21 | 133.1 s | 71.6 s FAIL |
| HN22 | 6.1 s | 0.5 s FAIL |
| HN23 | 1.5 s | 0.5 s FAIL |
| HN24 | 3.6 s | 0.5 s FAIL |
| HN25 | 1.0 s | 0.5 s FAIL |
| HN26 | 11.5 s | 0.5 s FAIL |
| HN27 | 3.3 s | 0.5 s FAIL |
| HN28 | 3.1 s | 0.5 s FAIL |
| HN29 | 3.1 s | 0.5 s FAIL |
| HN30 | 7.2 s | 0.5 s FAIL |
| HN31 | 2.0 s | 0.5 s FAIL |
| HN32 | 2.1 s | 0.5 s FAIL |
| HN33 | 2.1 s | 0.5 s FAIL |
| HN34 | 0.1 s | 0.5 s FAIL |
| HN35 | 2.0 s | 0.5 s FAIL |
| HN36 | 6.8 s | 0.5 s FAIL |
| **total** | 7.2 min (35 of 35) | 5.0 min (35 of 35) |
| measured | 2026-12-20 I9PC | 2026-12-20 I9PC |

<!-- timings:end -->
