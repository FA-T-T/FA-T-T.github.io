import type { Locale } from "@lib/i18n";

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

export const researchIntro: Record<Locale, readonly string[]> = {
  zh: [
    "我的研究聚焦于近端量子计算中的量子测量设计与变分量子优化，现于东南大学电子科学与工程学院异构智能与量子计算实验室（HIQC）攻读博士学位。",
    "近期工作围绕分子哈密顿量能量估计中的方差引导测量分组构造、估计量系数与有限采样预算的联合优化，以及面向参数化量子线路的哈密顿量引导预训练展开。"
  ],
  en: [
    "My research focuses on quantum measurement design and variational quantum optimization for near-term quantum computing. I am a Ph.D. candidate in the Heterogeneous Intelligent and Quantum Computing (HIQC) Lab at Southeast University.",
    "My recent work studies variance-guided construction of local Pauli measurement groups, joint optimization of estimator coefficients and finite shot allocations for molecular Hamiltonian estimation, and Hamiltonian-guided pre-training for parameterized quantum circuits."
  ]
};

export const academicFacts: Record<Locale, readonly AcademicFact[]> = {
  zh: [
    { label: "所属单位", value: "东南大学电子科学与工程学院" },
    { label: "实验室", value: "异构智能与量子计算实验室 (HIQC)" },
    { label: "攻读学位", value: "电子信息工程 · 博士研究生" },
    { label: "研究聚焦", value: "量子测量设计 · 变分量子优化" }
  ],
  en: [
    { label: "Affiliation", value: "School of Electronic Science and Engineering, Southeast University" },
    { label: "Lab", value: "HIQC Lab" },
    { label: "Program", value: "Ph.D. Candidate, Electronic & Information Engineering" },
    { label: "Focus", value: "Quantum Measurement Design · Variational Quantum Optimization" }
  ]
};

export const researchDirections: Record<Locale, readonly ResearchDirection[]> = {
  zh: [
    {
      index: "01",
      title: "量子测量设计与分组构造",
      summary: "研究方差引导的局域逐比特对易（QWC）Pauli 测量分组构造（VGMC），在保留局域测量的前提下降低分子能量估计方差。"
    },
    {
      index: "02",
      title: "采样预算与估计量联合优化",
      summary: "联合优化估计量系数与有限采样（shot）分配，区分既有测量基下的利用低效与测量组合本身的结构瓶颈，降低化学精度附近的总采样开销。"
    },
    {
      index: "03",
      title: "变分量子算法与哈密顿量引导优化",
      summary: "面向近端量子化学与多体模拟中的 VQE/VQA，探索哈密顿量引导的参数预训练方法以及影响可训练性与收敛的结构条件。"
    }
  ],
  en: [
    {
      index: "01",
      title: "Quantum Measurement Design & Group Construction",
      summary: "Developing variance-guided construction of qubit-wise commuting (QWC) Pauli groups (VGMC) to lower estimator variance while retaining local measurements."
    },
    {
      index: "02",
      title: "Joint Shot Allocation & Estimator Optimization",
      summary: "Jointly optimizing estimator coefficients and finite shot allocations to separate estimation inefficiency from measurement-basis limits near chemical accuracy."
    },
    {
      index: "03",
      title: "Variational Quantum Algorithms & Hamiltonian-Guided Optimization",
      summary: "Studying Hamiltonian-guided pre-training and structural trainability conditions for VQE/VQA in near-term quantum chemistry and many-body simulation."
    }
  ]
};

export const education: Record<Locale, readonly EducationItem[]> = {
  zh: [
    {
      period: "2024 – 预计 2028",
      degree: "电子信息工程 · 博士研究生",
      school: "东南大学电子科学与工程学院",
      detail: "异构智能与量子计算实验室（HIQC），研究量子测量设计与变分量子优化。"
    },
    {
      period: "硕士",
      degree: "信息与通信工程",
      school: "南通大学信息科学技术学院"
    },
    {
      period: "本科",
      degree: "电子科学与技术",
      school: "南通大学信息科学技术学院"
    }
  ],
  en: [
    {
      period: "2024 – Expected 2028",
      degree: "Ph.D. Candidate, Electronic & Information Engineering",
      school: "School of Electronic Science and Engineering, Southeast University",
      detail: "HIQC Lab — focusing on quantum measurement design and variational quantum optimization."
    },
    {
      period: "M.S.",
      degree: "Information and Communication Engineering",
      school: "School of Information Science and Technology, Nantong University"
    },
    {
      period: "B.E.",
      degree: "Electronic Science and Technology",
      school: "School of Information Science and Technology, Nantong University"
    }
  ]
};
