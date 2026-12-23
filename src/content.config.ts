import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// 内容全部由私库的 tools/site-export/ 生成。
// 不要手改 src/content/ 下的文件——每次导出会整目录重建，手改会被覆盖，
// 而且绕过了私库侧的脱敏。

// 四家投行公开内容（文章 + 播客逐字稿）的中英对照全文
const insights = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/insights' }),
  schema: z.object({
    title: z.string(),                        // 中文标题
    title_en: z.string(),                     // 英文原标题
    bank: z.string(),
    kind: z.enum(['article', 'podcast']),
    date: z.coerce.date(),
    source_url: z.string().url(),
  }),
});

// 播客笔记：中文提炼稿。英文播客译成中文，中文播客直接用——
// 两种都不做段落级中英对照（播客太长，要的是要点提炼）。
const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    title_original: z.string().optional(),   // 原标题（英文播客）
    show: z.string(),                        // 节目名
    date: z.coerce.date(),
    lang: z.enum(['en', 'zh']),              // 播客原始语言
    guests: z.array(z.string()).default([]),
    duration: z.string().optional(),
    source_url: z.string().url(),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { insights, notes };
