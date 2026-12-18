# joint-hackernews

<!-- disclaimer:start v=2 ai -->
> [!WARNING]
> **Fully vibe engineered and verified.** This software was written entirely with an AI coding assistant, Claude, and verified in two ways. [Behaviour Verification](https://launcher.arshucs.com/Verification/behaviour-report.html) is the screen recordings made with the [C# Launcher](https://launcher.arshucs.com), listed in the Verification Index, and the tests that apply. [Structure Verification](https://launcher.arshucs.com/Verification/structure-report.html) is the shape, proof and function shape checks against a backing Lean4 implementation. It comes with no warranty (see the [MIT License](https://launcher.arshucs.com/license.html)): use it at your own risk.
>
> **Verification index:** [Verification/README.md](Verification/README.md) lists what was verified and its screen recordings.
>
> **Working today, not perfect.** Verified here means it passed the checks we wrote, on the dates shown. A requirement or a check may be missing or wrong, so the honest claim is that it works as far as we know today; it will improve as issues are found. Read the [verification report](https://launcher.arshucs.com/Verification/verification-report.html).
>
> **Contributing:** code contributions are not accepted; see [Contributing](#contributing).
<!-- disclaimer:end -->

Read Hacker News with your AI assistant beside you. You click around as usual; the assistant adds a few helpful things
to the page and answers when you ask. Website: <https://hackernews.arshucs.com>.

This is the **Active Browsing** example for [Arshu Launcher](https://github.com/Arshu/ArshuLauncher), which opens your
assistant's terminal (Claude Code, Codex or pi) next to a browser you share.

![Group the front page by topic: the assistant in the terminal on the left, the shared browser with the topic badges on the right](assets/hn-5-grouping.gif)

You get topic groups, badges for fast-rising stories and well-known submitters, tidier threads, and summaries when
you want them. The cost of the session is always on screen. It only reads: it never posts, replies or votes for you.

| | |
|---|---|
| 1. One command opens two windows | ![launch](assets/hn-1-launch.gif) |
| 2. Answer a few questions, Hacker News opens with the options on | ![questions, then the page opens](assets/hn-2-questions-opens.gif) |
| 3. The page follows your request | ![grouped page](assets/hn-6-grouped-page.gif) |

## Try it

Needs your assistant installed and signed in, Chrome or Edge, and Node.js 20+. One command downloads the launcher
(from the [Arshu Launcher release](https://github.com/Arshu/ArshuLauncher/releases/latest)) and this skill into
`~/AIWork`, and opens the two windows.

Windows (PowerShell):

```
irm https://raw.githubusercontent.com/Arshu/joint-hackernews/main/hackernews.ps1 | iex
```

Mac and Linux:

```
curl -fsSL https://raw.githubusercontent.com/Arshu/joint-hackernews/main/hackernews.sh | sh
```

(Read [hackernews.sh](hackernews.sh) or [hackernews.ps1](hackernews.ps1) first if you like. Pass `codex` or `pi` to
`sh` for another assistant; on Windows set `$env:HN_HARNESS` first.)

Already have the launcher? Pick **joint-hackernews** on its first page (it is in the launcher's skills catalog), or
start it directly: `./runJointLauncher --harness claude --skill joint-hackernews`.

## What it does

The skill itself is [`skills/joint-hackernews/SKILL.md`](skills/joint-hackernews/SKILL.md). Your options and bookmarks stay
on your computer, in `~/.joint-hackernews/`. The things that need the AI (sorting stories, article and thread summaries,
comment labels) cost tokens; everything else is free. How each feature was checked is in the
[verification notes](Verification/README.md).

## See it run

I recorded these on 16 December 2026 with the skill running and the AI cost bar on. Each clip shows one feature. What you see on Hacker News will differ: it is whatever was on the front page that night.

<sub>The yellow rings and the drawn tooltip box in a few clips were added for the recording, to show where to look. They are not part of the skill.</sub>

<details><summary><strong>The front page</strong> (5 clips)</summary>

#### Open Hacker News

After three quick questions, Hacker News opens with the HN tab on the right and the AI cost bar at the bottom.

![Open Hacker News](media/tutorial/00-open-hacker-news.gif)

#### The dock

The dock shows only what a Reader needs, and it can sit on any side of the page.

![The dock](media/tutorial/01-dock.gif)

#### Front-page signals

Badges for well-known submitters and for stories climbing fast. A story you have opened is dimmed.

![Front-page signals](media/tutorial/02-front-page-signals.gif)

#### Topic groups

Stories get topic badges for free from keywords. Click a group to see only those, or ask Claude to sort the rest.

![Topic groups](media/tutorial/03-topic-groups.gif)

#### Article summary

Click the book on a story and Claude reads the article. The row then shows the reading time and a short summary.

![Article summary](media/tutorial/04-article-summary.gif)

</details>

<details><summary><strong>Reading a discussion</strong> (3 clips)</summary>

#### Reading a thread

Indent guides, the original poster highlighted, and a dark or sepia theme if you prefer.

![Reading a thread](media/tutorial/05-reading-a-thread.gif)

#### Thread summary

Claude sums up the main positions, and every point links to the comments it came from.

![Thread summary](media/tutorial/06-thread-summary.gif)

#### Label comments

Snarky, low-value and repeated comments fold down to one line. You can still open any of them.

![Label comments](media/tutorial/07-label-comments.gif)

</details>

<details><summary><strong>Keeping track</strong> (3 clips)</summary>

#### Bookmarks

Star a story or a comment, add a note and tags, then find it again on your own bookmarks page.

![Bookmarks](media/tutorial/08-bookmarks.gif)

#### Cost and the guard

At the bottom of every page: a reminder not to post AI-written text, and what the session has cost so far.

![Cost and the guard](media/tutorial/09-cost-and-guard.gif)

#### Worth joining

For people who like to take part: new, quiet threads in your topics, and Ask HN posts nobody has answered yet.

![Worth joining](media/tutorial/10-worth-joining.gif)

</details>

## The other examples

- **Active Learning**: [Local AI Learning](https://localai.arshucs.com), a hands-on lesson your assistant teaches and
  checks on your own PC.
- **Active Testing**: coming soon.

<!-- contributing:start v=1 ai -->
## Contributing

This is a free and open source project under the [MIT License](LICENSE). You are free to use, share and change it, even in a paid service.

**Code contributions are not accepted.** Only the maintainer changes this repository.

If you want to change something:

1. **Fork** the repository and make the change in your fork.
2. Open an issue in this repository with a link to your fork, so others can find it. You can also use an issue to suggest a feature or report a problem.

Your fork may be used as a reference when the maintainer works on the issue (you will be credited in the release notes), but it will not be merged as it is. Contributions written by an LLM without your own review are not welcome.

Issues for bug fixes and fine-tuning are handled when time is available, so please be patient.
<!-- contributing:end -->

## License

[MIT](LICENSE) © 2026 Sridharan Srinivasan
