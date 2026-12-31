/// Shared Typst template for blog posts and research notes on everylink.site.
///
/// Works seamlessly across both web export (`typst compile --features html --format html`)
/// and local paged preview (e.g., Tinymist / `typst compile` to PDF).

#let diagram(adapt-dark: true, body) = context {
  if target() == "html" {
    let cls = if adapt-dark { "typst-diagram typst-diagram-adapt" } else { "typst-diagram" }
    html.elem("div", attrs: (class: cls), html.frame(body))
  } else {
    body
  }
}

#let hr() = context {
  if target() == "html" {
    html.elem("hr")
  } else {
    line(length: 100%, stroke: 0.5pt + luma(200))
  }
}

#let article(
  title: "",
  description: "",
  deck: none,
  date: none,
  slug: none,
  lang: "zh",
  tags: (),
  draft: false,
  heading-numbering: none,
  equation-numbering: none,
  body,
) = {
  let date-str = if type(date) == datetime {
    date.display("[year]-[month]-[day]")
  } else {
    date
  }

  let meta = (
    title: title,
    description: description,
    lang: lang,
    tags: tags,
    draft: draft,
  )
  if deck != none {
    meta.insert("deck", deck)
  }
  if date-str != none {
    meta.insert("date", date-str)
  }
  if slug != none {
    meta.insert("slug", slug)
  }

  set document(title: title)
  set text(lang: lang)
  set heading(numbering: heading-numbering)
  set math.equation(numbering: equation-numbering)

  [#metadata(meta) <frontmatter>]

  // Preserve visual equation numbers on block MathML equations when numbering is enabled.
  show math.equation.where(block: true): it => context {
    if target() == "html" and it.numbering != none {
      let num = numbering(it.numbering, ..counter(math.equation).at(it.location()))
      html.elem("div", attrs: (class: "typst-equation-row"), {
        html.elem("div", attrs: (class: "typst-equation-main"), it)
        html.elem("span", attrs: (class: "typst-equation-number"), num)
      })
    } else {
      it
    }
  }

  // Render an article header only in paged/PDF preview; web pages use ArticleLayout.astro.
  context if target() == "paged" {
    block(below: 1.5em)[
      #text(size: 1.8em, weight: "bold", title)
      #if deck != none [
        #v(0.4em)
        #text(size: 1.05em, fill: luma(90), deck)
      ]
      #if date-str != none [
        #v(0.35em)
        #text(size: 0.9em, fill: luma(120), date-str)
      ]
    ]
  }

  body
}
