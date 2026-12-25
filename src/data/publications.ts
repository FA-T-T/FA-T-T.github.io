import type { Locale } from "@lib/i18n";

export type PublicationKind = "preprint" | "conference" | "journal";

export interface Publication {
  id: string;
  year: number;
  title: string;
  authors: readonly string[];
  venue: string;
  venueShort: string;
  kind: PublicationKind;
  link: string;
  linkLabel: string;
  summary: Record<Locale, string>;
}

export const kindLabels: Record<Locale, Record<PublicationKind, string>> = {
  zh: {
    preprint: "预印本",
    conference: "会议",
    journal: "期刊"
  },
  en: {
    preprint: "Preprint",
    conference: "Conference",
    journal: "Journal"
  }
};

export const publications: readonly Publication[] = [
  {
    id: "zhao2026vgmc",
    year: 2026,
    title: "From optimization to construction: Expanding quantum measurement designs",
    authors: ["Taotao Zhao", "Qianjun Yao", "Mengdi Sun", "He Li"],
    venue: "arXiv:2611.14986 [quant-ph]",
    venueShort: "arXiv",
    kind: "preprint",
    link: "https://arxiv.org/abs/2611.14986",
    linkLabel: "arXiv",
    summary: {
      zh: "提出方差引导测量分组构造（VGMC），联合优化估计量系数与采样分配并扩展逐比特对易（QWC）测量基；在分子基准上保持局域测量并实现 18.19%–23.38% 方差下降。",
      en: "Introduces variance-guided measurement group construction (VGMC) to jointly optimize estimator coefficients and shot allocations while expanding qubit-wise commuting groups, achieving 18.19%–23.38% variance reduction on molecular benchmarks while retaining local measurements."
    }
  },
  {
    id: "zhao2026dac",
    year: 2026,
    title: "A Hamiltonian-Guided Pre-Trainer for Variational Quantum Algorithms",
    authors: ["Taotao Zhao", "He Li"],
    venue: "Proceedings of the 63rd ACM/IEEE Design Automation Conference (DAC), 2026, pp. 500:1–500:7",
    venueShort: "DAC 2026",
    kind: "conference",
    link: "https://dblp.org/rec/conf/dac/ZhaoL26",
    linkLabel: "DBLP",
    summary: {
      zh: "提出面向变分量子算法的哈密顿量引导预训练器，以改善参数化量子线路的初始优化起点、可训练性与收敛表现。",
      en: "Proposes a Hamiltonian-guided pre-trainer for variational quantum algorithms to improve initialization, trainability, and convergence of parameterized quantum circuits."
    }
  }
];
