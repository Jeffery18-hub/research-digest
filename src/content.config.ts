import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// 内容全部由私库的 tools/site-export/ 生成。
// 不要手改 src/content/ 下的文件——每次导出会整目录重建，手改会被覆盖，
// 而且绕过了私库侧的脱敏。

// 投行播客逐字稿的中英对照全文（站点主内容）
const transcripts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/transcripts' }),
  schema: z.object({
    title: z.string(),
    bank: z.string(),
    date: z.coerce.date(),
    source_url: z.string().url(),
  }),
});

// 播客 / 长文笔记
const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    title_en: z.string().optional(),
    date: z.coerce.date().optional(),
    source_url: z.string().url().optional(),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { transcripts, notes };
