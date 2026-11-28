#!/bin/sh
# Builds docs/, the copy of the demo that GitHub Pages serves.
# index.html is authored for the claude.ai artifact page, which supplies the doctype and viewport itself,
# so the hosted copy adds them. Re-run this after editing any of the source files.
set -eu
cd "$(dirname "$0")"
mkdir -p docs
{
  printf '%s\n' '<!doctype html>' '<html lang="en-AU">' '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">'
  grep -v 'name="claude:' index.html
} > docs/index.html
cp nearwatch.html nearwatch-sounds.js docs/
touch docs/.nojekyll
echo "Built docs/"
