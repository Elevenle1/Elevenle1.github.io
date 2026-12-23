// 演示清单。每个演示是 public/talks/<slug>/ 下的独立网页，不经过 Astro 的布局。
// 以后新增演示：把文件放进 public/talks/<slug>/，再在这里加一项，新的排在最前面。
import type { Lang } from '../i18n/ui';

interface Talk {
  /** 网址，结尾的斜杠要保留 */
  href: string;
  date: Date;
  /** 演示本身用的语言；和界面语言不同时，页面上会标出来 */
  lang: Lang;
  title: Record<Lang, string>;
  summary: Record<Lang, string>;
}

export const talks: Talk[] = [
  {
    href: '/talks/answers-too-fast/',
    date: new Date('2026-12-23'),
    lang: 'zh',
    title: { zh: '答案来得太快', en: 'Answers come too fast' },
    summary: {
      zh: '从提问到得到答案的等待正在消失，一个人该怎样成长。',
      en: 'The wait between a question and its answer is disappearing. How does a person still grow?',
    },
  },
];
