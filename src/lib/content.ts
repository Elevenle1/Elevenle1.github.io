// 读取内容集合的小工具函数，所有列表页和详情页共用。
import { getCollection, render, type CollectionEntry, type CollectionKey } from 'astro:content';
import { defaultLang, type Lang } from '../i18n/ui';

export type Post<C extends CollectionKey = CollectionKey> = CollectionEntry<C>;

/** 文章 id 形如 "zh/2026-12-04"：第一段是语言文件夹 */
export function entryLang(id: string): string {
  return id.split('/')[0];
}

/** 去掉语言文件夹后的部分，用作网址：'zh/2026-12-04' → '2026-12-04' */
export function entrySlug(id: string): string {
  return id.split('/').slice(1).join('/');
}

/**
 * 取某个集合里某种语言的全部文章，并排好序：
 * 写了 order 的按 order 从小到大排在前面，其余按日期从新到旧。
 */
export async function getPosts<C extends CollectionKey>(collection: C, lang: Lang): Promise<Post<C>[]> {
  const posts = await getCollection(collection, (entry) => entryLang(entry.id) === lang);
  return posts.sort((a, b) => {
    const orderA = (a.data as { order?: number }).order ?? Infinity;
    const orderB = (b.data as { order?: number }).order ?? Infinity;
    if (orderA !== orderB) return orderA - orderB;
    return b.data.date.getTime() - a.data.date.getTime();
  });
}

/**
 * 给详情页 [slug].astro 用：为集合里每篇文章生成一个页面。
 * zh/xxx.md → /zh/.../xxx      en/xxx.md → /.../xxx
 */
export async function getPostPaths<C extends CollectionKey>(collection: C) {
  const posts = await getCollection(collection);
  return posts
    .filter((entry) => ['en', 'zh'].includes(entryLang(entry.id)))
    .map((entry) => {
      const lang = entryLang(entry.id) as Lang;
      return {
        params: { lang: lang === defaultLang ? undefined : lang, slug: entrySlug(entry.id) },
        props: { entry },
      };
    });
}

/** 日期统一显示成 2026-12-04（按 UTC，避免时区让日期差一天） */
export function formatDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** 中文日期和星期之间补一个空格：'12月23日周三' → '12月23日 周三' */
const spaceWeekday = (text: string) => text.replace(/日(?=周|星期)/, '日 ');

/** 列表里显示的日期：'12月23日 周三' / 'Wed, Dec 23' */
export function formatDay(date: Date, lang: Lang): string {
  const format = new Intl.DateTimeFormat(lang === 'zh' ? 'zh-CN' : 'en-US', {
    month: 'short',
    day: 'numeric',
    weekday: 'short',
    timeZone: 'UTC',
  });
  return spaceWeekday(format.format(date));
}

/** 文章页显示的完整日期：'2026年12月23日 星期三' / 'Wednesday, December 23, 2026' */
export function formatFullDate(date: Date, lang: Lang): string {
  const format = new Intl.DateTimeFormat(lang === 'zh' ? 'zh-CN' : 'en-US', {
    dateStyle: 'full',
    timeZone: 'UTC',
  });
  return spaceWeekday(format.format(date));
}

/** 不带星期的完整日期，科研、项目、日志用：'2026年12月5日' / 'December 5, 2026' */
export function formatLongDate(date: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === 'zh' ? 'zh-CN' : 'en-US', {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(date);
}

/** 列表按月分组用的标题：'2026年12月' / 'December 2026' */
export function formatMonth(date: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === 'zh' ? 'zh-CN' : 'en-US', {
    year: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  }).format(date);
}

/** 去掉标题末尾的日期（页面上另有日期，不重复）：'AI 前沿速递 · 2026-12-23' → 'AI 前沿速递' */
export function titleWithoutDate(title: string): string {
  return title.replace(/\s*[·|:：-]\s*\d{4}-\d{2}-\d{2}\s*$/, '');
}

/**
 * 取一期资讯里每条内容的标题和锚点，列表页用它直接展示"这期讲了什么"。
 * 只取带编号的二级标题（## 1. xxx），文末的「本周最推荐先看」这类小结不算；
 * 如果整篇都没编号，就取全部二级标题。
 */
export async function getHeadlines(post: Post): Promise<{ slug: string; text: string }[]> {
  const { headings } = await render(post);
  const h2 = headings.filter((h) => h.depth === 2);
  const numbered = h2.filter((h) => /^\d+[.、]/.test(h.text));
  return (numbered.length > 0 ? numbered : h2).map((h) => ({
    slug: h.slug,
    text: h.text.replace(/^\d+[.、]\s*/, ''),
  }));
}