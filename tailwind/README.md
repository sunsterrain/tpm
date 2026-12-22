# Tailwind v3 recovery

This folder holds the Tailwind setup recovered from the shipped stylesheet (`source/styles/site.css`). The build does not use it: the app still ships the original CSS, so its appearance can't change.

## Recovered setup
- tailwindcss 3.4.19, `darkMode: "class"`
- @tailwindcss/forms 0.5.6 (class strategy, so `.form-checkbox` and `.form-radio` exist)
- @tailwindcss/typography 0.5.16. Versions 0.5.14 to 0.5.16 all give the same output, while 0.5.13 and older, and 0.5.19, match worse.
- @tailwindcss/container-queries 0.1.1
- A typography override that removes the `code`, `code::before/after`, `pre`, `pre code` and blockquote quote rules for every size (see `tailwind.config.cjs`).
- autoprefixer with the `defaults` browserslist

## Check
`npm install` here, then run `npm run check`. It does the following:
- Collects every class name used in site.css.
- Compiles Tailwind with this config.
- Minifies both sides with lightningcss.
- Compares the two rule by rule, keyed by at-rule context and selector.

Reports go to `report/`.

## Result (site.css has 4634 rules)
- **Matched:** 4079 rules are identical.
- **Different:** 3 rules, none visible. These are the `body` rule, which also carries the katex `counter-reset` because the rules were merged, a vendor prefix that appears twice on `a`, and a space inside `min(100%, var(...))`.
- **Missing from Tailwind:** 552 rules, all non-Tailwind CSS:
  - katex: 228
  - slick carousel: 47
  - prism code theme in the markdown editor: 36
  - react-tooltip: 21
  - custom animation classes and keyframes: 38
  - other custom CSS (scrollbars, gradients, `:root` variables, `.tm-*`, `.loader`, `.marquee` and RTL helpers): 60
- **Extra in Tailwind:** 5 rules. These are `.form-radio` and `.form-radio:checked`, one `h2 code` size in `prose-base`, and two `selection:` variants where site.css uses the `-moz-` key.

## Not verified
- Whether the custom CSS was written in `@layer` blocks or in plain files.
- The exact order of the source files.
- The `theme.extend` keyframe names.

Because of these unknowns, site.css stays the shipped stylesheet.
