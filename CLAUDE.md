# 个人网页项目说明（给 Claude Code 的项目背景）

> 这份文件放在网页仓库的根目录，Claude Code 每次启动会自动读取。
> 本项目由两个 Claude 协同完成：**本地 Claude Code**（你）负责网页代码；**云端 Claude**（claude.ai 网页端）负责定时任务，按下文的"内容约定"往仓库里自动写入资讯内容。

---

## 1. 关于用户

- 在国外读研的研究生（相当于国内研三），方向是**飞秒激光 3D 打印微光学**：光纤端面/FA 端面潜望式微透镜、自由曲面、CGH 与光纤端面全息器件。
- 常用工具：Zemax、Lumerical FDTD、Matlab、Python。**前端和网页开发基本是新手。**
- 长期目标：成为"光、机、电、算"都懂的**全栈系统工程师**。远期愿望是让 AI 像"贾维斯"一样驱动实际硬件。
- 当前动手项目：从零自制**相机 + 镜头**（树莓派 + HQ Camera，在 Zemax 里设计镜头，3D 打印外壳和镜筒，做复古风格滤镜，主拍人像）。

## 2. 网页的目的

1. **求职和职业发展**：展示科研经历、项目经历和动手能力。
2. **自我总结、公开学习**：持续记录学习和制作过程。
3. **资讯模块**：由云端定时任务自动更新，内容是 AI 前沿速递和开源项目精选。

## 3. 已确定的技术方案

| 项 | 决定 |
|---|---|
| 框架 | **Astro**（TypeScript），使用 Content Collections 管理 Markdown 内容 |
| 托管 | **GitHub Pages**，仓库名 `<用户名>.github.io` |
| 部署 | GitHub Actions：push 到 `main` 后自动构建部署（官方 `withastro/action`） |
| 语言 | **中英双语**，用 Astro 内置 i18n 路由。默认语言（中文还是英文）**请先问用户** |
| 样式 | 简洁、专业、适合理工科学术主页；支持深色模式；手机端友好 |
| 公开性 | 全部内容公开 |

## 4. 建议的页面结构

- `/`：首页（简介、研究方向、近期动态）
- `/research`：科研经历（飞秒激光 3D 打印微光学）
- `/projects`：项目经历（含仿真项目、工具开发）
- `/camera`：**相机项目日志**（用户手写，记录从零造相机的过程）
- `/talks`：演示列表，每一项打开 `public/talks/<名字>/` 下的独立网页
- `/digest`：资讯区，下分两个栏目：
  - `/digest/ai`：AI 前沿速递（工作日每天一篇）
  - `/digest/github`：开源项目精选（每周四一篇）
- `/now`：我现在在做什么（/now page）
- 英文是默认语言（无前缀），中文版在 `/zh/...` 下

## 5. ⚠️ 内容约定（与云端定时任务共享，非常重要）

云端定时任务**只往下面这些目录添加 Markdown 文件**（另外会往 `public/images/ai-brief/`、`public/images/github-picks/` 添加配图），不改动任何代码。网页代码必须能正确读取并展示这些文件。

### 5.1 AI 前沿速递（工作日每天一篇）

- 路径：`src/content/ai-brief/zh/YYYY-MM-DD.md` 和 `src/content/ai-brief/en/YYYY-MM-DD.md`（每次中英各一篇）
- frontmatter：

```yaml
---
title: "标题"
date: 2026-12-07          # YYYY-MM-DD
lang: zh                  # zh 或 en
summary: "一两句话概括本期内容"
tags: ["大模型", "AI工具", "具身智能"]
---
```

- 正文：Markdown，通常 3–5 条资讯，每条含标题、配图、要点、为什么值得关注、原文链接。
- **配图（2026-12-07 起）**：每条资讯一张图，放在 `public/images/ai-brief/YYYY-MM-DD/<名字>-zh.svg` 和 `<名字>-en.svg`，正文里用绝对路径 `/images/ai-brief/...` 引用。默认是定时任务自绘的 SVG 示意图（800×400 左右、自带浅色底）；只有开源许可的 GitHub 仓库里的图才会下载进来，并在图注里写明来源和许可证。不直接外链新闻网站的图片。
- 每条资讯的 Markdown 结构：

```markdown
## 1. 资讯标题

<figure>
  <a href="/images/ai-brief/YYYY-MM-DD/name-zh.svg"><img src="/images/ai-brief/YYYY-MM-DD/name-zh.svg" alt="图里画了什么" width="800" height="400" loading="lazy" /></a>
  <figcaption>一句话图注</figcaption>
</figure>

**要点**：……（短段落，可分两段）

**为什么值得关注**：……

**可以怎么用**：（可选，工具类资讯用列表）

**原文**：[媒体名 · 原文标题](https://...)
```

- 页面效果（代码在 `src/layouts/PostLayout.astro` 的 `digest` 模式和 `global.css` 的 `.prose-digest`）：摘要作为导语、按二级标题自动生成「本期速览」、段首粗体标签用强调色、图注样式、文末上一期/下一期。

### 5.2 开源项目精选（每周四一篇）

- 路径：`src/content/github-picks/zh/YYYY-MM-DD.md` 和 `src/content/github-picks/en/YYYY-MM-DD.md`
- frontmatter：

```yaml
---
title: "本周开源精选 · 2026-12-10"
date: 2026-12-10
lang: zh
summary: "一两句话概括本期内容"
tags: ["光学设计", "相机DIY", "嵌入式"]
---
```

- 正文：Markdown，5–8 个项目。每个项目包含：配图、链接、Star 数、语言、简介、为什么适合用户、结合科研或做 Demo 的思路、上手难度。
- **配图（2026-12-10 起）**：每个项目一张图，放在 `public/images/github-picks/YYYY-MM-DD/`。优先用项目仓库里的截图或演示图（仓库须有开源许可证，从 GitHub 下载到本地，不外链），文件名 `<owner>-<repo>.<扩展名>`，中英文共用一张，图注写「图片来源：owner/repo（许可证）」。没有合适的图就自绘 SVG 示意图（规范同 5.1），中英各一份 `<owner>-<repo>-zh.svg` / `-en.svg`。单张图片不超过 3 MB。
- 每个项目的 Markdown 结构：

```markdown
## 1. owner/repo

<figure>
  <a href="/images/github-picks/YYYY-MM-DD/owner-repo.png"><img src="/images/github-picks/YYYY-MM-DD/owner-repo.png" alt="图里是什么" loading="lazy" /></a>
  <figcaption>一句话图注。图片来源：owner/repo（MIT）</figcaption>
</figure>

**链接**：[github.com/owner/repo](https://github.com/owner/repo)　·　⭐ 约 1.2k　·　Python　·　上手难度 ★★☆☆☆

**简介**：……

**为什么适合你**：……

**结合科研或做 Demo**：……
```

- 文末一段「本周最推荐先看」。

### 5.3 相机项目日志（用户手写，不归定时任务管）

- 路径：`src/content/camera-log/zh/*.md`、`src/content/camera-log/en/*.md`
- frontmatter：`title`、`date`、`lang`、`summary`、`tags`，可选 `cover`（图片路径）

### 5.3b 科研经历 / 项目经历（用户手写，不归定时任务管）

- 路径：`src/content/research/{zh,en}/*.md`、`src/content/projects/{zh,en}/*.md`
- frontmatter：`title`、`date`、`lang`、`summary`、`tags`，可选 `cover`、`order`（数字小的排前面）、`links`（`[{label, url}]`）

### 5.4b 实现细节（阶段 2，已落地）

- schema 定义在 `src/content.config.ts`；读取/排序工具在 `src/lib/content.ts`。
- **语言以所在文件夹（`zh/` 或 `en/`）为准**，`lang` 字段只做记录（写错也不会让构建失败）。
- 宽松处理：`summary` 缺省为空字符串；`tags` 缺省为空数组，写成单个字符串也接受。必填只有 `title` 和 `date`。
- 网址 = 文件名（去掉 `.md`）：`ai-brief/zh/2026-12-07.md` → `/zh/digest/ai/2026-12-07`；英文无 `/en` 前缀。
- 文件名请用小写字母、数字和连字符（Astro 会把文件名转成小写的网址）。
- 修改 `content.config.ts` 后需要重启 `npm run dev` 才会生效。

### 5.4 约定规则

- 在 `src/content.config.ts` 中用 Zod 为以上集合定义 schema，**字段与上面完全一致**。
- 如果确实需要修改约定（字段、路径），**必须同步更新本节**，并明确提醒用户："需要告诉云端 Claude 更新定时任务的提示词"。否则定时任务写入的文件会导致构建失败。
- 建议让 schema 对可选字段宽松一些（例如 `tags` 默认空数组），避免定时任务的小偏差直接让构建失败。

## 6. 协同注意事项

- 定时任务会**直接 push 到 `main`**。本地开始工作前先 `git pull`，避免冲突。
- 不要删除或重命名 `src/content/ai-brief/`、`src/content/github-picks/` 下已有的文件。
- 资讯列表页按 `date` 倒序排列，并提供标签筛选（标签筛选可以放到后面迭代）。

## 7. 工作方式（请遵守）

- 用户是**前端新手，同时想借这个项目学习全栈**。所以：
  - 每完成一步，用简短中文解释做了什么、为什么这么做、相关文件在哪里。
  - 关键概念（组件、路由、Content Collections、构建和部署）第一次出现时，用一两句话讲清楚。
  - 优先选择简单、可维护的方案，不过度工程化，少引入依赖。
- 每个阶段结束时启动本地预览（`npm run dev`），让用户在浏览器里确认效果。
- 涉及 GitHub 账号设置（例如开启 Pages、Actions 权限）的操作，给出清晰的步骤，让用户自己完成。

## 8. 分阶段计划

1. **阶段 1：框架**。初始化 Astro 项目，配置 i18n、基础布局、导航、深色模式，部署到 GitHub Pages 跑通。
2. **阶段 2：内容集合**。按第 5 节建好四个集合（`ai-brief`、`github-picks`、`camera-log`，加上 research/projects 的内容方式），各放一篇示例文件，列表页和详情页都能正常显示。
3. **阶段 3：个人内容**。和用户一起写首页、科研、项目、/now 页面（中英双语）。
4. **阶段 4：打磨**。SEO（标题、描述、Open Graph）、RSS 订阅、标签筛选、加载性能。

阶段 2 完成并推送后，**提醒用户回到 claude.ai 网页端**，把 GitHub 用户名和仓库名告诉云端 Claude，由它创建两个定时任务：
- AI 前沿速递：工作日每天上午
- 开源项目精选：每周四傍晚

## 9. 待用户确认的问题（开工前先问）

1. GitHub 用户名，以及仓库 `<用户名>.github.io` 是否已经创建。
2. 默认语言：中文还是英文？（在国外求职建议英文为默认，中文为可切换版本）
3. 有没有喜欢的网页风格或参考网站？
4. 是否已有简历或科研经历文字，可以直接作为素材？

**已确认（2026-12-05）：**
- GitHub 仓库尚未创建（用户名待提供；拿到后替换 `astro.config.mjs` 里的 `USERNAME`）。
- 默认语言：**英文**。英文页面无前缀（`/research`），中文在 `/zh/...` 下。
- 风格：极简学术风（衬线标题、单栏阅读、留白）。配色选定方案 A「墨蓝纸本」（变量在 `src/styles/global.css` 顶部）。
- GitHub：用户名 `Elevenle1`，仓库 `Elevenle1/Elevenle1.github.io`，网址 https://elevenle1.github.io （阶段 1 已部署成功）。
- 简历/科研素材：有，阶段 3 时用户提供。

- 名字：英文名就是 `Elevenle1`（2026-12-23 用户确认），中文页面也用它；中文名用户没有给。

**阶段 1 的实现约定：**
- 页面文件放在 `src/pages/[...lang]/` 下，一个文件同时生成中英两个页面（`getLangStaticPaths()`，见 `src/i18n/ui.ts`）。
- 界面固定文字集中在 `src/i18n/ui.ts`；颜色用 CSS 变量，深色模式通过 `<html data-theme="dark">` 切换。

**界面优化（2026-12-23）的实现约定：**
- 版面：全站统一「左窄栏 + 右正文栏」，宽度变量在 `global.css` 顶部（`--margin-col`、`--measure`），列表行用 `.row`。
- 首页光路图：`src/components/PeriscopeFigure.astro`，光线计算在 `src/lib/periscope.ts`（斯涅尔定律追迹）。
- 资讯列表 `DigestList.astro` 直接显示每期的二级标题，因此资讯正文请保持 `## 1. 标题` 的编号格式；主题筛选来自 `tags`，出现两次以上才显示。
- 文章配图点击放大：`src/components/ImageZoom.astro`，只作用于 `<figure><a><img></a></figure>` 结构。
- 演示：清单在 `src/lib/talks.ts`，新增演示时把文件放进 `public/talks/<名字>/` 并在清单里加一项。演示语言和界面语言不同时，页面会自动标注（如 In Chinese）。`astro.config.mjs` 里的 `talks-index` 只是让本地开发服务器也能打开这些网址。
- 导航栏共六项，手机上要排在一行：文字尽量短，英文的相机栏目在导航里用 `nav.camera.short`（Camera）。
- 分享卡片图：`public/og-en.png`、`public/og-zh.png`（1200×630，由首页光路图截成）。首页标题改了要重新生成。
