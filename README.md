# arshu-hackernews

<!-- disclaimer:start v=2 ai -->
> [!WARNING]
> **Fully vibe engineered and verified.** Written entirely with an AI coding assistant (Claude) and checked by [behaviour](https://launcher.arshucs.com/Verification/behaviour-report.html) and [structure](https://launcher.arshucs.com/Verification/structure-report.html) verification. No warranty ([0BSD](https://launcher.arshucs.com/license.html)): use at your own risk.
>
> **Verification index:** [Verification/README.md](Verification/README.md) lists 34 scenarios, all passed on 2026-12-27.
>
> **Working today, not perfect.** Verified means it passed our checks on the dates shown; a check may be missing or wrong. [Verification report](https://launcher.arshucs.com/Verification/verification-report.html).
<!-- disclaimer:end -->

Read Hacker News with your AI assistant beside you: it adds helpful things to the page and answers when you ask. Website: <https://hackernews.arshucs.com>.

The **Active Browsing** example for [Arshu Launcher](https://github.com/Arshu/ArshuLauncher).


Topic groups, badges for fast risers and well-known submitters, tidier threads and summaries on request, with the session cost on screen. It never posts, replies or votes.


## Try it

Needs your assistant signed in, .NET 10+, Chrome or Edge and Node.js 20+ (the [install text](https://launcher.arshucs.com/docs/INSTALL-WITH-CLAUDE.html) pasted into your assistant installs them). These commands download the launcher into `~/AIWork` and start this skill (answer yes when it asks).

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

The skill is [`skills/arshu-hackernews/SKILL.md`](skills/arshu-hackernews/SKILL.md). Options and bookmarks stay in `~/.arshu-hackernews/`. Only sorting, summaries and comment labels cost tokens. See the [verification notes](Verification/README.md).

## See it run

Topic chips on the stories; a topic clicked in the dock picks them out.

![A recording of the Hacker News page with the skill: topic chips on the stories and a topic clicked in the dock](assets/hackernews-groups.gif)

## The other examples

- **Active Learning**: [Local AI Learning](https://localai.arshucs.com), a hands-on lesson your assistant teaches and
  checks on your own PC.
- **Active Learning**: [Edge AI Learning](https://edgeai.arshucs.com), serving a model on a rented GPU server.
- **Active Testing**: [arshu-launcher-verify](https://launcherverify.arshucs.com), on request.

<!-- contributing:start v=1 ai -->
## Contributing

Free and open source under the [0BSD License](LICENSE).

**Code contributions are not accepted.** To suggest a change, fork the repository and open an issue with a link to your fork; report problems and ideas there too. A fork may be used as a reference (you are credited in the release notes) but is not merged. Unreviewed LLM-written contributions are not welcome. Issues are handled when time is available.
<!-- contributing:end -->

## License

[0BSD](LICENSE) © 2026 Sridharan Srinivasan. You can fork, rename and rebrand it without acknowledging Arshu.
