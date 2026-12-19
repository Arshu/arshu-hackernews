# Verification: Arshu Hacker News

The scenario pages and recordings of this skill were made with the launcher before it was renamed Arshu and before it worked inside Claude Desktop and Codex Desktop, so they were removed. They are being re-recorded with the current launcher, mainly in Claude Desktop. Until a scenario is recorded again it is not claimed here.

The launcher's own verification reports are at <https://launcher.arshucs.com/Verification/verification-report.html>.

## Scenarios

Each row is a scenario that ran in the Claude desktop app (`claudeapp`) and passed, with its recording and the date. A scenario that is not listed has not been verified again yet.

| # | Task | Document | Media | Result | Date |
|---|------|----------|-------|--------|------|
| 01 | In the Claude desktop app the person asks for the Hacker News front page grouped by topic, and the assistant opens it in the shared browser. | [01](01-hacker-news-groups.md) | [media](#media-01) | recorded (claudeapp); asserted by runToolsLocal | 2026-12-19 |
| 06 | The skill's dock tab is on the Hacker News front page and opens the dock. | [06](06-the-dock-tab-is-on-the-page-and-opens.md) |  | checked on the open page; asserted by runToolsLocal | 2026-12-19 |
| 07 | The page shows Hacker News's own front page rows with the skill's marks on them. | [07](07-the-front-page-rows-are-the-real-front-page.md) |  | checked on the open page; asserted by runToolsLocal | 2026-12-19 |
| 08 | The look module's dark theme and wide layout are applied to the page, and the user's own look is put back. | [08](08-look-dark-theme-and-wide-layout.md) |  | checked on the open page; asserted by runToolsLocal | 2026-12-19 |
| 09 | A thread page draws guide lines for the comment levels. | [09](09-look-comment-indent-guides-on-a-thread.md) |  | checked on the open page; asserted by runToolsLocal | 2026-12-19 |
| 10 | In a thread the poster's own comments carry a mark. | [10](10-look-the-original-poster-is-highlighted-in-a-threa.md) |  | checked on the open page; asserted by runToolsLocal | 2026-12-19 |
| 12 | Stories by high-karma submitters carry a mark, and turning the option off takes it away. | [12](12-triage-high-karma-submitters-are-marked.md) |  | checked on the open page; asserted by runToolsLocal | 2026-12-19 |
| 13 | The topic groups show as chips with counts in the dock and the rows are coloured by group. | [13](13-triage-topic-groups-show-as-chips-and-coloured-row.md) |  | checked on the open page; asserted by runToolsLocal | 2026-12-19 |
| 14 | A topic group added through the options gets its chip in the dock and is removed again. | [14](14-triage-a-group-can-be-added.md) |  | checked on the open page; asserted by runToolsLocal | 2026-12-19 |
| 15 | Fast-rising stories show their points per hour, and turning the option off takes the badges away. | [15](15-triage-velocity-points-per-hour.md) |  | checked on the open page; asserted by runToolsLocal | 2026-12-19 |
| 17 | Muting a site hides its stories and the page counts them as muted. | [17](17-mute-a-site-is-muted-and-its-stories-hidden.md) |  | checked on the open page; asserted by runToolsLocal | 2026-12-19 |
| 18 | Undoing a mute shows the stories again and your own mute list is as it was. | [18](18-mute-undo-shows-the-stories-again.md) |  | checked on the open page; asserted by runToolsLocal | 2026-12-19 |
| 19 | A word set as an alert marks the stories that contain it, and clearing it removes the marks. | [19](19-alerts-a-word-marks-matching-stories.md) |  | checked on the open page; asserted by runToolsLocal | 2026-12-19 |
| 20 | The book button on a story queues a request for the assistant to summarise the article, and the request can be taken back. | [20](20-article-summary-the-book-button-queues-a-request.md) |  | checked on the open page; asserted by runToolsLocal | 2026-12-19 |
| 25 | A star saves a story to the bookmarks and shows as set. | [25](25-bookmarks-a-star-saves-a-story.md) |  | checked on the open page; asserted by runToolsLocal | 2026-12-19 |
| 26 | With twelve stars the dock lists the latest five, newest first, and says so. | [26](26-bookmarks-the-dock-lists-the-latest-five-of-twelve.md) |  | checked on the open page; asserted by runToolsLocal | 2026-12-19 |
| 27 | The link in the dock opens a page that lists every bookmark, with no dock. | [27](27-bookmarks-the-all-bookmarks-page-lists-all-twelve.md) |  | checked on the open page; asserted by runToolsLocal | 2026-12-19 |
| 28 | The bookmarks page pages its list. | [28](28-bookmarks-paging.md) |  | checked on the open page; asserted by runToolsLocal | 2026-12-19 |
| 29 | Search narrows the bookmarks and the count says how many match; clearing restores them. | [29](29-bookmarks-search-narrows-the-list.md) |  | checked on the open page; asserted by runToolsLocal | 2026-12-19 |
| 30 | A note typed on a bookmark is saved by the daemon; the bookmarks the test made are then removed. | [30](30-bookmarks-a-note-is-saved-and-the-test-s-bookmarks.md) |  | checked on the open page; asserted by runToolsLocal | 2026-12-19 |
| 31 | The digest of the bookmarks, which the assistant reads, lists the saved stories. | [31](31-bookmarks-the-digest-lists-what-was-saved.md) |  | checked on the open page; asserted by runToolsLocal | 2026-12-19 |
| 33 | The token-use level sets what an article request says it will read. | [33](33-token-cost-the-budget-changes-what-a-request-says-.md) |  | checked on the open page; asserted by runToolsLocal | 2026-12-19 |
| 34 | An option changed through the daemon is saved and shows on the page. | [34](34-fine-tune-an-option-set-through-the-daemon-is-kept.md) |  | checked on the open page; asserted by runToolsLocal | 2026-12-19 |
| 35 | The notice that reminds the reader not to post AI-generated text is fixed at the foot of the page. | [35](35-the-ai-cost-bar-sits-under-the-hacker-news-bar.md) |  | checked on the open page; asserted by runToolsLocal | 2026-12-19 |
| 36 | Ending the session frees the port and closes the browser. | [36](36-end-the-session-closes-and-nothing-is-left.md) |  | checked on the open page; asserted by runToolsLocal | 2026-12-19 |

## Media

<!-- media:start -->

### Media 01

| OS | Harness | Links |
|----|---------|-------|
| **win64** | `claudeapp` | [page](media/launcher-claudeapp-01-page.gif) / [mp4](media/launcher-claudeapp-01.mp4) |

<!-- media:end -->

## Timings

Seconds each scenario took (the sum of its steps), per platform and harness; written by runToolsLocal after every run.

<!-- timings:start -->

| Scenario | win64 claudeapp |
|---|---|
| HN | 111.9 s |
| HN06 | 0.1 s |
| HN07 | 0.0 s |
| HN08 | 0.2 s |
| HN09 | 4.5 s |
| HN10 | 1.8 s |
| HN12 | 0.1 s |
| HN13 | 0.0 s |
| HN14 | 0.1 s |
| HN15 | 0.1 s |
| HN17 | 0.0 s |
| HN18 | 0.1 s |
| HN19 | 0.2 s |
| HN20 | 0.1 s |
| HN25 | 0.0 s |
| HN26 | 8.5 s |
| HN27 | 0.3 s |
| HN28 | 0.1 s |
| HN29 | 0.1 s |
| HN30 | 6.2 s |
| HN31 | 0.2 s |
| HN33 | 0.3 s |
| HN34 | 0.1 s |
| HN35 | 0.0 s |
| HN36 | 1.1 s |
| **total** | 2.3 min (25 of 25) |
| measured | 2026-12-19 I9PC |

<!-- timings:end -->
