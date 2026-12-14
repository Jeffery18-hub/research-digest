// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 站点地址与 base 由环境变量控制，便于在三种部署形态间切换：
//   GitHub Pages 项目站  SITE=https://<user>.github.io  BASE=/research-digest
//   自定义域名 / Cloudflare  SITE=https://research.example.com  BASE=/
const SITE = process.env.SITE ?? 'https://jeffery18-hub.github.io';
const BASE = process.env.BASE ?? '/research-digest';

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      // 全文对照区不进 sitemap：未授权原文不应被搜索引擎收录
      filter: (page) => !page.includes('/transcripts/'),
    }),
  ],
  markdown: {
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
});
