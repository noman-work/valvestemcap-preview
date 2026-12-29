#!/bin/sh
# Builds the pages and publishes them on the gh-pages branch (GitHub Pages).
set -e
cd "$(dirname "$0")/.."
node build.mjs
touch site/.nojekyll
TMP=$(mktemp -d)
URL=$(git remote get-url origin); NAME=$(git config user.name); MAIL=$(git config user.email); REV=$(git rev-parse --short HEAD)
cp -R site/. "$TMP"
cd "$TMP"
git init -q -b gh-pages
git config user.name "$NAME"; git config user.email "$MAIL"
git add -A
git commit -q -m "Publish preview from $REV

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>"
git push -q -f "$URL" gh-pages
rm -rf "$TMP"
