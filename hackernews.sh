#!/bin/sh
# Arshu Launcher, Hacker News demo: downloads the launcher's source file and the read-only Hacker News skill into ~/AIWork
# and opens a terminal and a shared browser side by side on it. Usage: curl -fsSL <this file> | sh   (or: sh hackernews.sh [claude|codex|pi])
# Needs your assistant installed and signed in, .NET 10+, Chrome or Edge, and Node.js 20+. Nothing else is installed.
set -eu
harness="${1:-claude}"
base=https://raw.githubusercontent.com/Arshu/ArshuLauncher/main
hnbase=https://raw.githubusercontent.com/Arshu/arshu-hackernews/main
case "$(uname -s)" in
  Darwin|Linux) ;;
  *) echo "Use hackernews.ps1 on Windows."; exit 1 ;;
esac
# The launcher is its one source file; it needs .NET 10 or newer (the assistant install text in the launcher's docs installs it).
command -v dotnet >/dev/null 2>&1 && [ "$(dotnet --version | cut -d. -f1)" -ge 10 ] || { echo ".NET 10 or newer is needed: see https://launcher.arshucs.com/docs/INSTALL-WITH-CLAUDE.html (paste its text into your assistant)."; exit 1; }
dir="$HOME/AIWork"
mkdir -p "$dir/skills/arshu-browser" "$dir/skills/arshu-hackernews"
cd "$dir"
curl -fsSL "$base/csharp/Tools/ArshuLauncher/runArshuLauncher.cs" -o runArshuLauncher.cs
# arshu-browser comes from the launcher's repository, arshu-hackernews from this one.
for f in arshu-browser/SKILL.md arshu-browser/browser.mjs; do
  curl -fsSL "$base/skills/$f" -o "skills/$f"
done
for f in arshu-hackernews/SKILL.md arshu-hackernews/hn.mjs arshu-hackernews/hn-inject.js arshu-hackernews/modules.json arshu-hackernews/hn-auto.mjs arshu-hackernews/hn-worker.mjs arshu-hackernews/hn-results.mjs arshu-hackernews/walkthrough.mjs arshu-hackernews/verification.json arshu-hackernews/hn-bookmarks.html arshu-hackernews/hn-summaries.html; do
  curl -fsSL "$hnbase/skills/$f" -o "skills/$f"
done
[ -f runArshuLauncher.json ] || printf '{\n  "DefaultHarness": "claude",\n  "DefaultSkill": "",\n  "DefaultPosition": "left:right",\n  "DefaultRatio": "1:2",\n  "DefaultBrowser": "",\n  "Skills": { "arshu-hackernews": "skills/arshu-hackernews/SKILL.md" }\n}\n' > runArshuLauncher.json
echo "Folder: $dir"
# Run from inside an assistant session (or any program whose input is no console, which `curl | sh` is) the launcher refuses --skill:
# open a terminal of its own. The assistant is recognised as the launcher does: Claude Code and pi mark their children, any harness
# shows in the parent processes.
inside=0
if [ -n "${CLAUDECODE:-}" ] || [ "${PI_CODING_AGENT:-}" = true ] || [ ! -t 0 ]; then inside=1; fi
pid=$$
n=0
while [ "$inside" = 0 ] && [ "${pid:-0}" -gt 1 ] && [ "$n" -lt 32 ]; do
  case "$(ps -o comm= -p "$pid" | sed 's#.*/##')" in claude|codex|pi) inside=1 ;; esac
  pid=$(ps -o ppid= -p "$pid" | tr -d ' ')
  n=$((n + 1))
done
if [ "$inside" = 1 ]; then exec dotnet run runArshuLauncher.cs -- --harness "$harness" --skill arshu-hackernews --newterminal; fi
exec dotnet run runArshuLauncher.cs -- --harness "$harness" --skill arshu-hackernews
