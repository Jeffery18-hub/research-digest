#!/usr/bin/env bash
# Build and publish to the gh-pages branch.
#
# Deployment normally runs from .github/workflows/deploy.yml; this script is the
# manual fallback for while the GitHub token still lacks the `workflow` scope and
# the workflow file cannot be pushed. See README > "启用自动部署".
set -euo pipefail

cd "$(dirname "$0")/.."
REMOTE=$(git remote get-url origin)
SITE="${SITE:-https://jeffery18-hub.github.io}"
BASE="${BASE:-/research-digest}"

echo "[1/3] leak check"
node scripts/leak-check.mjs

echo "[2/3] build  SITE=${SITE}  BASE=${BASE}"
SITE="${SITE}" BASE="${BASE}" npm run build

echo "[3/3] publish to gh-pages"
cd dist
touch .nojekyll                      # serve _astro/ and other underscore dirs as-is
rm -rf .git
git init -q
git checkout -qb gh-pages
git add -A
git -c user.name="deploy" -c user.email="deploy@local" \
    commit -qm "Deploy $(date '+%Y-%m-%d %H:%M')"
git remote add origin "${REMOTE}"
git push -qf origin gh-pages

echo "done: ${SITE}${BASE}/"
