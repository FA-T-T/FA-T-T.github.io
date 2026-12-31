# FA-T-T.github.io

我的个人研究主页、博客与研究札记源码。

站点地址：[https://www.everylink.site](https://www.everylink.site)

## 写作与构建

`src/content/blog/` 与 `src/content/notes/` 同时支持 Markdown（`.md`）与 Typst（`.typ`）文章：

- Markdown 模板：[`templates/content-template.md`](templates/content-template.md)
- Typst 模板：[`templates/content-template.typ`](templates/content-template.typ)（基于共享模板 [`src/typst/article.typ`](src/typst/article.typ)，构建期通过官方 Typst CLI 导出语义 HTML 与原生 MathML）

本地构建与预览：

```bash
npm ci
npm run dev
npm run check && npm run build
```

如需本地编译 `.typ` 文章，请安装官方 **Typst CLI `>= 0.15.0`**（GitHub Actions 部署流程会自动安装）。

