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

// 其他渠道的播客笔记 / 长文摘要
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

export const collections = { insights, notes };
