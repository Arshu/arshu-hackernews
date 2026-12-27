@echo off
rem Arshu Launcher, Hacker News demo: runs runArshuLauncherHackerNews.cs (downloaded if it is not beside this file). Options pass through.
setlocal
set "cs=%~dp0runArshuLauncherHackerNews.cs"
set "rc=1"
set "major=0"
for /f "delims=." %%v in ('dotnet --version 2^>nul') do set "major=%%v"
if %major% LSS 10 (echo .NET 10 or newer is needed: see https://launcher.arshucs.com/docs/INSTALL-WITH-CLAUDE.html & goto end)
if not exist "%cs%" curl -fsSL https://raw.githubusercontent.com/Arshu/arshu-hackernews/main/runArshuLauncherHackerNews.cs -o "%cs%" || goto end
dotnet run "%cs%" -- %*
set "rc=%errorlevel%"
:end
rem A double-clicked window closes when the script exits: on a failure, keep it open so the message can be read.
if not "%rc%"=="0" pause
exit /b %rc%
