// 所有界面上的固定文字（导航、按钮等）都放在这里，中英各一份。
// 页面里用 t('nav.research') 取出当前语言对应的文字。

export const languages = {
  en: 'English',
  zh: '中文',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'en';

export const ui = {
  en: {
    'site.title': 'Your Name',
    'site.description': 'Femtosecond laser 3D-printed micro-optics · Optics, mechanics, electronics & computing',
    'nav.home': 'Home',
    'nav.research': 'Research',
    'nav.projects': 'Projects',
    'nav.camera': 'Camera Log',
    'nav.digest': 'Digest',
    'nav.now': 'Now',
    'theme.toggle': 'Toggle dark mode',
    'lang.switch': '中文',
    'placeholder': 'This page is under construction.',
    'footer.built': 'Built with Astro · Hosted on GitHub Pages',
  },
  zh: {
    'site.title': '你的名字',
    'site.description': '飞秒激光 3D 打印微光学 · 光、机、电、算全栈',
    'nav.home': '首页',
    'nav.research': '科研',
    'nav.projects': '项目',
    'nav.camera': '相机日志',
    'nav.digest': '资讯',
    'nav.now': '现在',
    'theme.toggle': '切换深色模式',
    'lang.switch': 'English',
    'placeholder': '这个页面正在建设中。',
    'footer.built': '使用 Astro 构建 · 托管于 GitHub Pages',
  },
} as const;

export type UIKey = keyof (typeof ui)['en'];

/** 返回一个取文字的函数：const t = useTranslations('zh'); t('nav.home') → '首页' */
export function useTranslations(lang: Lang) {
  return (key: UIKey) => ui[lang][key] ?? ui[defaultLang][key];
}

/**
 * 给站内路径加上语言前缀。
 * localizePath('/research', 'en') → '/research'
 * localizePath('/research', 'zh') → '/zh/research'
 */
export function localizePath(path: string, lang: Lang): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === defaultLang) return clean;
  return clean === '/' ? `/${lang}/` : `/${lang}${clean}`;
}

/** 从当前网址里去掉语言前缀，得到"与语言无关"的路径：'/zh/research' → '/research' */
export function stripLang(pathname: string): string {
  for (const lang of Object.keys(languages)) {
    if (lang === defaultLang) continue;
    if (pathname === `/${lang}` || pathname === `/${lang}/`) return '/';
    if (pathname.startsWith(`/${lang}/`)) return pathname.slice(lang.length + 1);
  }
  return pathname;
}

/**
 * 每个页面都同时生成英文版和中文版。
 * 页面文件放在 src/pages/[...lang]/ 下，[...lang] 是一个"可以为空"的参数：
 *   lang = undefined → 英文，网址 /research
 *   lang = 'zh'      → 中文，网址 /zh/research
 * 这样一个 .astro 文件就能产出两个语言的页面，不用写两份。
 */
export function getLangStaticPaths() {
  return Object.keys(languages).map((lang) => ({
    params: { lang: lang === defaultLang ? undefined : lang },
  }));
}

/** 把路由参数转换回语言代码 */
export function langFromParam(param: string | undefined): Lang {
  return (param as Lang) ?? defaultLang;
}
