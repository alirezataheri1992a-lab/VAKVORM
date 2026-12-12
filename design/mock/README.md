# Nederdam design mock (clickable, all pages)

The clickable design mock that is published at https://claude.ai/artifact/7oagu7VkWvAzJkh3FGHo9Y.
It is a design study, not production code: production lives in `src/` (Next.js) and follows the
rules in `CLAUDE.md` and `docs/content-status.md`. Fictional demo projects, AI photos, example reviews
and concept copy in this folder may not go live (see `docs/content-status.md`).

## Layout

- `index.html`: the homepage fragment. It is also the source for the shared CSS, header, footer and partials.
- `src/pages/<slug>.html`: the source of every other page. The first line holds a meta comment
  (title, description, nav item, extra scripts, body class).
- `src/pages.css`, `src/pages.js`: styles and scripts for the subpages.
- `src/build.py`: reads the homepage and the page sources and writes `css/`, `js/` and `<slug>.html`
  in this folder. Run `python3 src/build.py` after every change to `index.html` or `src/`.
- `src/prompts/*.md`: photo prompts per code (also merged into `docs/foto-prompts.md`).
- `src/BRIEF.md`: the brief used to write the pages (facts, rules, shortcodes).
- `pg.mjs`: Playwright check. `node pg.mjs <shots-dir> <slug,slug,...>` checks horizontal overflow and
  console errors at 1440, 1181, 390 and 320 px and takes screenshots.

## Shortcodes in page sources

`{{plh|CODE|ratio|description}}` photo placeholder, `{{pic|CODE|ratio|src|alt}}` photo,
`{{endcta|Title|Text}}` closing block, `{{arrow}}`, `{{arrow_btn}}`, `{{intake}}`, `{{plan}}`,
`{{reviews}}`, `{{vak}}` partials taken from the homepage.
