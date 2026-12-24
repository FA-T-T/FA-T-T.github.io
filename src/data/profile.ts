export interface AcademicFact {
  label: string;
  value: string;
}

export interface ResearchDirection {
  index: string;
  title: string;
  summary: string;
}

export interface EducationItem {
  period: string;
  degree: string;
  school: string;
  detail?: string;
}

export const researchIntro: readonly string[] = [
  "我的研究位于量子计算、优化与学习系统的交叉领域。目前在东南大学异构智能与量子计算实验室（HIQC）攻读博士学位，近期主要关注参数化量子线路的预训练与可训练性、近端量子化学模拟中的测量设计，以及参数高效的量子-经典混合模型。",
  "此前工作围绕无蜂窝大规模 MIMO、物联网联邦学习与工业通信可靠传输中的物理层资源分配展开。贯穿不同阶段的问题始终一致：系统结构如何塑造可优化对象本身，并决定优化过程携带的有效信息。"
];

export const academicFacts: readonly AcademicFact[] = [
  { label: "所属单位", value: "东南大学电子科学与工程学院" },
  { label: "实验室", value: "异构智能与量子计算实验室 (HIQC)" },
  { label: "攻读学位", value: "电子信息工程 · 博士研究生" },
  { label: "研究聚焦", value: "变分量子算法 · 测量设计 · 混合学习" }
];

export const researchDirections: readonly ResearchDirection[] = [
  {
    index: "01",
    title: "量子计算与参数化量子线路",
    summary: "变分量子算法的可训练性、哈密顿量引导预训练与优化景观结构。"
  },
  {
    index: "02",
    title: "量子测量设计与采样优化",
    summary: "方差引导测量分组构造、近端量子化学模拟中的采样效率提升。"
  },
  {
    index: "03",
    title: "量子-经典混合学习模型",
    summary: "参数高效量子模块与经典深度网络的即插即用融合。"
  },
  {
    index: "04",
    title: "无线通信与分布式优化",
    summary: "前期工作：无蜂窝大规模 MIMO、物联网联邦学习与工业通信可靠传输。"
  }
];

export const education: readonly EducationItem[] = [
  {
    period: "2024 – 预计 2028",
    degree: "电子信息工程 · 博士研究生",
    school: "东南大学电子科学与工程学院",
    detail: "异构智能与量子计算实验室（HIQC），研究量子计算与变分优化。"
  },
  {
    period: "硕士",
    degree: "信息与通信工程",
    school: "南通大学信息科学技术学院",
    detail: "研究无蜂窝大规模 MIMO 与物联网联邦学习中的物理层资源分配。"
  },
  {
    period: "本科",
    degree: "电子科学与技术",
    school: "南通大学信息科学技术学院"
  }
];
