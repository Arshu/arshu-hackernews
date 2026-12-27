# Verification: Arshu Hacker News

Run by the skill itself in the session's browser, starting from a clean state: 34 passed, 0 failed, 0 skipped.

The launcher's own verification reports are at <https://launcher.arshucs.com/Verification/verification-report.html>.

## Scenarios

Total: the run 2 min 20 s, the clips 3 min 14 s, recordings GIF 18.1 MB and MP4 11.8 MB.

Rows marked **AI** use the assistant: they cost tokens and their wording differs from run to run.

| # | AI | Task | Document | Media | Result | Run | Clip | GIF | MP4 | Date |
|---|----|------|----------|-------|--------|-----|------|-----|-----|------|
| HN |  | The launcher session opens beside a terminal, the skill's daemon is started, and the Hacker News front page opens in the shared browser with the dock and the topic groups. | [HN win64](win64/HN-the-hacker-news-page-opens-with-the-dock-and-the.md) | [media](#media-hn) | win64: pass | 1 s | 3 s | 585 KB | 329 KB | win64: 2026-12-26 |
| HN03 |  | Choosing the contributor persona turns on its modules (triage, look, opportunities) and the dock shows only those sections. | [HN03 win64](win64/HN03-persona-contributor-sees-only-its-own-dock-secti.md) | [media](#media-hn03) | win64: pass | 20 s | 18 s | 1.0 MB | 829 KB | win64: 2026-12-26 |
| HN04 |  | Choosing the maker persona turns on its modules (look, bookmarks) and the dock shows only those sections. | [HN04 win64](win64/HN04-persona-maker-sees-only-its-own-dock-sections.md) | [media](#media-hn04) | win64: pass | 18 s | 13 s | 897 KB | 733 KB | win64: 2026-12-26 |
| HN05 |  | Choosing the researcher persona turns on its modules (bookmarks, triage, look) and the dock shows only those sections. | [HN05 win64](win64/HN05-persona-researcher-sees-only-its-own-dock-sectio.md) | [media](#media-hn05) | win64: pass | 18 s | 13 s | 910 KB | 725 KB | win64: 2026-12-26 |
| HN06 |  | The skill's dock tab is on the Hacker News front page and opens the dock. | [HN06 win64](win64/HN06-the-dock-tab-is-on-the-page-and-opens.md) | [media](#media-hn06) | win64: pass | 5 s | 6 s | 581 KB | 358 KB | win64: 2026-12-26 |
| HN07 |  | The page shows Hacker News's own front page rows with the skill's marks on them. | [HN07 win64](win64/HN07-the-front-page-rows-are-the-real-front-page.md) | [media](#media-hn07) | win64: pass | 1 s | 4 s | 343 KB | 232 KB | win64: 2026-12-26 |
| HN08 |  | The look module's dark theme and wide layout are applied to the page, and the user's own look is put back. | [HN08 win64](win64/HN08-look-dark-theme-and-wide-layout.md) | [media](#media-hn08) | win64: pass | 5 s | 8 s | 792 KB | 498 KB | win64: 2026-12-26 |
| HN09 |  | A thread page draws guide lines for the comment levels. | [HN09 win64](win64/HN09-look-comment-indent-guides-on-a-thread.md) | [media](#media-hn09) | win64: pass | 6 s | 7 s | 898 KB | 657 KB | win64: 2026-12-26 |
| HN10 |  | In a thread the poster's own comments carry a mark. | [HN10 win64](win64/HN10-look-the-original-poster-is-highlighted-in-a-thr.md) | [media](#media-hn10) | win64: pass | 4 s | 4 s | 331 KB | 230 KB | win64: 2026-12-26 |
| HN11 |  | A comment that repeats an earlier one is folded away. | [HN11 win64](win64/HN11-look-near-duplicate-comments-are-collapsed.md) | [media](#media-hn11) | win64: pass | 3 s | 4 s | 309 KB | 205 KB | win64: 2026-12-26 |
| HN12 |  | Stories by high-karma submitters carry a mark, and turning the option off takes it away. | [HN12 win64](win64/HN12-triage-high-karma-submitters-are-marked.md) | [media](#media-hn12) | win64: pass | 1 s | 4 s | 363 KB | 239 KB | win64: 2026-12-26 |
| HN13 |  | The topic groups show as chips with counts in the dock and the rows are coloured by group. | [HN13 win64](win64/HN13-triage-topic-groups-show-as-chips-and-coloured-r.md) | [media](#media-hn13) | win64: pass | 1 s | 4 s | 343 KB | 232 KB | win64: 2026-12-26 |
| HN14 |  | A topic group added through the options gets its chip in the dock and is removed again. | [HN14 win64](win64/HN14-triage-a-group-can-be-added.md) | [media](#media-hn14) | win64: pass | 1 s | 4 s | 391 KB | 255 KB | win64: 2026-12-26 |
| HN15 |  | Fast-rising stories show their points per hour, and turning the option off takes the badges away. | [HN15 win64](win64/HN15-triage-velocity-points-per-hour.md) | [media](#media-hn15) | win64: pass | 1 s | 4 s | 365 KB | 238 KB | win64: 2026-12-26 |
| HN16 |  | A story whose link was opened is dimmed on the list. | [HN16 win64](win64/HN16-triage-stories-already-opened-are-dimmed.md) | [media](#media-hn16) | win64: pass | 4 s | 4 s | 740 KB | 497 KB | win64: 2026-12-26 |
| HN17 |  | Muting a site hides its stories and the page counts them as muted. | [HN17 win64](win64/HN17-mute-a-site-is-muted-and-its-stories-hidden.md) | [media](#media-hn17) | win64: pass | 1 s | 4 s | 332 KB | 227 KB | win64: 2026-12-26 |
| HN18 |  | Undoing a mute shows the stories again and your own mute list is as it was. | [HN18 win64](win64/HN18-mute-undo-shows-the-stories-again.md) | [media](#media-hn18) | win64: pass | 1 s | 4 s | 343 KB | 232 KB | win64: 2026-12-26 |
| HN19 |  | A word set as an alert marks the stories that contain it, and clearing it removes the marks. | [HN19 win64](win64/HN19-alerts-a-word-marks-matching-stories.md) | [media](#media-hn19) | win64: pass | 1 s | 4 s | 354 KB | 235 KB | win64: 2026-12-26 |
| HN20 |  | The book button on a story queues a request for the assistant to summarise the article, and the request can be taken back. | [HN20 win64](win64/HN20-article-summary-the-book-button-queues-a-request.md) | [media](#media-hn20) | win64: pass | 1 s | 4 s | 343 KB | 232 KB | win64: 2026-12-26 |
| HN21 | **AI** | Four requests are queued on the page (two article summaries, a thread summary, comment labels); the person tells the assistant to handle the HN requests and the assistant works through them. | [HN21 win64](win64/HN21-assistant-queued-requests-are-handled-when-asked.md) | [media](#media-hn21) | win64: pass | 14 s | 8 s | 318 KB | 226 KB | win64: 2026-12-27 |
| HN22 | **AI** | Both queued article requests were handled and their summaries are kept. | [HN22 win64](win64/HN22-article-summary-the-assistant-s-article-summarie.md) | [media](#media-hn22) | win64: pass | 2 s | 3 s | 348 KB | 227 KB | win64: 2026-12-26 |
| HN23 | **AI** | The assistant's thread summary shows as a box at the top of the thread. | [HN23 win64](win64/HN23-thread-summary-the-summarise-request-puts-a-box-.md) | [media](#media-hn23) | win64: pass | 3 s | 5 s | 866 KB | 639 KB | win64: 2026-12-26 |
| HN24 | **AI** | The assistant's labels for the thread's comments show on the page. | [HN24 win64](win64/HN24-label-comments-the-assistant-s-labels-mark-or-fo.md) | [media](#media-hn24) | win64: pass | 2 s | 5 s | 854 KB | 344 KB | win64: 2026-12-26 |
| HN25 |  | A star saves a story to the bookmarks and shows as set. | [HN25 win64](win64/HN25-bookmarks-a-star-saves-a-story.md) | [media](#media-hn25) | win64: pass | 1 s | 4 s | 357 KB | 240 KB | win64: 2026-12-26 |
| HN26 |  | With twelve stars the dock lists the latest five, newest first, and says so. | [HN26 win64](win64/HN26-bookmarks-the-dock-lists-the-latest-five-of-twel.md) | [media](#media-hn26) | win64: pass | 10 s | 11 s | 778 KB | 456 KB | win64: 2026-12-26 |
| HN27 |  | The link in the dock opens a page that lists every bookmark, with no dock. | [HN27 win64](win64/HN27-bookmarks-the-all-bookmarks-page-lists-all-twelv.md) | [media](#media-hn27) | win64: pass | 1 s | 4 s | 532 KB | 259 KB | win64: 2026-12-26 |
| HN28 |  | The bookmarks page pages its list. | [HN28 win64](win64/HN28-bookmarks-paging.md) | [media](#media-hn28) | win64: pass | 1 s | 4 s | 315 KB | 118 KB | win64: 2026-12-26 |
| HN29 |  | Search narrows the bookmarks and the count says how many match; clearing restores them. | [HN29 win64](win64/HN29-bookmarks-search-narrows-the-list.md) | [media](#media-hn29) | win64: pass | 1 s | 4 s | 230 KB | 142 KB | win64: 2026-12-26 |
| HN30 |  | A note typed on a bookmark is saved by the daemon; the bookmarks the test made are then removed. | [HN30 win64](win64/HN30-bookmarks-a-note-is-saved-and-the-test-s-bookmar.md) | [media](#media-hn30) | win64: pass | 7 s | 10 s | 1.4 MB | 767 KB | win64: 2026-12-26 |
| HN31 |  | The digest of the bookmarks, which the assistant reads, lists the saved stories. | [HN31 win64](win64/HN31-bookmarks-the-digest-lists-what-was-saved.md) | [media](#media-hn31) | win64: pass | 1 s | 4 s | 230 KB | 142 KB | win64: 2026-12-26 |
| HN32 |  | While the skill's page code runs, no form is submitted and no write request goes to Hacker News. | [HN32 win64](win64/HN32-the-skill-writes-nothing-to-hacker-news.md) | [media](#media-hn32) | win64: pass | 1 s | 4 s | 600 KB | 339 KB | win64: 2026-12-26 |
| HN33 |  | The token-use level sets what an article request says it will read. | [HN33 win64](win64/HN33-token-cost-the-budget-changes-what-a-request-say.md) | [media](#media-hn33) | win64: pass | 1 s | 4 s | 343 KB | 232 KB | win64: 2026-12-26 |
| HN34 |  | An option changed through the daemon is saved and shows on the page. | [HN34 win64](win64/HN34-fine-tune-an-option-set-through-the-daemon-is-ke.md) | [media](#media-hn34) | win64: pass | 1 s | 4 s | 343 KB | 233 KB | win64: 2026-12-26 |
| HN35 |  | The notice that reminds the reader not to post AI-generated text is fixed at the foot of the page. | [HN35 win64](win64/HN35-the-hacker-news-notice-bar-is-at-the-foot-of-the.md) | [media](#media-hn35) | win64: pass | 1 s | 4 s | 343 KB | 232 KB | win64: 2026-12-26 |

## Media

### Media HN

| OS | Links |
|----|-------|
| **win64** | [page](win64/media/HN.gif) / [mp4](win64/media/HN.mp4) |

### Media HN03

| OS | Links |
|----|-------|
| **win64** | [page](win64/media/HN03.gif) / [mp4](win64/media/HN03.mp4) |

### Media HN04

| OS | Links |
|----|-------|
| **win64** | [page](win64/media/HN04.gif) / [mp4](win64/media/HN04.mp4) |

### Media HN05

| OS | Links |
|----|-------|
| **win64** | [page](win64/media/HN05.gif) / [mp4](win64/media/HN05.mp4) |

### Media HN06

| OS | Links |
|----|-------|
| **win64** | [page](win64/media/HN06.gif) / [mp4](win64/media/HN06.mp4) |

### Media HN07

| OS | Links |
|----|-------|
| **win64** | [page](win64/media/HN07.gif) / [mp4](win64/media/HN07.mp4) |

### Media HN08

| OS | Links |
|----|-------|
| **win64** | [page](win64/media/HN08.gif) / [mp4](win64/media/HN08.mp4) |

### Media HN09

| OS | Links |
|----|-------|
| **win64** | [page](win64/media/HN09.gif) / [mp4](win64/media/HN09.mp4) |

### Media HN10

| OS | Links |
|----|-------|
| **win64** | [page](win64/media/HN10.gif) / [mp4](win64/media/HN10.mp4) |

### Media HN11

| OS | Links |
|----|-------|
| **win64** | [page](win64/media/HN11.gif) / [mp4](win64/media/HN11.mp4) |

### Media HN12

| OS | Links |
|----|-------|
| **win64** | [page](win64/media/HN12.gif) / [mp4](win64/media/HN12.mp4) |

### Media HN13

| OS | Links |
|----|-------|
| **win64** | [page](win64/media/HN13.gif) / [mp4](win64/media/HN13.mp4) |

### Media HN14

| OS | Links |
|----|-------|
| **win64** | [page](win64/media/HN14.gif) / [mp4](win64/media/HN14.mp4) |

### Media HN15

| OS | Links |
|----|-------|
| **win64** | [page](win64/media/HN15.gif) / [mp4](win64/media/HN15.mp4) |

### Media HN16

| OS | Links |
|----|-------|
| **win64** | [page](win64/media/HN16.gif) / [mp4](win64/media/HN16.mp4) |

### Media HN17

| OS | Links |
|----|-------|
| **win64** | [page](win64/media/HN17.gif) / [mp4](win64/media/HN17.mp4) |

### Media HN18

| OS | Links |
|----|-------|
| **win64** | [page](win64/media/HN18.gif) / [mp4](win64/media/HN18.mp4) |

### Media HN19

| OS | Links |
|----|-------|
| **win64** | [page](win64/media/HN19.gif) / [mp4](win64/media/HN19.mp4) |

### Media HN20

| OS | Links |
|----|-------|
| **win64** | [page](win64/media/HN20.gif) / [mp4](win64/media/HN20.mp4) |

### Media HN21

| OS | Links |
|----|-------|
| **win64** | [page](win64/media/HN21.gif) / [mp4](win64/media/HN21.mp4) |

### Media HN22

| OS | Links |
|----|-------|
| **win64** | [page](win64/media/HN22.gif) / [mp4](win64/media/HN22.mp4) |

### Media HN23

| OS | Links |
|----|-------|
| **win64** | [page](win64/media/HN23.gif) / [mp4](win64/media/HN23.mp4) |

### Media HN24

| OS | Links |
|----|-------|
| **win64** | [page](win64/media/HN24.gif) / [mp4](win64/media/HN24.mp4) |

### Media HN25

| OS | Links |
|----|-------|
| **win64** | [page](win64/media/HN25.gif) / [mp4](win64/media/HN25.mp4) |

### Media HN26

| OS | Links |
|----|-------|
| **win64** | [page](win64/media/HN26.gif) / [mp4](win64/media/HN26.mp4) |

### Media HN27

| OS | Links |
|----|-------|
| **win64** | [page](win64/media/HN27.gif) / [mp4](win64/media/HN27.mp4) |

### Media HN28

| OS | Links |
|----|-------|
| **win64** | [page](win64/media/HN28.gif) / [mp4](win64/media/HN28.mp4) |

### Media HN29

| OS | Links |
|----|-------|
| **win64** | [page](win64/media/HN29.gif) / [mp4](win64/media/HN29.mp4) |

### Media HN30

| OS | Links |
|----|-------|
| **win64** | [page](win64/media/HN30.gif) / [mp4](win64/media/HN30.mp4) |

### Media HN31

| OS | Links |
|----|-------|
| **win64** | [page](win64/media/HN31.gif) / [mp4](win64/media/HN31.mp4) |

### Media HN32

| OS | Links |
|----|-------|
| **win64** | [page](win64/media/HN32.gif) / [mp4](win64/media/HN32.mp4) |

### Media HN33

| OS | Links |
|----|-------|
| **win64** | [page](win64/media/HN33.gif) / [mp4](win64/media/HN33.mp4) |

### Media HN34

| OS | Links |
|----|-------|
| **win64** | [page](win64/media/HN34.gif) / [mp4](win64/media/HN34.mp4) |

### Media HN35

| OS | Links |
|----|-------|
| **win64** | [page](win64/media/HN35.gif) / [mp4](win64/media/HN35.mp4) |
