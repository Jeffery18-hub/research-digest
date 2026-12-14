#!/usr/bin/env node
/**
 * 公开仓库侧的兜底泄漏检查。
 *
 * 私库的 tools/site-export/export.py 已经做过一轮脱敏，这里是第二道独立闸门：
 * 防的是有人手改了 src/content/、或导出脚本回退到了旧版本。
 * 命中即以非零退出码中断部署——宁可站点不更新，也不让持仓数据上公网。
 */
import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const CONTENT = join(ROOT, 'src/content');

// H 编号有两种含义，按语境区分（与 export.py 的 has_hypothesis_ref 保持同一判据）：
//   半年缩写  H1/H2 = 上半年/下半年，无害      例：H1 2026、H1 EPS、H1 growth、in H2
//   假设编号  H1–H7 = 私库投资假设 ID，须剥离   例：H6 实盘、H1 证伪条件
// H3–H7 和带子条后缀的（H6-c）不可能是半年；H1/H2 只在同行出现中文假设语境词时才算。
const HYPO_ANY = /\bH[1-7](?:-[a-z])?\b/;
const HYPO_SURE = /\bH[3-7]\b|\bH[1-7]-[a-z]\b/;
const HYPO_CONTEXT = /实盘|证伪|假设|锚点|确定性|证据时间线|本库记录|混用|持仓|组合占比/;

const hasHypothesisRef = (line) =>
  HYPO_ANY.test(line) && (HYPO_SURE.test(line) || HYPO_CONTEXT.test(line));

const RULES = [
  { name: '持仓/假设相关性整节', re: /##\s*与持仓\s*\/?\s*假设的相关性/ },
  { name: '假设编号 H1–H7', test: hasHypothesisRef },
  { name: '私库内部路径/文件名', re: /_raw\/|hypothesis\/|portfolio\/|active-context|daily-watchlist|本 ?skill\b/ },
  { name: '确定性自评', re: /确定性\s*\d{1,3}\s*%/ },
  { name: '持仓成本/止损价', re: /(?:成本|均价|止损)\s*[:：]?\s*\d+\.\d{2}\b/ },
  { name: '组合占比', re: /(?:单票|单假设|现金|组合)\s*(?:占比)?\s*[≈约]?\s*\d{1,3}(?:\.\d+)?%/ },
];

async function* walk(dir) {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return; // 目录不存在（如还没导出 notes）就跳过
  }
  for (const e of entries) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (e.name.endsWith('.md')) yield p;
  }
}

const hits = [];
let files = 0;

for await (const file of walk(CONTENT)) {
  files++;
  const text = await readFile(file, 'utf8');
  const lines = text.split('\n');
  for (const rule of RULES) {
    for (let i = 0; i < lines.length; i++) {
      const hit = rule.test ? rule.test(lines[i]) : rule.re.test(lines[i]);
      if (hit) {
        hits.push({
          file: relative(ROOT, file),
          line: i + 1,
          rule: rule.name,
          text: lines[i].trim().slice(0, 100),
        });
      }
    }
  }
}

if (hits.length > 0) {
  console.error(`\n❌ 泄漏检查未通过：${hits.length} 处命中，部署已中断\n`);
  for (const h of hits) {
    console.error(`  [${h.rule}] ${h.file}:${h.line}`);
    console.error(`     ${h.text}\n`);
  }
  console.error('修法：在私库重跑 tools/site-export/export.py，不要手改 src/content/。\n');
  process.exit(1);
}

console.log(`✅ 泄漏检查通过：扫描 ${files} 篇，${RULES.length} 条规则全部 0 命中`);
