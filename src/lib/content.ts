// 读取内容集合的小工具函数，所有列表页和详情页共用。
import { getCollection, type CollectionEntry, type CollectionKey } from 'astro:content';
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
