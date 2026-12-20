@echo off
rem VERIFIES the HackerNews skill in the Claude desktop app (Windows). The skill's scenarios are in this repository (CI\Scenarios-hackernews.json, scripts in CI\Verification\hackernews); the engine is ArshuTools' runToolsLocal.
rem The report goes to this repository's Verification\. The launcher-verify page does not run these. The session starts in a terminal (harness claude), beside the shared browser; the recording of the website clip is the separate record script and uses the Claude desktop app.
rem   verifyHackerNews.bat            run every scenario of the skill, in one session, in order
rem   verifyHackerNews.bat A,B        run only these scenario ids (the first scenario starts the session, so include it)
rem Needs ffmpeg, dotnet, ArshuTools (ARSHUTOOLS, default three folders up) and the published launcher in RUNFOLDER (default C:\AIWork). Hands off keyboard and mouse while it runs.
setlocal
set "HERE=%~dp0"
if "%ARSHUTOOLS%"=="" set "ARSHUTOOLS=%HERE%..\..\..\ArshuTools"
if not exist "%ARSHUTOOLS%\CI\runToolsLocal.cs" (echo ArshuTools not found at %ARSHUTOOLS%: set ARSHUTOOLS & exit /b 1)
if "%RUNFOLDER%"=="" set RUNFOLDER=C:\AIWork
where ffmpeg >nul 2>&1 || (echo ffmpeg is not installed & exit /b 1)
if not exist "%RUNFOLDER%\runArshuLauncher.cs" (echo %RUNFOLDER%\runArshuLauncher.cs is missing & exit /b 1)
if not exist "%HERE%Verification" (echo %HERE%Verification is missing & exit /b 1)
set "ARSHU_VERIFICATION_REPO=%HERE:~0,-1%"
set "ARSHU_CATALOG=%HERE%CI\Scenarios-hackernews.json"
set SCN=
if not "%~1"=="" set "SCN=--scenario %*"
rem ATTACH: a session is already open in RUNFOLDER (its DevTools port answers), e.g. the one an assistant started: nothing new is launched (no terminal, no second assistant).
rem The skill is started in that session, and only the scenarios that read the open page run (not the ones that start a session or end it). Without an open session the whole run starts its own.
set "ATTACH="
set "SESSION=%RUNFOLDER%\.arshu\arshu-launcher\session.json"
if exist "%SESSION%" for /f "usebackq delims=" %%C in (`powershell -NoProfile -Command "try{$c=(Get-Content '%SESSION%' -Raw|ConvertFrom-Json).cdp;Invoke-WebRequest ($c+'/json/version') -UseBasicParsing -TimeoutSec 3|Out-Null;$c}catch{}"`) do set "ATTACH=%%C"
if defined ATTACH (
  echo Attaching to the open session at %ATTACH%: no new terminal or assistant is started.
  set "ARSHU_PAGE_ONLY=1"
  pushd "%RUNFOLDER%"
  node "%RUNFOLDER%\skills\arshu-hackernews\hn.mjs" start
  node "%RUNFOLDER%\skills\arshu-hackernews\hn.mjs" open
  popd
  if not defined SCN for /f "usebackq delims=" %%I in (`powershell -NoProfile -Command "((Get-Content '%ARSHU_CATALOG%' -Raw|ConvertFrom-Json).scenarios | Where-Object { -not $_.base.appScript -and (ConvertTo-Json $_.base.steps -Depth 6) -notmatch 'endSession' } | ForEach-Object { $_.id }) -join ','"`) do set "SCN=--scenario %%I"
)
pushd "%ARSHUTOOLS%"
dotnet run CI\runToolsLocal.cs -- --tool launcher --variant published --skills hackernews --group hackernews --harness claude --folder %RUNFOLDER% %SCN%
set RC=%ERRORLEVEL%
popd
echo Done (exit %RC%): the report is in %HERE%Verification
exit /b %RC%
