# Verification: joint-hackernews

## The skill, as recorded on 2026-12-16

One screen recording per feature, made with the skill running and the AI cost bar on.

<!-- recordings:start -->
| # | Task being verified | Recording | Result | Date |
|---|---|---|---|---|
| 00 | HN opens in its own tab with the HN ⚙ tab and the AI cost bar at the bottom. | [GIF](../media/tutorial/00-open-hacker-news.gif) | recorded | 2026-12-16 |
| 01 | The dock opens with the Reader sections (Look, Stories, Topics, Bookmarks), moves to the left, then back to the right. | [GIF](../media/tutorial/01-dock.gif) | recorded | 2026-12-16 |
| 02 | A karma badge (edent 35k) and a velocity badge (⚡N/h) ringed in turn; a story opened and Back: its row is dimmed. | [GIF](../media/tutorial/02-front-page-signals.gif) | recorded (The yellow ring around a badge is a recording aid (a temporary outline), not part of the skill; Dimming after Back needed a fix in hn-inject.js: Back restores the page from the back/forward cache, where the dimming did not run; the click now dims the row at once) | 2026-12-16 |
| 03 | Keyword group badges; the AI chip filters the page; Ask Claude to classify, Claude handles it, the Others stories get groups; the cost bar rises ($1.23 to $1.42). | [GIF](../media/tutorial/03-topic-groups.gif) | recorded (Ring around a group badge is a recording aid) | 2026-12-16 |
| 04 | 📖 on "This Weight Does Not Spark Joy" shows ⏳ queued; Claude handles it; the row shows "📖 4 min" with the summary as tooltip. | [GIF](../media/tutorial/04-article-summary.gif) | recorded (The tooltip box is a recording aid showing the badge's title text: a native tooltip is not drawn in a page capture) | 2026-12-16 |
| 05 | The MacBooks keystroke thread opens with indent guides and the poster's comment highlighted; theme switched to dark, then sepia. | [GIF](../media/tutorial/05-reading-a-thread.gif) | recorded (No near-duplicate fold: none of the front-page threads that day had one together with poster replies (the Loop Engineering thread had one, but no poster replies and 228 comments)) | 2026-12-16 |
| 06 | Summarise in the dock; Claude reads 98 of 141 comments and writes the summary box: positions citing commenters, "Written by Claude from 98 of 141 comments"; a jump link followed. | [GIF](../media/tutorial/06-thread-summary.gif) | recorded (Two recordings joined: the first jump-link click matched two links (that comment is cited twice) and failed; the jump was recorded as a second part. The first part ends at 40.8 s, before the failed click, since the second opens on the same view) | 2026-12-16 |
| 07 | Label comments in the dock; Claude labels 16 comments; 12 snark, low-value and repeat comments fold to a stub; one "show" clicked. | [GIF](../media/tutorial/07-label-comments.gif) | recorded (No comment in the thread was a clear personal attack, so none is labelled attack; Label sensitivity (discussion.labels) raised from 1 to 3 for this clip so snark and low-value fold too, then set back to 1) | 2026-12-16 |
| 08 | ☆ on the story and on a comment; a note and tags in the dock; Copy as Markdown; the bookmarks page opened and searched ("motion": 1 of 2). | [GIF](../media/tutorial/08-bookmarks.gif) | recorded (Two recordings joined: the bookmarks page opens in a new tab, and a recording follows the tab it started on; Copy as Markdown is in the dock, not on the bookmarks page; it is clicked in the dock; The bookmarks-page recording had three short light-coloured flashes (a capture glitch, about 4.25-5.0 s, 8.75-9.25 s, 9.75-10.5 s); they are cut, so the letters of "motion" being typed are not seen, only the result) | 2026-12-16 |
| 09 | Scrolled to the bottom: the notice "Write your own words. Please don't post AI-generated comments, replies or submissions to HN." and the AI cost bar, both ringed. | [GIF](../media/tutorial/09-cost-and-guard.gif) | recorded (Ring is a recording aid) | 2026-12-16 |
| 10 | reset, persona contributor, reload; the dock's Worth joining list (early, quiet threads in the groups, Ask HN with no answer); one opened. | [GIF](../media/tutorial/10-worth-joining.gif) | recorded | 2026-12-16 |
<!-- recordings:end -->

## By feature, with video and screenshots (2026-11-10)

The index for checking, by hand and by recording, what the `joint-hackernews` skill does. It is read-only: nothing is ever written to Hacker News. Persona, token level and dock side are asked once at the first run; the persona cannot be changed afterwards. Media sits in [media/](media/).

Last recording: 2026-11-10 (Reader persona).

| # | Task being verified | Document | Media | Result | Date |
|---|---|---|---|---|---|
| 01 | Launching with the skill asks three questions (persona, token use, dock side) and opens Hacker News with the dock. The persona is then fixed and a second choice is refused. | [01](01-persona-and-launch.md) | [launch gif](media/hn-01-launch.gif) / [mp4](media/hn-01-launch.mp4) / [png](media/hn-01-launch.png), [persona gif](media/hn-01-persona.gif) / [mp4](media/hn-01-persona.mp4) / [png](media/hn-01-persona.png), [opens gif](media/hn-01-opens.gif) / [mp4](media/hn-01-opens.mp4) / [png](media/hn-01-opens.png) | recorded (Reader) | 2026-11-10 |
| 02 | The HN ⚙ tab opens a dock that can sit on any of four sides and shows only the sections of the chosen persona. | [02](02-dock.md) | [gif](media/hn-02-dock.gif) / [mp4](media/hn-02-dock.mp4) / [png](media/hn-02-dock.png) | recorded (Reader) | 2026-11-10 |
| 03 | The front page marks high-karma submitters, stories gaining points per hour, stories new since the last visit, and dims stories already opened. | [03](03-front-page-signals.md) | [gif](media/hn-03-signals.gif) / [mp4](media/hn-03-signals.mp4) / [png](media/hn-03-signals.png) | recorded (Reader) | 2026-11-10 |
| 04 | Stories get free keyword topic badges; the dock chips count them and filter the page. Claude can classify the rest on request. | [04](04-topic-groups.md) | [groups gif](media/hn-04-groups.gif) / [mp4](media/hn-04-groups.mp4) / [png](media/hn-04-groups.png), [classify gif](media/hn-04-classify.gif) / [mp4](media/hn-04-classify.mp4) / [png](media/hn-04-classify.png) | recorded (Reader) | 2026-11-10 |
| 05 | The 📖 on a story queues an article summary ("⏳ queued"); after Claude reads the linked article the row shows "📖 N min" with the summary as tooltip. | [05](05-article-summary.md) | [gif](media/hn-05-article.gif) / [mp4](media/hn-05-article.mp4) / [png](media/hn-05-article.png) | recorded (Reader) | 2026-11-10 |
| 06 | Discussion pages get indent guides, a highlighted poster, near-duplicate comments folded to a stub, and dark or sepia themes. | [06](06-thread-reading.md) | [gif](media/hn-06-thread.gif) / [mp4](media/hn-06-thread.mp4) / [png](media/hn-06-thread.png) | recorded (Reader) | 2026-11-10 |
| 07 | Summarise produces a box of positions citing comments, with jump links and an honest "written by Claude from X of Y comments" line. | [07](07-thread-summary.md) | [gif](media/hn-07-summary.gif) / [mp4](media/hn-07-summary.mp4) / [png](media/hn-07-summary.png) | recorded (Reader) | 2026-11-10 |
| 08 | Label comments folds attacks, snark and low-value comments to a stub with a "show" link, according to the sensitivity level. | [08](08-label-comments.md) | [gif](media/hn-08-labels.gif) / [mp4](media/hn-08-labels.mp4) / [png](media/hn-08-labels.png) | recorded (Reader) | 2026-11-10 |
| 09 | The ☆ saves stories and comments to a local file, grouped by topic and day, with notes, tags, search and Copy as Markdown. | [09](09-bookmarks.md) | [gif](media/hn-09-bookmarks.gif) / [mp4](media/hn-09-bookmarks.mp4) / [png](media/hn-09-bookmarks.png) | recorded (Reader) | 2026-11-10 |
| 10 | Contributors see early, quiet threads and unanswered Ask HN from HN's public search, free of Claude tokens. | [10](10-worth-joining.md) | [joining gif](media/hn-10-joining.gif) / [mp4](media/hn-10-joining.mp4) / [png](media/hn-10-joining.png), Contributor [launch gif](media/hn-10-launch.gif) / [mp4](media/hn-10-launch.mp4) / [png](media/hn-10-launch.png), [persona gif](media/hn-10-persona.gif) / [mp4](media/hn-10-persona.mp4) / [png](media/hn-10-persona.png), [opens gif](media/hn-10-opens.gif) / [mp4](media/hn-10-opens.mp4) / [png](media/hn-10-opens.png) | recorded (Contributor) | 2026-11-10 |
| 11 | The AI cost bar is always visible (session and group, * = estimate) with the notice that AI-written posts are not welcome; the skill never posts, votes, replies or submits. | [11](11-cost-and-guard.md) | [gif](media/hn-11-cost.gif) / [mp4](media/hn-11-cost.mp4) / [png](media/hn-11-cost.png) | recorded (Reader) | 2026-11-10 |

Which persona gets what (from modules.json): Reader = stories, look, bookmarks; Contributor = stories, look, worth joining; Maker = look, bookmarks; Researcher = bookmarks, stories, look. Features that cost Claude tokens: 04 (classify only), 05, 07, 08. The rest is free.

## How these were produced

- The recordings were made by `CI/runToolsRecord` in the ArshuTools repository: features only, scripted at human speed.
- The full behaviour tests are run by the `runToolsLocal` case `hackernews-features` in the same repository; each document names its section under "Automated check".
- The last verification date above and the Result and Date columns are filled in after each run.

The launcher's own scenarios (12-27, on Windows, macOS and Linux) are in [Arshu/ArshuLauncher → Verification](https://github.com/Arshu/ArshuLauncher/blob/main/Verification/README.md).
