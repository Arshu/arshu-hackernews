#:property PublishAot=false
// Arshu Launcher, Hacker News demo: downloads the launcher's source file and the read-only Hacker News skill into ~/AIWork
// and opens a terminal and a shared browser side by side on it.
//   dotnet run runArshuLauncherHackerNews.cs -- [claude|codex|pi] [--setup-only]
// (or runArshuLauncherHackerNews .bat / .sh / .command). HN_HARNESS names the assistant too, HN_DIR another folder than ~/AIWork.
// Needs your assistant installed and signed in, .NET 10+, Chrome or Edge, and Node.js 20+. Nothing else is installed.
using System.Diagnostics;

const string Launcher = "https://raw.githubusercontent.com/Arshu/ArshuLauncher/main";
const string HackerNews = "https://raw.githubusercontent.com/Arshu/arshu-hackernews/main";
// arshu-browser comes from the launcher's repository, arshu-hackernews from this one. A new file of the skill is added here.
string[] browserFiles = { "SKILL.md", "browser.mjs" };
string[] skillFiles = { "SKILL.md", "hn.mjs", "hn-inject.js", "modules.json", "hn-auto.mjs", "hn-worker.mjs", "hn-results.mjs",
    "walkthrough.mjs", "verification.json", "hn-bookmarks.html", "hn-summaries.html" };

bool setupOnly = args.Contains("--setup-only");
string harness = args.FirstOrDefault(a => !a.StartsWith("--")) ?? Environment.GetEnvironmentVariable("HN_HARNESS") ?? "claude";
string dir = Environment.GetEnvironmentVariable("HN_DIR") ?? Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.UserProfile), "AIWork");
Directory.CreateDirectory(dir);

using (var web = new HttpClient())
{
    async Task Get(string url, params string[] to)
    {
        string file = Path.Combine(to.Prepend(dir).ToArray());
        Directory.CreateDirectory(Path.GetDirectoryName(file)!);
        File.WriteAllBytes(file, await web.GetByteArrayAsync(url));
    }
    try
    {
        // the launcher is its one source file
        await Get($"{Launcher}/csharp/Tools/ArshuLauncher/runArshuLauncher.cs", "runArshuLauncher.cs");
        foreach (string f in browserFiles) await Get($"{Launcher}/skills/arshu-browser/{f}", "skills", "arshu-browser", f);
        foreach (string f in skillFiles) await Get($"{HackerNews}/skills/arshu-hackernews/{f}", "skills", "arshu-hackernews", f);
    }
    catch (HttpRequestException e) { Console.Error.WriteLine("the download failed: " + e.Message); return 1; }
}
string config = Path.Combine(dir, "runArshuLauncher.json");
if (!File.Exists(config))
    File.WriteAllText(config, """
        {
          "DefaultHarness": "claude",
          "DefaultSkill": "",
          "DefaultPosition": "left:right",
          "DefaultRatio": "1:2",
          "DefaultBrowser": "",
          "Skills": { "arshu-hackernews": "skills/arshu-hackernews/SKILL.md" }
        }

        """);
Console.WriteLine("Folder: " + dir);
if (setupOnly) return 0;

var run = new ProcessStartInfo("dotnet") { WorkingDirectory = dir };
foreach (string a in new[] { "run", "runArshuLauncher.cs", "--", "--harness", harness, "--skill", "arshu-hackernews" }) run.ArgumentList.Add(a);
// Run from inside an assistant session (or any program whose input is no console) the launcher refuses --skill: open a terminal of its own.
if (InsideAssistant()) run.ArgumentList.Add("--newterminal");
using var launched = Process.Start(run)!;
launched.WaitForExit();
return launched.ExitCode;

// The assistant is recognised as the launcher does: Claude Code and pi mark their children, any harness shows in the parent processes.
static bool InsideAssistant()
{
    if (!string.IsNullOrEmpty(Environment.GetEnvironmentVariable("CLAUDECODE")) || Environment.GetEnvironmentVariable("PI_CODING_AGENT") == "true" || Console.IsInputRedirected) return true;
    bool windows = OperatingSystem.IsWindows();
    string walk = windows
        ? $"$p={Environment.ProcessId}; for($i=0; $p -and $i -lt 32; $i++) {{ $x=Get-CimInstance Win32_Process -Filter \"ProcessId=$p\"; if(-not $x){{break}}; $x.Name; $p=$x.ParentProcessId }}"
        : $"p={Environment.ProcessId}; n=0; while [ \"${{p:-0}}\" -gt 1 ] && [ $n -lt 32 ]; do ps -o comm= -p \"$p\"; p=$(ps -o ppid= -p \"$p\" | tr -d ' '); n=$((n+1)); done";
    var info = new ProcessStartInfo(windows ? "powershell" : "sh") { RedirectStandardOutput = true };
    foreach (string a in windows ? new[] { "-NoProfile", "-Command", walk } : new[] { "-c", walk }) info.ArgumentList.Add(a);
    using var p = Process.Start(info)!;
    var names = p.StandardOutput.ReadToEnd().Split('\n', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries);
    p.WaitForExit();
    return names.Any(n => Path.GetFileNameWithoutExtension(n) is "claude" or "codex" or "pi");
}
