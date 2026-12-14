# Research Digest

投行公开播客的**中英对照逐字稿全文**站点。内容由私库 `ai-workspace-hub` 生成后导出到此仓库，
GitHub Actions 自动构建部署。

**不要手改 `src/content/`**——每次导出会整目录重建，手改会被覆盖，而且绕过了私库侧的脱敏。

## 内容怎么来的

```
私库 ai-workspace-hub
  output/research/bulge-bracket/_raw/     每日 cron 抓取的播客逐字稿原文
        │
        │  ① python3 tools/site-export/build_bilingual.py
        │     · 按说话人切段（每段 ≤1400 字符）
        │     · 调 LLM 逐段翻译，结果按原文 sha1 缓存
        │     · 重跑只翻新增/改动的段落，不重复花钱
        ↓
  output/research/bulge-bracket/_bilingual/<slug>/<slug>_中英对照.md
        │
        │  ② python3 tools/site-export/export.py --site <本仓库路径>
        │     · 脱敏校验（假设编号 / 持仓 / 私库路径）
        │     · 任何一篇不通过 → 整体中断，不导出
        ↓
本仓库 src/content/{transcripts,notes}
        │
        │  ③ GitHub Actions: leak-check → astro build → pagefind → deploy
        ↓
GitHub Pages
```

机构**文章**不进站：官网文章页本身就是概述，做不出真正的原文对照；只有播客有逐字稿。

## 两道独立闸门

| 闸门 | 位置 | 作用 |
|---|---|---|
| `tools/site-export/export.py` | 私库 | 导出时脱敏，不通过就不生成文件 |
| `scripts/leak-check.mjs` | 本仓库 / CI | 构建前再扫一遍，命中即中断部署 |

第二道防的是「有人手改了 content」或「导出脚本回退到旧版」。本地可随时自查：

```bash
node scripts/leak-check.mjs
```

## 本地开发

```bash
npm install
npm run dev      # http://localhost:4321/research-digest
npm run build    # astro build + pagefind 索引
npm run preview
```

搜索索引由 Pagefind 在 `build` 之后生成，所以 `dev` 模式下搜索框不可用（会显示提示）。

## 页面功能

- **左英右中**逐段对照，窄屏自动改为上下堆叠
- 顶部切换**中英对照 / 只看中文 / EN only**
- 首页 Pagefind 全文搜索，中英文均可，跨所有集数
- 浏览器「打印 → 存为 PDF」导出单集双栏 PDF（`@media print` 已处理分页与断行）
- 深浅色主题跟随系统，可手动切换

## 部署配置

`astro.config.mjs` 从环境变量读站点地址，对应仓库 **Variables**（Settings → Secrets and variables → Actions → Variables）：

| 变量 | GitHub Pages 项目站 | 自定义域名 / Cloudflare |
|---|---|---|
| `SITE` | `https://<user>.github.io` | `https://research.example.com` |
| `BASE` | `/research-digest` | `/` |

不设则用代码里的默认值。

### 当前部署方式（手动）

创建仓库时的 GitHub token 没有 `workflow` scope，`.github/workflows/` 推不上去，
所以现在走 **gh-pages 分支** 部署，Pages 源 = `gh-pages` 分支：

```bash
./scripts/deploy.sh      # 泄漏检查 → 构建 → 推 gh-pages
```

### 启用自动部署

补上 scope 后即可切回 GitHub Actions 自动部署：

```bash
gh auth refresh -s workflow          # 会开浏览器授权
git rm --cached -r .github 2>/dev/null; true
sed -i '' '/.github\/workflows/d' .gitignore
git add .github/workflows/deploy.yml .gitignore
git commit -m "启用 Actions 自动部署" && git push
```

然后 Settings → Pages → Source 改选 **GitHub Actions**。
`.github/workflows/deploy.yml` 已经写好并保留在本地工作区。

### 让 VPS 在抓完当天内容后自动触发部署

```bash
gh api -X POST repos/<owner>/research-digest/dispatches -f event_type=content-updated
```

## 访问控制

对照全文是投行原文的非官方中译，属**未授权衍生内容**。站点侧已做：

- 每页 `<meta name="robots" content="noindex, nofollow">`
- 不进 `sitemap`（`astro.config.mjs` 里 filter 掉）
- `public/robots.txt` 里 `Disallow: /transcripts/`

站内 Pagefind 搜索**仍然索引**全文——那是站点自带的静态索引，不等于被搜索引擎收录，
不影响上面的隔离。

**但 GitHub Pages 是纯静态托管，没有登录能力**——以上只能阻止搜索引擎收录，
不能阻止拿到 URL 的人访问。要真正的登录保护，把站点部署到 **Cloudflare Pages**
并开启 **Cloudflare Access**（免费额度含 50 用户，支持邮箱 OTP / Google 登录）。
站点代码一行不用改，只换部署目标和 `SITE`/`BASE` 两个变量。

## 版权

译本为非官方中文对照，仅供个人学习交流；未经原机构授权，不得转载、再分发或用于商业用途。
原文版权归原机构所有，每集均附原文链接。权利人如认为不妥，请提 issue，会立即下架。
