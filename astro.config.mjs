// @ts-check
import { defineConfig } from 'astro/config';

// Astro 的总配置文件。
// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // 网站最终的线上地址。
  // 它会被用于生成绝对链接（例如后面的 RSS、Open Graph）。
  site: 'https://elevenle1.github.io',

  // 预加载：鼠标移到站内链接上时就提前下载那一页，点下去几乎立刻打开。
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },

  // 只影响本地预览：开发服务器不会自动打开 public/ 子文件夹里的 index.html，
  // 这里让 /talks/<名字>/ 在本地也能打开。线上的 GitHub Pages 本来就支持。
  vite: {
    plugins: [
      {
        name: 'talks-index',
        configureServer(server) {
          server.middlewares.use((req, _res, next) => {
            req.url = req.url?.replace(/^(\/talks\/[\w-]+\/)(?=\?|$)/, '$1index.html');
            next();
          });
        },
      },
    ],
  },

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
