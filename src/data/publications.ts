export type PublicationKind = "preprint" | "conference" | "journal";
export type PublicationTopic = "quantum" | "wireless" | "ai";

export interface Publication {
  id: string;
  year: number;
  title: string;
  authors: readonly string[];
  venue: string;
  venueShort: string;
  kind: PublicationKind;
  topic: PublicationTopic;
  link: string;
  note?: string;
}

export const topicLabels: Record<"all" | PublicationTopic, string> = {
  all: "全部",
  quantum: "量子计算",
  wireless: "无线通信与网络",
  ai: "医学影像与 AI"
};

export const kindLabels: Record<PublicationKind, string> = {
  preprint: "预印本",
  conference: "会议",
  journal: "期刊"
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
    topic: "quantum",
    link: "https://arxiv.org/abs/2611.14986"
  },
  {
    id: "zhao2026dac",
    year: 2026,
    title: "A Hamiltonian-Guided Pre-Trainer for Variational Quantum Algorithms",
    authors: ["Taotao Zhao", "He Li"],
    venue: "Proceedings of the 63rd ACM/IEEE Design Automation Conference (DAC), 2026, pp. 500:1–500:7",
    venueShort: "DAC",
    kind: "conference",
    topic: "quantum",
    link: "https://dblp.org/rec/conf/dac/ZhaoL26"
  },
  {
    id: "lu2026iotj",
    year: 2026,
    title: "Energy Efficiency Optimization for Multi-UAV-Assisted Cell-Free Aerial Access Networks",
    authors: ["Yang Lu", "Xiaomin Chen", "Taotao Zhao", "Ye Li", "Yongjie Yang", "Jun Du", "Chunxiao Jiang"],
    venue: "IEEE Internet of Things Journal, 13(18): 42995–43010, 2026",
    venueShort: "IEEE IoTJ",
    kind: "journal",
    topic: "wireless",
    link: "https://doi.org/10.1109/JIOT.2026.3715121"
  },
  {
    id: "xu2026icig",
    year: 2026,
    title: "Frequency-Guided Dual-Encoder Network for Radiotherapy Dose Prediction",
    authors: ["Jianxia Xu", "Taotao Zhao", "Yaru Pang", "He Li"],
    venue: "International Conference on Image and Graphics (ICIG), LNCS, 2026",
    venueShort: "ICIG",
    kind: "conference",
    topic: "ai",
    link: "https://dblp.org/rec/conf/icig/XuZPL26"
  },
  {
    id: "xu2025hiqc",
    year: 2025,
    title: "HiQC: hybrid quantum classical deep learning with parameter efficient quantum modules",
    authors: ["Liuke Xu*", "Taotao Zhao*", "He Li"],
    venue: "Quantum Machine Intelligence, 7(2): 97, 2025",
    venueShort: "QMI",
    kind: "journal",
    topic: "quantum",
    link: "https://doi.org/10.1007/s42484-025-00321-0",
    note: "共同一作"
  },
  {
    id: "chen2024tcomm",
    year: 2024,
    title: "Energy Efficiency of Wireless-Powered Cell-Free mMIMO With Hardware Impairments",
    authors: ["Xiaomin Chen", "Chengrui Zhou", "Zhiheng Wang", "Taotao Zhao", "Qiang Sun", "Chen Xu", "Jiayi Zhang"],
    venue: "IEEE Transactions on Communications, 72(7): 4446–4458, 2024",
    venueShort: "IEEE TCOMM",
    kind: "journal",
    topic: "wireless",
    link: "https://doi.org/10.1109/TCOMM.2024.3369724"
  },
  {
    id: "zhao2023iotj",
    year: 2023,
    title: "Energy-Efficient Federated Learning Over Cell-Free IoT Networks: Modeling and Optimization",
    authors: ["Taotao Zhao", "Xiaomin Chen", "Qiang Sun", "Jiayi Zhang"],
    venue: "IEEE Internet of Things Journal, 10(19): 17436–17449, 2023",
    venueShort: "IEEE IoTJ",
    kind: "journal",
    topic: "wireless",
    link: "https://doi.org/10.1109/JIOT.2023.3273619"
  },
  {
    id: "chen2022mathematics",
    year: 2022,
    title: "Cell-Free Massive MIMO with Energy-Efficient Downlink Operation in Industrial IoT",
    authors: ["Xiaomin Chen", "Taotao Zhao", "Qiang Sun", "Qiaosheng Hu", "Miaomiao Xu"],
    venue: "Mathematics, 10(10): 1687, 2022",
    venueShort: "Mathematics",
    kind: "journal",
    topic: "wireless",
    link: "https://doi.org/10.3390/math10101687"
  },
  {
    id: "zhou2022entropy",
    year: 2022,
    title: "A Fault-Tolerant Transmission Scheme in SDN-Based Industrial IoT (IIoT) over Fiber-Wireless Networks",
    authors: ["Qinbin Zhou", "Taotao Zhao", "Xiaomin Chen", "Yuesheng Zhong", "Heng Luo"],
    venue: "Entropy, 24(2): 157, 2022",
    venueShort: "Entropy",
    kind: "journal",
    topic: "wireless",
    link: "https://doi.org/10.3390/e24020157"
  }
];
