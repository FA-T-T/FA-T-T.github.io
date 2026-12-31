#import "/src/typst/article.typ": article, diagram, hr

#show: article.with(
  title: "Untitled",
  description: "一句话摘要，用于列表卡片与页面 meta 描述。",
  deck: "简短导语，概括本文试图解决的问题与核心观点。",
  date: "2026-12-31", // 也可写作 datetime(year: 2026, month: 12, day: 31)
  lang: "zh", // 英文文章设为 "en"
  tags: ("标签一", "标签二"),
  draft: true,
  // 按需开启标题或公式编号（开启后可使用 @sec-intro、@eq-schrodinger 交叉引用）
  heading-numbering: "1.1",
  equation-numbering: "(1)",
)

直接切入核心论点，避免重复开场白。

= 章节标题 <sec-intro>

用连贯的段落展开论述。行内公式直接使用 Typst 数学语法，例如 $E = m c^2$，块级公式会自动导出为原生 MathML：

$ hat(H) |psi chevron.r = E |psi chevron.r $ <eq-schrodinger>

可使用 @sec-intro 与 @eq-schrodinger 进行文内交叉引用，也支持脚注#footnote[脚注会自动收集到文末并生成双向跳转。]。

== 代码与图表

```python
def expectation(probs, values):
    return sum(p * v for p, v in zip(probs, values))
```

如需嵌入矢量图示（如 CeTZ / Fletcher 绘图），使用 `#diagram(...)` 包裹即可在网页中渲染为内联 SVG：

#figure(
  diagram(
    box(stroke: 0.75pt + luma(140), inset: 8pt, radius: 4pt)[
      $|psi_0 chevron.r -> U(theta) -> M$
    ],
  ),
  caption: [矢量图示示例],
)
