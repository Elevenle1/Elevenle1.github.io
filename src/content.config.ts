// 内容集合（Content Collections）的定义。
//
// "集合"就是一个装 Markdown 文件的文件夹，比如 src/content/ai-brief/。
// 这里用 Zod 给每个集合写一份"字段规则"（schema）：构建时 Astro 会逐个检查
// 每篇文章开头的 frontmatter，字段缺了或类型不对就会报错，避免坏数据上线。
//
// ⚠️ ai-brief 和 github-picks 的字段必须与 CLAUDE.md 第 5 节的约定保持一致，
//    因为云端定时任务按那份约定写文件。改这里 = 必须同步改 CLAUDE.md 并通知云端。

import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** tags 宽松处理：缺省为空数组；万一写成单个字符串也接受 */
const tags = z
  .union([z.array(z.string()), z.string().transform((s) => [s])])
  .default([]);

/**
 * 所有文章共用的字段（与 CLAUDE.md 第 5 节一致）：
 *   title   标题（必填）
 *   date    日期，YYYY-MM-DD（必填）
 *   lang    zh 或 en。页面实际按"所在文件夹 zh/ en/"区分语言，
 *           所以这里放宽为任意字符串，写错也不会让构建失败
 *   summary 一两句话概括（缺省为空）
 *   tags    标签数组（缺省为空）
 */
const baseSchema = z.object({
  title: z.string(),
  date: z.coerce.date(),
  lang: z.string().optional(),
  summary: z.string().default(''),
  tags,
});

/** 读取 src/content/<name>/ 下所有 .md 文件。文章 id 形如 "zh/2026-12-04" */
const mdFolder = (name: string) => glob({ pattern: '**/*.md', base: `./src/content/${name}` });

// 5.1 AI 前沿速递（云端定时任务写入）
const aiBrief = defineCollection({
  loader: mdFolder('ai-brief'),
  schema: baseSchema,
});

// 5.2 开源项目精选（云端定时任务写入）
const githubPicks = defineCollection({
  loader: mdFolder('github-picks'),
  schema: baseSchema,
});

// 5.3 相机项目日志（用户手写）
const cameraLog = defineCollection({
  loader: mdFolder('camera-log'),
  schema: baseSchema.extend({
    cover: z.string().optional(), // 封面图路径，图片放在 public/ 下，例如 /images/camera/xxx.jpg
  }),
});

// 科研经历 和 项目经历（用户手写）：比普通文章多几个可选字段
const portfolioSchema = baseSchema.extend({
  cover: z.string().optional(),
  order: z.number().optional(), // 想手动排序时用：数字小的排前面；不写就按日期倒序
  links: z
    .array(z.object({ label: z.string(), url: z.string() }))
    .default([]), // 相关链接，比如论文、代码、视频
});

const research = defineCollection({
  loader: mdFolder('research'),
  schema: portfolioSchema,
});

const projects = defineCollection({
  loader: mdFolder('projects'),
  schema: portfolioSchema,
});

// 导出的名字就是集合名，代码里用 getCollection('ai-brief') 读取
export const collections = {
  'ai-brief': aiBrief,
  'github-picks': githubPicks,
  'camera-log': cameraLog,
  research,
  projects,
};
