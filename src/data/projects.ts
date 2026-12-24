export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectStorySection {
  title: string;
  body: string;
}

export interface ProjectAccent {
  light: string;
  dark: string;
}

export interface Project {
  slug: string;
  title: string;
  kind: string;
  repo: string;
  sourceUrl: string;
  summary: string;
  tagline: string;
  focus: string;
  audience: string;
  status: string;
  repositoryStatus: string;
  repositoryNote: string;
  accent: ProjectAccent;
  heroPoints: readonly string[];
  metrics: readonly ProjectMetric[];
  story: readonly ProjectStorySection[];
  tags: readonly string[];
}

export const projects: readonly Project[] = [
  {
    slug: "bilin",
    title: "Bilin",
    kind: "科研论文阅读工作流",
    repo: "FA-T-T/bilin",
    sourceUrl: "https://github.com/FA-T-T/bilin",
    summary:
      "Bilin 把科研论文从硬啃英文 PDF 变成结构化地阅读、翻译、提问、记录和复盘；它保留原文结构，也把阅读过程留在本地 library 中。",
    tagline: "给科研入门者的神器",
    focus: "结构化论文阅读、块级翻译、证据问答、本地复盘",
    audience:
      "面向科研工作者、研究生、大学生，以及刚进入新领域、需要先用母语建立研究理解再回到英文原文校准的读者。",
    status: "公开仓库",
    repositoryStatus: "已在 GitHub 公开",
    repositoryNote: "源码已公开，可在 GitHub 查看项目实现与使用说明。",
    accent: {
      light: "#166b56",
      dark: "#5bd4b2"
    },
    heroPoints: ["结构化阅读", "块级翻译缓存", "段落与全文问答", "讲义笔记导出"],
    metrics: [
      { value: "结构", label: "章节、段落、公式、图表、caption 和术语" },
      { value: "本地", label: "PDF、TeX、缓存、问答和笔记留在 library" },
      { value: "复盘", label: "讲义笔记、Markdown 与 bundle 导出" }
    ],
    story: [
      {
        title: "不是替代原文，而是铺平阅读路径",
        body: "Bilin 不把论文压成泛泛的 AI 摘要，也不试图替代英文原文。它把论文拆成章节、段落、公式、图表、caption、术语、问答和讲义笔记，让读者沿着原文结构一步步理解。"
      },
      {
        title: "把分散动作合到同一个本地工作流",
        body: "读者可以导入 arXiv 或本地 TeX 包，解析段落级 Markdown，按块翻译和缓存，保留多个翻译版本，管理专业术语，围绕当前段落或整篇论文提问，再把回答沉淀成讲义笔记。"
      },
      {
        title: "给非英语母语的科研入门者一层缓冲",
        body: "很多初学者不是不够聪明，而是被英语长句、领域术语、公式上下文和论文写法同时卡住。先用母语理解背景、动机、关键公式、实验逻辑和局限，再回到英文原文校准术语与表达，通常更高效。"
      },
      {
        title: "严肃阅读仍然回到原文",
        body: "Bilin 适合作为科研入门的第一阅读层。它帮助读者从“看不下去”进入“知道问题、动机、方法和需要回看原文的段落”。真正严肃的阅读仍然要回到英文原文、公式、图表和引用链。"
      }
    ],
    tags: ["论文阅读", "本地工作流", "块级翻译", "科研入门"]
  },
  {
    slug: "codex-noval-2-manga",
    title: "小说到漫画",
    kind: "小说到漫画生产工具链",
    repo: "FA-T-T/codex-noval-2-manga",
    sourceUrl: "https://github.com/FA-T-T/codex-noval-2-manga",
    summary:
      "codex-noval-2-manga 把小说、短篇、章节摘录或原创故事材料整理成直接渲染漫画生产包：剧本、视觉设计、角色参考、页面提示词、逐页渲染命令和质量检查。",
    tagline: "让普通作者也能把小说推向漫画形态",
    focus: "Codex 技能包、直接渲染漫画脚本、人物参考、页面提示词",
    audience:
      "面向小说作者、世界观创作者、漫画化实验者，以及想把长篇文字推进到漫画页和影视分镜资产的个人创作者。",
    status: "公开仓库",
    repositoryStatus: "已在 GitHub 公开",
    repositoryNote: "源码、安装脚本、技能包和直接渲染示例已公开，可在 GitHub 查看。",
    accent: {
      light: "#a8324e",
      dark: "#f2859e"
    },
    heroPoints: ["小说改编脚本", "视觉设计锁", "角色参考图", "逐页渲染提示词"],
    metrics: [
      { value: "4 个技能", label: "总控技能与三个模块化漫画生产技能" },
      { value: "10 页", label: "直接英文对白示例漫画页与页面提示词" },
      { value: "1088x1536", label: "示例直接渲染页面规格" }
    ],
    story: [
      {
        title: "它不是一键替代创作",
        body: "这个项目没有把创作伪装成按钮。真正有价值的仍然是故事判断、人物压力、镜头选择和连续性管理。仓库解决的是另一件事：把小说材料变成可复制、可检查、可迭代的漫画生产路径。"
      },
      {
        title: "Codex 负责把故事翻译成生产语言",
        body: "工作流会把故事拆成漫画页脚本、共享风格 DESIGN.md、人物参考、页面提示词、渲染命令和质量检查。图像模型负责生成页面，Codex 负责把故事压力、场景连续性、道具证据链和对白经济性写成模型能执行的指令。"
      },
      {
        title: "选择直接渲染路线",
        body: "当前推荐路线不是先画单独分镜草图，而是先写详细页面脚本，再建立稳定视觉设计和人物参考，最后生成符合 GPT Image 2 / Image 2 页面渲染方式的提示词。早期漫画生产里，这条路线通常更容易保持自然构图和角色一致性。"
      },
      {
        title: "让改编机会提前到作者手里",
        body: "过去，小说通常要等待读者、市场和成功之后才可能进入漫画或动画。这个项目把第一步压低到个人创作者可以尝试的程度：先写小说，再生成漫画生产包，再把稳定的漫画页和镜头语言继续推进到影视分镜资产。"
      }
    ],
    tags: ["小说改漫画", "Codex 技能", "直接渲染", "创作者工具"]
  },
  {
    slug: "codex-skill-academic-slides",
    title: "学术展示生成",
    kind: "学术汇报与科研图像技能",
    repo: "FA-T-T/codex-skill-academic-slides",
    sourceUrl: "https://github.com/FA-T-T/codex-skill-academic-slides",
    summary:
      "codex-skill-academic-slides 是一个面向学术汇报、论文讲解、科研 poster 和系统架构图的 Codex Skill，把论文、TeX 项目、Word 文档或 Markdown 材料转成统一风格的 image-native 展示产物。",
    tagline: "把论文材料变成能直接汇报的学术视觉稿",
    focus: "学术 slides、proofsheet、poster、系统架构图、真实 figure 保真嵌入",
    audience:
      "面向需要快速准备组会汇报、论文复现说明、投稿前内部讲解、项目 proposal、系统方法图和科研 poster 的研究者。",
    status: "公开仓库",
    repositoryStatus: "已在 GitHub 公开",
    repositoryNote: "源码、模板、脚本和 Codex Skill 主说明已公开，可在 GitHub 查看。",
    accent: {
      light: "#1d4f91",
      dark: "#75afff"
    },
    heroPoints: ["论文转汇报", "真实图像保真", "风格约束", "一键打包 PPTX"],
    metrics: [
      { value: "4 模式", label: "完整 deck、proofsheet、poster、架构图" },
      { value: "保真", label: "真实实验图、公式图和截图优先确定性嵌入" },
      { value: "PPTX", label: "输出 deck、校样、contact sheet 与页面图片" }
    ],
    story: [
      {
        title: "重点不是伪可编辑，而是展示保真",
        body: "这个技能不追求把生成后的图片反向还原成 PowerPoint 文本框。它的判断更实际：学术展示首先需要视觉一致性、内容保真和结构清楚。真实论文图、实验曲线、公式图、架构图和截图优先以原始像素确定性嵌入，避免模型重绘造成数字、坐标轴或作者意图漂移。"
      },
      {
        title: "从科研材料抽取内容真值表",
        body: "输入可以是完整论文项目、单个 TeX 文件、Word 文档、Markdown 段落或带有 figures、images、assets 的研究项目文件夹。流程先抽取文本和图片资产，形成 source inventory 与 content manifest，再写 storyboard 和 style bible，而不是直接把摘要丢给图像模型。"
      },
      {
        title: "输出面向真实汇报场景",
        body: "它支持完整 image-native PPTX、PPTX proofsheet、单页 poster、系统架构图、方法 pipeline、paper illustration 风格图和 contact sheet。所有产物会保存在同一个 slides 目录里，便于复查、复用和迭代。"
      },
      {
        title: "适合高信息密度的学术视觉语言",
        body: "默认风格是白底、浅色系、低装饰、高信息密度的 Nature / Science 式表达。它更适合组会、论文复现、proposal、系统方法图和科研 poster，而不是营销型演示或花哨模板。"
      }
    ],
    tags: ["学术汇报", "科研海报", "PPTX", "系统架构图"]
  }
];
