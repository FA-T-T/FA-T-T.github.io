import type { Locale } from "@lib/i18n";

export const site = {
  title: "Taotao Zhao",
  chineseName: "赵涛涛",
  description: {
    zh: "赵涛涛（Taotao Zhao）的个人学术主页：东南大学电子科学与工程学院博士研究生，专注量子测量设计、采样预算优化与变分量子算法。",
    en: "Academic homepage of Taotao Zhao, Ph.D. candidate at Southeast University focusing on quantum measurement design, shot-allocation optimization, and variational quantum algorithms."
  } satisfies Record<Locale, string>,
  url: "https://www.everylink.site",
  author: "Taotao Zhao",
  affiliation: {
    zh: "东南大学电子科学与工程学院",
    en: "School of Electronic Science and Engineering, Southeast University"
  } satisfies Record<Locale, string>,
  lab: {
    zh: "异构智能与量子计算实验室 (HIQC)",
    en: "Heterogeneous Intelligent and Quantum Computing (HIQC) Lab"
  } satisfies Record<Locale, string>,
  role: {
    zh: "电子信息工程 博士研究生",
    en: "Ph.D. Candidate in Electronic & Information Engineering"
  } satisfies Record<Locale, string>,
  github: "https://github.com/FA-T-T",
  scholar: "https://scholar.google.com/citations?user=pwxHHcMAAAAJ&hl=en",
  orcid: "https://orcid.org/0000-0003-3479-5377",
  comments: {
    repository: "FA-T-T/FA-T-T.github.io",
    repositoryUrl: "https://github.com/FA-T-T/FA-T-T.github.io",
    giscus: {
      enabled: false,
      repoId: "R_kgDOLmItnw",
      category: "",
      categoryId: ""
    }
  }
} as const;
