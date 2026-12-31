#import "/src/typst/article.typ": article, diagram, hr
#import "@preview/physica:0.9.8": ket, bra, braket, ketbra, dv, pdv, dd, dmat, imat
#import "@preview/cetz:0.5.3"
#import "@preview/fletcher:0.6.0" as fletcher: diagram as fdiagram, node, edge
#import "@preview/quill:0.8.0": quantum-circuit, lstick, gate, ctrl, targ, meter

#show: article.with(
  title: "Typst 写作速查：基础语法与常用宏包",
  description: "面向博客与研究笔记的 Typst 基础语法、原生 MathML 数学排版以及 physica、quill、fletcher、cetz 常用宏包示例草稿。",
  deck: "一份可直接复用的 Typst 网页写作草稿，覆盖正文排版、公式编号、交叉引用与量子计算常用绘图宏包。",
  date: datetime(year: 2026, month: 12, day: 31),
  lang: "zh",
  tags: ("Typst", "写作工具", "草稿"),
  draft: true,
  heading-numbering: "1.1",
  equation-numbering: "(1)",
)

#let expval(op) = $chevron.l #op chevron.r$

本文是一份 `draft: true` 草稿，记录在本站使用 Typst 撰写博客与研究笔记时的基础语法与常用宏包用法。将头部字段改为 `draft: false` 即可公开发布。

= 文章元信息与模板约定 <sec-frontmatter>

所有 `.typ` 文章都可直接放在 `src/content/blog/` 或 `src/content/notes/`（也支持子目录如 `src/content/notes/my-topic/index.typ` 便于同目录存放图片），通过共享模板 `/src/typst/article.typ` 声明元信息：

```typst
#import "/src/typst/article.typ": article, diagram, hr

#show: article.with(
  title: "文章标题",
  description: "列表卡片与页面 meta 摘要",
  deck: "标题下方的简短导语（可选）",
  date: "2026-12-31", // 或 datetime(year: 2026, month: 12, day: 31)
  lang: "zh",         // 英文文章设为 "en"
  tags: ("标签一", "标签二"),
  draft: true,        // 改为 false 后正式发布
  heading-numbering: "1.1",  // 可选，默认 none
  equation-numbering: "(1)", // 可选，默认 none
)
```

局部复用的辅助宏文件可按 `_macros.typ` 命名（以下划线 `_` 开头），构建系统会自动忽略它作为独立文章，但仍会追踪其变更并自动重新编译依赖它的 `.typ` 文章。

= 基础排版语法 <sec-syntax>

== 文本强调、链接与脚注

正文支持 *加粗*、_斜体_、#strike[删除线]、行内代码 `npm run dev` 以及 #link("https://typst.app/docs")[Typst 官方文档] 链接。需要补充说明时可直接插入脚注#footnote[脚注会自动收集到文末，并生成正文与文末之间的双向跳转链接。]。

在开启编号后，可以通过标签 `<label>` 与 `@label` 完成文内交叉引用，例如引用 @sec-frontmatter、@eq-vqe、@tbl-syntax、@fig-circuit 与 @fig-vqe。

== 列表与引用块

- 无序列表使用 `-` 开头
  - 缩进两个空格即可嵌套子列表
  - 列表项内可混排行内公式如 $rho = sum_i p_i ketbra(psi_i, psi_i)$

+ 有序列表使用 `+` 开头，Typst 会自动编号
+ 适合记录推导步骤或实验流程

#quote(block: true)[
  引用块使用 `#quote(block: true)[...]`，在网页中会自动应用站点统一的左侧强调条样式。
]

== 表格与代码块

#figure(
  table(
    columns: 3,
    table.header([语法], [Typst 写法], [网页渲染结果]),
    [一级小节], [`= 标题 <sec-id>`], [`<h2>`，自动进入左侧目录],
    [二级小节], [`== 子标题`], [`<h3>`，自动进入左侧目录],
    [行内公式], [`$E = m c^2$`], [原生行内 MathML],
    [块级公式], [`$ ... $ <eq-id>`], [居中块级 MathML + 右侧编号],
    [矢量图示], [`#diagram(...)`], [内联 SVG（支持暗色模式自适应）],
  ),
  caption: [常用 Typst 语法与网页渲染对照],
) <tbl-syntax>

围栏代码块会自动交由 Shiki 进行明/暗双主题语法高亮，并附带语言标签与一键复制按钮：

```python
import numpy as np

def pauli_expectation(state: np.ndarray, observable: np.ndarray) -> float:
    """Compute <psi|O|psi> for a pure state vector."""
    return float(np.real(np.vdot(state, observable @ state)))
```

#hr()

= 数学公式与自定义宏 <sec-math>

本站使用 Typst 0.15+ 原生 *MathML* 导出数学公式，无需额外客户端脚本即可在明暗主题下清晰渲染、支持选中复制，并自动在窄屏下横向滚动。

== 编号公式、多行对齐与矩阵

块级公式只需在 `$` 内侧留空格；用 `&` 指定对齐点，`\` 换行：

$
  E(theta) &= braket(psi(theta), hat(H), psi(theta)) \
  &= sum_(k=1)^M c_k expval(P_k)_(theta)
$ <eq-vqe>

若某条块级公式不需要编号，可局部关闭 `numbering`：

#math.equation(block: true, numbering: none, $
  U(theta) = mat(
    cos(theta / 2), -sin(theta / 2);
    sin(theta / 2), cos(theta / 2)
  ),
  quad
  f(x) = cases(
    1 & "if" x >= 0,
    -1 & "if" x < 0
  )
$)

如文首定义的 `#let expval(op) = $chevron.l #op chevron.r$`，你可以随时在文章顶部定义自己的记号简写，保持推导整洁。

= 常用 Typst Universe 宏包 <sec-packages>

Typst 无需手动安装宏包，直接 `#import "@preview/<包名>:<版本>"` 即可在本地和 GitHub Actions 中自动拉取并缓存。

== `physica`：物理与量子力学公式

`@preview/physica:0.9.8` 提供了 Dirac 记号、导数、偏导数与常用矩阵简写，且完全兼容原生 MathML 导出：

$
  i planck pdv(, t) ket(psi(t)) = hat(H) ket(psi(t)),
  quad
  hat(Z) = dmat(1, -1),
  quad
  I_2 = imat(2)
$ <eq-physica>

常用命令示例：
- Dirac 记号：`ket(psi)` $->$ $ket(psi)$、`bra(phi)` $->$ $bra(phi)$、`braket(phi, hat(H), psi)` $->$ $braket(phi, hat(H), psi)$、`ketbra(0, 1)` $->$ $ketbra(0, 1)$
- 微积分：`dv(E, theta)` $->$ $dv(E, theta)$、`pdv(cal(L), theta_j)` $->$ $pdv(cal(L), theta_j)$、`dd(theta)` $->$ $dd(theta)$

== `quill`：量子电路图

`@preview/quill:0.8.0` 专用于绘制量子电路。所有矢量绘图宏包在网页端需用共享模板提供的 `#diagram(...)` 包裹（内部在 HTML 模式下调用 `html.frame`，并默认在深色模式下自动反色适配）：

#figure(
  diagram(
    quantum-circuit(
      lstick($ket(0)$), gate($H$), ctrl(1), gate($R_y (theta)$), meter(), [\ ],
      lstick($ket(0)$), 1, targ(), gate($R_z (phi)$), meter(),
    ),
  ),
  caption: [使用 `quill` 绘制的 2-qubit 变分制备与测量电路],
) <fig-circuit>

== `fletcher`：流程图与交换图

`@preview/fletcher:0.6.0` 适合绘制算法流程、测量协议框图与交换图：

#figure(
  diagram(
    fdiagram(
      node-stroke: 0.75pt,
      spacing: (24pt, 18pt),
      node((0, 0), [Prepare $ket(psi(theta))$], corner-radius: 4pt),
      edge("->"),
      node((1, 0), [Measure $M_k$], corner-radius: 4pt),
      edge("->"),
      node((2, 0), [Estimate $hat(E)(theta)$], corner-radius: 4pt),
      edge((2, 0), (2, 1), (0, 1), (0, 0), "->", label: [Update $theta$], label-side: center),
    ),
  ),
  caption: [使用 `fletcher` 绘制的变分量子优化闭环示意],
) <fig-vqe>

== `cetz`：通用二维矢量绘图

`@preview/cetz:0.5.3` 是 Typst 生态中最通用的 TikZ 风格绘图库（配套还有 `@preview/cetz-plot` 用于函数与数据绘图）：

#figure(
  diagram(
    cetz.canvas(length: 1.15cm, {
      import cetz.draw: *
      circle((0, 0), radius: 1.2, stroke: 0.8pt)
      line((-1.6, 0), (1.6, 0), stroke: 0.6pt, mark: (end: ">"))
      line((0, -1.5), (0, 1.6), stroke: 0.6pt, mark: (end: ">"))
      line((0, 0), (0.85, 0.85), stroke: 1.2pt + rgb("#1d4f91"), mark: (end: ">"))
      content((1.75, 0), [$x$])
      content((0, 1.78), [$z$])
      content((0, 1.4), anchor: "west", padding: 0.12, [$ket(0)$])
      content((0, -1.35), anchor: "west", padding: 0.12, [$ket(1)$])
      content((1.05, 1.02), [$ket(psi)$])
    }),
  ),
  caption: [使用 `cetz` 绘制的二维态矢量与坐标轴示意],
) <fig-cetz>

== 绘图与宏包使用小贴士

- *图示内文字*：`#diagram(...)` 会在构建期把文字转为 SVG 路径，在图示中优先使用英文标签与数学符号，可确保 GitHub Actions 无需额外安装中文字体即可清晰渲染。
- *保留原始配色*：如果某张图自带固定背景色或不需要深色模式反色适配，可写 `#diagram(adapt-dark: false)[...]`。
- *更多常用宏包*：伪代码可选 `@preview/lovelace`、定理环境可选 `@preview/great-theorems`、数据绘图可选 `@preview/cetz-plot`（配合 `#diagram(...)` 使用）。
