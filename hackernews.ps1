# Arshu Launcher, Hacker News demo: downloads the launcher's source file and the read-only Hacker News skill into ~\AIWork
# and opens a terminal and a shared browser side by side on it. Usage: irm <this file> | iex
# Needs your assistant installed and signed in, .NET 10+, Chrome or Edge, and Node.js 20+. Nothing else is installed.
$ErrorActionPreference = 'Stop'
$harness = if ($env:HN_HARNESS) { $env:HN_HARNESS } else { 'claude' }
$base = 'https://raw.githubusercontent.com/Arshu/ArshuLauncher/main'
$hnbase = 'https://raw.githubusercontent.com/Arshu/arshu-hackernews/main'
$dir = Join-Path $HOME 'AIWork'
New-Item -ItemType Directory -Force "$dir\skills\arshu-browser", "$dir\skills\arshu-hackernews" | Out-Null
Set-Location $dir
# The launcher is its one source file; it needs .NET 10 or newer (the assistant install text in the launcher's docs installs it).
if (-not (Get-Command dotnet -ErrorAction SilentlyContinue) -or [int](& dotnet --version).Split('.')[0] -lt 10) { throw '.NET 10 or newer is needed: see https://launcher.arshucs.com/docs/INSTALL-WITH-CLAUDE.html (paste its text into your assistant) or run: winget install --id Microsoft.DotNet.SDK.10 -e' }
Invoke-WebRequest "$base/csharp/Tools/ArshuLauncher/runArshuLauncher.cs" -OutFile runArshuLauncher.cs
# arshu-browser comes from the launcher's repository, arshu-hackernews from this one.
foreach ($f in 'arshu-browser/SKILL.md', 'arshu-browser/browser.mjs', 'arshu-hackernews/SKILL.md', 'arshu-hackernews/hn.mjs', 'arshu-hackernews/hn-inject.js', 'arshu-hackernews/modules.json', 'arshu-hackernews/hn-auto.mjs', 'arshu-hackernews/hn-worker.mjs', 'arshu-hackernews/hn-results.mjs', 'arshu-hackernews/walkthrough.mjs', 'arshu-hackernews/verification.json', 'arshu-hackernews/hn-bookmarks.html', 'arshu-hackernews/hn-summaries.html') {
  $from = if ($f.StartsWith('arshu-browser/')) { $base } else { $hnbase }
  Invoke-WebRequest "$from/skills/$f" -OutFile "skills\$($f.Replace('/', '\'))"
}
if (-not (Test-Path runArshuLauncher.json)) { Set-Content runArshuLauncher.json "{`n  `"DefaultHarness`": `"claude`",`n  `"DefaultSkill`": `"`",`n  `"DefaultPosition`": `"left:right`",`n  `"DefaultRatio`": `"1:2`",`n  `"DefaultBrowser`": `"`",`n  `"Skills`": { `"arshu-hackernews`": `"skills/arshu-hackernews/SKILL.md`" }`n}" }
"Folder: $dir"
# Run from inside an assistant session (or any program whose input is no console) the launcher refuses --skill: open a terminal of its own.
# The assistant is recognised as the launcher does: Claude Code and pi mark their children, any harness shows in the parent processes.
$inside = $env:CLAUDECODE -or $env:PI_CODING_AGENT -eq 'true' -or [Console]::IsInputRedirected
for ($p = $PID; -not $inside -and $p; ) {
  $proc = Get-CimInstance Win32_Process -Filter "ProcessId=$p"
  if (-not $proc) { break }
  if ($proc.Name -match '^(claude|codex|pi)(\.exe)?$') { $inside = $true }
  $p = $proc.ParentProcessId
}
$extra = if ($inside) { @('--newterminal') } else { @() }
dotnet run runArshuLauncher.cs -- --harness $harness --skill arshu-hackernews @extra
