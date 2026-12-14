#!/usr/bin/env bash
# 构建并发布到 gh-pages 分支。
#
# 正常情况下部署由 .github/workflows/deploy.yml 自动完成；这个脚本是在
# GitHub token 还没有 workflow scope、workflow 文件推不上去时的手动通道。
# 等 scope 补齐后（见 README「启用自动部署」），这个脚本就不再需要了。
set -euo pipefail

cd "$(dirname "$0")/.."
REMOTE=$(git remote get-url origin)
SITE="${SITE:-https://jeffery18-hub.github.io}"
BASE="${BASE:-/research-digest}"

echo "→ 泄漏检查"
node scripts/leak-check.mjs

echo "→ 构建（SITE=$SITE BASE=$BASE）"
SITE="$SITE" BASE="$BASE" npm run build

echo "→ 发布到 gh-pages"
cd dist
touch .nojekyll                      # 让 GitHub 原样提供 _astro/ 等下划线目录
git init -q
git checkout -qb gh-pages
git add -A
git -c user.name="$(git -C .. config user.name || echo deploy)" \
    -c user.email="$(git -C .. config user.email || echo deploy@local)" \
    commit -qm "Deploy $(date +%Y-%m-%d\ %H:%M)"
git remote add origin "$REMOTE"
git push -qf origin gh-pages

echo "✅ 已发布：${SITE}${BASE}/"
