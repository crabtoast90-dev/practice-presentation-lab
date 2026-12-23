#!/bin/sh
# Brings in main, checks the zoo page, then merges this branch into main, which puts it live.   sh tools/zoo-deploy.sh
set -e
B=$(git branch --show-current); git fetch -q origin main; git merge -q --no-edit origin/main
npm run check -- --only=zoo > /dev/null 2>&1 || { cat check-output/$(ls -t check-output | head -1)/summary.txt; exit 1; }
git fetch -q origin main; git merge-base --is-ancestor origin/main HEAD || { echo "main moved again: run this once more"; exit 1; }
git push -q -u origin "$B" 2>/dev/null; git push -q origin HEAD:main && echo "live soon: $(git log --oneline -1)"
