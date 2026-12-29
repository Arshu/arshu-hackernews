# arshu-hackernews

<!-- disclaimer:start v=2 ai -->
> [!WARNING]
> **Fully vibe engineered and verified.** This software was written entirely with an AI coding assistant, Claude, and verified in two ways. [Behaviour Verification](https://launcher.arshucs.com/Verification/behaviour-report.html) is the screen recordings made with the [C# Launcher](https://launcher.arshucs.com), listed in the Verification Index, and the tests that apply. [Structure Verification](https://launcher.arshucs.com/Verification/structure-report.html) is the shape, proof and function shape checks against a backing Lean4 implementation. It comes with no warranty (see the [0BSD License](https://launcher.arshucs.com/license.html)): use it at your own risk.
>
> **Verification index:** [Verification/README.md](Verification/README.md) lists 34 scenarios, all passed on 2026-12-27.
>
> **Working today, not perfect.** Verified here means it passed the checks we wrote, on the dates shown. A requirement or a check may be missing or wrong, so the honest claim is that it works as far as we know today; it will improve as issues are found. Read the [verification report](https://launcher.arshucs.com/Verification/verification-report.html).
>
> **Contributing:** code contributions are not accepted; see [Contributing](#contributing).
<!-- disclaimer:end -->

Read Hacker News with your AI assistant beside you. You click around as usual; the assistant adds a few helpful things
to the page and answers when you ask. Website: <https://hackernews.arshucs.com>.

This is the **Active Browsing** example for [Arshu Launcher](https://github.com/Arshu/ArshuLauncher), which opens your
assistant's terminal (Claude Code, Codex or pi) next to a browser you share.


You get topic groups, badges for fast-rising stories and well-known submitters, tidier threads, and summaries when
you want them. The cost of the session is always on screen. It only reads: it never posts, replies or votes for you.


## Try it

Needs your assistant installed and signed in, .NET 10+, Chrome or Edge, and Node.js 20+ (don't have them? paste the
[install text](https://launcher.arshucs.com/docs/INSTALL-WITH-CLAUDE.html) into your assistant and it installs them). These commands download the launcher's source file into
`~/AIWork` and start it on this skill, which the launcher downloads from this repository (answer yes when it asks).

Windows (PowerShell):

```
mkdir $HOME\AIWork -Force; cd $HOME\AIWork
iwr https://raw.githubusercontent.com/Arshu/ArshuLauncher/main/csharp/Tools/ArshuLauncher/runArshuLauncher.cs -OutFile runArshuLauncher.cs
dotnet run runArshuLauncher.cs -- --harness claude --skill arshu-hackernews --newterminal
```

Mac and Linux:

```
mkdir -p ~/AIWork && cd ~/AIWork
curl -fsSLO https://raw.githubusercontent.com/Arshu/ArshuLauncher/main/csharp/Tools/ArshuLauncher/runArshuLauncher.cs
dotnet run runArshuLauncher.cs -- --harness claude --skill arshu-hackernews --newterminal
```

(Pass `--harness codex` or `--harness pi` for another assistant.)

Already have the launcher? Pick **arshu-hackernews** on its first page (it is in the launcher's skills catalog), or
start it directly: `./runArshuLauncher --harness claude --skill arshu-hackernews --newterminal`.

## What it does

The skill itself is [`skills/arshu-hackernews/SKILL.md`](skills/arshu-hackernews/SKILL.md). Your options and bookmarks stay
on your computer, in `~/.arshu-hackernews/`. The things that need the AI (sorting stories, article and thread summaries,
comment labels) cost tokens; everything else is free. How each feature was checked is in the
[verification notes](Verification/README.md).

## See it run

The Hacker News page in the shared browser with the skill: stories carry topic chips and coloured rows, and clicking a topic in the dock picks its stories out.

![A recording of the Hacker News page with the skill: topic chips on the stories and a topic clicked in the dock](assets/hackernews-groups.gif)

## The other examples

- **Active Learning**: [Local AI Learning](https://localai.arshucs.com), a hands-on lesson your assistant teaches and
  checks on your own PC.
- **Active Learning**: [Edge AI Learning](https://edgeai.arshucs.com), serving a model on a rented GPU server.
- **Active Testing**: [arshu-launcher-verify](https://launcherverify.arshucs.com), on request.

<!-- contributing:start v=1 ai -->
## Contributing

This is a free and open source project under the [0BSD License](LICENSE). You are free to use, share and change it, even in a paid service.

**Code contributions are not accepted.** Only the maintainer changes this repository.

If you want to change something:

1. **Fork** the repository and make the change in your fork.
2. Open an issue in this repository with a link to your fork, so others can find it. You can also use an issue to suggest a feature or report a problem.

Your fork may be used as a reference when the maintainer works on the issue (you will be credited in the release notes), but it will not be merged as it is. Contributions written by an LLM without your own review are not welcome.

Issues for bug fixes and fine-tuning are handled when time is available, so please be patient.
<!-- contributing:end -->

## License

[0BSD](LICENSE) © 2026 Sridharan Srinivasan. You can fork, rename and rebrand it without acknowledging Arshu.
