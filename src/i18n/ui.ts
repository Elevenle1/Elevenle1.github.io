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
    'list.empty': 'Nothing here yet.',
    'list.viewAll': 'View all',
    'research.desc': 'Femtosecond laser 3D-printed micro-optics.',
    'projects.desc': 'Simulation projects, tools, and hardware builds.',
    'camera.desc':
      'Building a camera and lens from scratch: Raspberry Pi + HQ Camera, a lens designed in Zemax, 3D-printed body and barrel, vintage-style filters, mostly for portraits.',
    'digest.desc': 'Reading lists, updated automatically.',
    'digest.ai': 'AI Brief',
    'digest.ai.desc': 'Frontier AI news, every weekday.',
    'digest.github': 'Open-source Picks',
    'digest.github.desc': 'Hand-picked open-source projects, every Thursday.',
    'post.toc': 'In this issue',
    'post.newer': 'Newer',
    'post.older': 'Older',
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
    'list.empty': '还没有内容。',
    'list.viewAll': '查看全部',
    'research.desc': '飞秒激光 3D 打印微光学。',
    'projects.desc': '仿真项目、工具开发和硬件制作。',
    'camera.desc':
      '从零自制相机和镜头：树莓派 + HQ Camera，在 Zemax 里设计镜头，3D 打印外壳和镜筒，做复古风格滤镜，主拍人像。',
    'digest.desc': '自动更新的资讯栏目。',
    'digest.ai': 'AI 前沿速递',
    'digest.ai.desc': '工作日每天一篇的 AI 前沿资讯。',
    'digest.github': '开源项目精选',
    'digest.github.desc': '每周四一篇的开源项目精选。',
    'post.toc': '本期速览',
    'post.newer': '较新一期',
    'post.older': '较早一期',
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
