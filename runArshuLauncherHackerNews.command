#!/bin/sh
# Double-click in Finder: runs runArshuLauncherHackerNews.sh beside this file.
cd "$(dirname "$0")" || exit 1
exec sh ./runArshuLauncherHackerNews.sh "$@"
