export type Locale = "zh" | "en";
export const defaultLocale: Locale = "zh";
export const locales: readonly Locale[] = ["zh", "en"];

export function htmlLang(locale: Locale): string {
  return locale === "en" ? "en" : "zh-CN";
}

export function ogLocale(locale: Locale): string {
  return locale === "en" ? "en_US" : "zh_CN";
}

export function localePath(path: string, locale: Locale): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (locale === "zh") return normalized;
  if (normalized === "/") return "/en/";
  return `/en${normalized}`;
}

export function switchLocalePath(pathname: string, targetLocale: Locale): string {
  let clean = pathname || "/";
  if (!clean.startsWith("/")) clean = `/${clean}`;
  if (clean === "/404" || clean === "/404.html" || clean === "/en/404" || clean === "/en/404.html") {
    return localePath("/", targetLocale);
  }
  const stripped = clean === "/en" || clean === "/en/" ? "/" : clean.replace(/^\/en(?=\/)/, "") || "/";
  return localePath(stripped, targetLocale);
}

export interface UiCopy {
  skipToContent: string;
  homeTitleSuffix: string;
  nav: {
    primaryAria: string;
    mobileAria: string;
    home: string;
    blog: string;
    notes: string;
  };
  theme: {
    toggleDefault: string;
    toDark: string;
    toLight: string;
  };
  menu: {
    open: string;
    close: string;
  };
  langSwitch: {
    targetLocale: Locale;
    visibleLabel: string;
    ariaLabel: string;
  };
  externalSr: string;
  footer: {
    linksAria: string;
    rssLabel: string;
  };
  home: {
    eyebrow: string;
    scholarAria: string;
    emblemAria: string;
    ctaPublications: string;
    researchHeading: string;
    publicationsHeading: string;
    publicationsScholarLink: string;
    publicationsArchiveNote: string;
    educationHeading: string;
    writingHeading: string;
    writingArchiveLink: string;
    blogLabel: string;
    notesLabel: string;
  };
  writing: {
    blog: {
      pageTitle: string;
      pageDescription: string;
      heading: string;
      intro: string;
      listAria: string;
      emptyAria: string;
      emptyHeading: string;
      emptyBody: string;
      emptyPrimaryLabel: string;
      emptySecondaryLabel: string;
      sectionLabel: string;
    };
    notes: {
      pageTitle: string;
      pageDescription: string;
      heading: string;
      intro: string;
      listAria: string;
      emptyAria: string;
      emptyHeading: string;
      emptyBody: string;
      emptyPrimaryLabel: string;
      emptySecondaryLabel: string;
      sectionLabel: string;
    };
    tagsAria: string;
    filterAria: string;
    filterAll: string;
    rssLabel: string;
    readMinutes: (mins: number) => string;
    backTo: (section: string) => string;
    pagerAria: string;
    prevPost: string;
    nextPost: string;
    chaptersAria: string;
    chaptersTitle: string;
    chaptersEmpty: string;
    copy: string;
    copied: string;
    copyFailed: string;
    commentsKicker: string;
    commentsHeading: string;
    commentsBody: string;
    commentsStart: string;
    commentsBrowse: string;
    commentsIssuePrefix: string;
    commentsBodyLabel: string;
    giscusLang: string;
    rssTitle: string;
    rssLanguage: string;
  };
}

export const ui: Record<Locale, UiCopy> = {
  zh: {
    skipToContent: "跳至正文",
    homeTitleSuffix: "个人学术主页",
    nav: {
      primaryAria: "主导航",
      mobileAria: "移动端导航",
      home: "首页",
      blog: "博客",
      notes: "笔记"
    },
    theme: {
      toggleDefault: "切换主题",
      toDark: "切换至深色模式",
      toLight: "切换至浅色模式"
    },
    menu: {
      open: "打开导航菜单",
      close: "关闭导航菜单"
    },
    langSwitch: {
      targetLocale: "en",
      visibleLabel: "EN",
      ariaLabel: "EN — Switch to English"
    },
    externalSr: "（在新标签页打开）",
    footer: {
      linksAria: "外部链接",
      rssLabel: "RSS"
    },
    home: {
      eyebrow: "学术主页 · 东南大学",
      scholarAria: "学者档案",
      emblemAria: "Taotao Zhao 字母学术徽章",
      ctaPublications: "代表论文",
      researchHeading: "研究方向",
      publicationsHeading: "代表论文",
      publicationsScholarLink: "Google Scholar 完整列表",
      publicationsArchiveNote: "此处仅展示与当前研究方向（量子测量设计与变分量子优化）直接相关的论文，完整发表记录见 Google Scholar。",
      educationHeading: "教育经历",
      writingHeading: "最新文章",
      writingArchiveLink: "浏览归档",
      blogLabel: "博客",
      notesLabel: "笔记"
    },
    writing: {
      blog: {
        pageTitle: "博客",
        pageDescription: "关于量子测量设计、变分量子优化与研究工具的长文写作。",
        heading: "博客",
        intro: "围绕量子计算、测量设计、研究方法与工具链设计的长文思考。",
        listAria: "博客文章列表",
        emptyAria: "暂无公开文章",
        emptyHeading: "内容整理中",
        emptyBody: "目前暂无已公开发布的博客文章。你可以先浏览当前研究方向与代表论文，也可以订阅 RSS 等待更新。",
        emptyPrimaryLabel: "查看代表论文",
        emptySecondaryLabel: "查看研究方向",
        sectionLabel: "博客"
      },
      notes: {
        pageTitle: "笔记",
        pageDescription: "量子测量设计、变分量子优化推导与论文精读札记。",
        heading: "研究笔记",
        intro: "面向长期复盘的推导草稿、论文精读记录与专题知识梳理。",
        listAria: "笔记列表",
        emptyAria: "暂无公开笔记",
        emptyHeading: "笔记整理中",
        emptyBody: "目前暂无已公开的研究笔记。后续将持续沉淀量子测量设计与变分优化相关的推导及阅读札记。",
        emptyPrimaryLabel: "查看代表论文",
        emptySecondaryLabel: "查看研究方向",
        sectionLabel: "笔记"
      },
      tagsAria: "文章标签",
      filterAria: "按标签筛选",
      filterAll: "全部",
      rssLabel: "订阅 RSS",
      readMinutes: (mins) => `约 ${mins} 分钟阅读`,
      backTo: (section) => `返回${section}`,
      pagerAria: "相邻文章",
      prevPost: "上一篇",
      nextPost: "下一篇",
      chaptersAria: "文章目录",
      chaptersTitle: "目录",
      chaptersEmpty: "暂无章节",
      copy: "复制",
      copied: "已复制",
      copyFailed: "失败",
      commentsKicker: "讨论",
      commentsHeading: "读者交流",
      commentsBody: "如对本文有想法或补充，欢迎通过 GitHub Issue 发起公开讨论。",
      commentsStart: "发起讨论",
      commentsBrowse: "查看已有讨论",
      commentsIssuePrefix: "评论：",
      commentsBodyLabel: "文章：",
      giscusLang: "zh-CN",
      rssTitle: "Taotao Zhao · 博客与研究笔记",
      rssLanguage: "zh-cn"
    }
  },
  en: {
    skipToContent: "Skip to main content",
    homeTitleSuffix: "Academic Homepage",
    nav: {
      primaryAria: "Primary navigation",
      mobileAria: "Mobile navigation",
      home: "Home",
      blog: "Blog",
      notes: "Notes"
    },
    theme: {
      toggleDefault: "Toggle theme",
      toDark: "Switch to dark mode",
      toLight: "Switch to light mode"
    },
    menu: {
      open: "Open navigation menu",
      close: "Close navigation menu"
    },
    langSwitch: {
      targetLocale: "zh",
      visibleLabel: "中文",
      ariaLabel: "中文 — 切换到中文版本"
    },
    externalSr: " (opens in a new tab)",
    footer: {
      linksAria: "External links",
      rssLabel: "RSS"
    },
    home: {
      eyebrow: "Academic Homepage · Southeast University",
      scholarAria: "Academic Profile",
      emblemAria: "Taotao Zhao monogram emblem",
      ctaPublications: "Selected Publications",
      researchHeading: "Research Focus",
      publicationsHeading: "Selected Publications",
      publicationsScholarLink: "Full record on Google Scholar",
      publicationsArchiveNote: "Only papers aligned with my current research focus (quantum measurement design and variational quantum optimization) are listed here. See Google Scholar for the full publication record.",
      educationHeading: "Education",
      writingHeading: "Recent Writing",
      writingArchiveLink: "Browse archive",
      blogLabel: "Blog",
      notesLabel: "Notes"
    },
    writing: {
      blog: {
        pageTitle: "Blog",
        pageDescription: "Essays on quantum measurement design, variational quantum optimization, and research tooling.",
        heading: "Blog",
        intro: "Long-form notes and reflections on quantum computing, measurement design, research workflows, and tooling.",
        listAria: "Blog posts",
        emptyAria: "No published blog posts",
        emptyHeading: "Coming soon",
        emptyBody: "No English blog posts have been published yet. In the meantime, explore my research focus and selected publications, or subscribe via RSS.",
        emptyPrimaryLabel: "View Publications",
        emptySecondaryLabel: "Research Focus",
        sectionLabel: "Blog"
      },
      notes: {
        pageTitle: "Notes",
        pageDescription: "Derivations, paper readings, and working notes on quantum measurement design and variational optimization.",
        heading: "Research Notes",
        intro: "Working derivations, reading notes, and structured summaries maintained for long-term review.",
        listAria: "Research notes",
        emptyAria: "No published notes",
        emptyHeading: "Notes in preparation",
        emptyBody: "No English research notes have been published yet. Future notes will document derivations and reading reflections on quantum measurement design and variational optimization.",
        emptyPrimaryLabel: "View Publications",
        emptySecondaryLabel: "Research Focus",
        sectionLabel: "Notes"
      },
      tagsAria: "Article tags",
      filterAria: "Filter by tag",
      filterAll: "All",
      rssLabel: "Subscribe RSS",
      readMinutes: (mins) => `${mins} min read`,
      backTo: (section) => `Back to ${section}`,
      pagerAria: "Adjacent posts",
      prevPost: "Previous",
      nextPost: "Next",
      chaptersAria: "On this page",
      chaptersTitle: "On this page",
      chaptersEmpty: "No sections",
      copy: "Copy",
      copied: "Copied",
      copyFailed: "Failed",
      commentsKicker: "Discussion",
      commentsHeading: "Reader Discussion",
      commentsBody: "Questions or comments on this piece are welcome via GitHub Issues.",
      commentsStart: "Start a discussion",
      commentsBrowse: "View discussions",
      commentsIssuePrefix: "Comment: ",
      commentsBodyLabel: "Article: ",
      giscusLang: "en",
      rssTitle: "Taotao Zhao · Blog & Research Notes",
      rssLanguage: "en-us"
    }
  }
};
