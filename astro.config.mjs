// @ts-check
import { defineConfig } from 'astro/config';

// Astro 的总配置文件。
// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // 网站最终的线上地址。
  // 它会被用于生成绝对链接（例如后面的 RSS、Open Graph）。
  site: 'https://elevenle1.github.io',

  // 内置国际化（i18n）路由：
  // - 英文是默认语言，网址不带前缀：/research
  // - 中文网址带 /zh 前缀：/zh/research
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'zh'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
