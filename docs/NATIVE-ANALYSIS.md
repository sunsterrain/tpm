# Native React / Next.js analysis

Findings on regeneration `ak`; the update for the current tree is at the end. The first version of this analysis changed no code. Its top item was done afterwards by `scripts/render-components.mjs` (see item 13). Re-run on the final tree from regeneration `ak` (digest `94ffc7348d2afb39403e1e42db5a43c1cb49246ba5efa3041cfb8b073af92e02`, all eight big files under 1500 lines) with `node scripts/native-report.mjs source/modules source/pages out.json`, which reads the AST and changes nothing. Counts are sites in the recovered source, not runtime behaviour. Nothing here was run against live services.

Compared with the first run on `z`, every count is the same except `next/router` (14 to 15 files) and `<link>` elements in `PageMetadata` (52 to 53). The split did not add or remove any pattern listed here.

The project exports a static site (`output: "export"` in `next.config.mjs`). That limits what Next features help.

## Already native

- Routing and metadata use `next/router` (15 files), `next/head` (2), `next/script` (2) and `next/dynamic` (3).
- `PageMetadata` already renders its 53 `<link>` and 22 `<meta>` elements and the title inside `next/head`. Nothing to convert.
- Markup is JSX with extracted components. No HTML strings are parsed into elements, except the three sites below.

## Findings, by value

| # | Pattern | Sites | Native replacement | Risk | Verdict |
|---|---------|-------|--------------------|------|---------|
| 1 | `document.createElement("script")` then append | 3 (`Recorder.js`, `chatWorkspaceMountEffect` for user extensions, `SettingsExtensionsLearnMoreLinkView`) | `next/script` or a small `useScript` hook | The extension loader appends scripts at runtime from a user list and must keep order and the safe-mode check. The recorder awaits `onload`. | Possible for the recorder only. Leave the extension loader as is. |
| 2 | `window.location` assignment | 14 in 11 files (licence, organisation login, cloud storage, upgrade buttons) | `router.push` for in-app paths, plain `<a>` for off-site | These go to licence, Paddle and Stripe flows and full reloads are intended. Changing them would alter behaviour. | Leave. |
| 3 | `window.history.replaceState` | 13 in 8 files | `router.replace(url, undefined, { shallow: true })` | The code passes `history.state` through. Next keeps its own state there, so a swap needs a test of reload restore. | Candidate, needs browser tests first. |
| 4 | `dangerouslySetInnerHTML` | 3: custom `bodyCode` from host config (2, rendered twice in `ChatWorkspace`), and one translated string with markup in `SettingsDataCalculateButton` | `bodyCode` is arbitrary user HTML and cannot become JSX. The translated string could become a rich-text message with tags mapped to elements. | The double `bodyCode` render is how the code reads. I did not check whether the original shows it twice. | Leave `bodyCode`. The translated string is a candidate. |
| 5 | Imperative DOM (`dom.remove` 25, `dom.append` 23, `appendChild` 15, `setAttribute` 32, `removeChild` 4, `insertBefore` 1) | about 100 calls in about 35 files | Refs, state and conditional JSX, or `createPortal` for overlays | Most are one-shot helpers (download links, drag ghosts, selection UI, canvas, toasts). Moving them into render changes timing. | Candidate file by file. Not mechanical. |
| 6 | `document.createElement("a")` for downloads | 10 in 9 files | Keep. A temporary anchor with `download` is the standard way to save a Blob. | None | Already the right idiom. |
| 7 | `element.style = ...` | 20 in 12 files (`SelectionPanel`, `Canvas` editor ref, timestamp button) | Style props or CSS classes | Positioning computed from measurements after layout. | Candidate. |
| 8 | `document.getElementById / querySelector(All)` | 22 | `useRef` | Many look up ids that are rendered by another component, so a ref needs prop plumbing. | Candidate. |
| 9 | `document.add/removeEventListener` | 22 and 21 | Keep. These are global listeners in effects. React has no replacement for document-level listeners. | None | Fine. |
| 10 | `classList.add/remove/contains` | 6 | `className` state | Low | Small candidate. |
| 11 | `MutationObserver` | 2 (`ModelResponse`, `StaleVersionReloadDialog`) | No React equivalent. | None | Keep. |
| 12 | `<style>` tags | 3 (2 in `PageMetadata`, 1 in `AssistantTypingIcon`) | CSS file or `styled-jsx` | Needs class-name care. | Low value. |
| 13 | `render*` functions | 4 local left (was 47). All 44 exported helpers became components (37 in `ae`, 6 in `ag`, the re-exported `renderFeatureDescription` in `ak`). The 4 left are local render-prop callbacks (`renderHeader` in `ChatSidebar`, `renderMessage` x2, `renderTextContent`) called by a child with positional values. | Keep | A render prop is a normal React pattern. | Done. |
| 14 | `<img>` | 120 (72 static `src`, 48 dynamic) | `next/image` | With `output: "export"` it needs `images.unoptimized`, so it gives no resizing. Most images are user uploads and data URLs. | Low value. Leave. |
| 15 | `<a>` | 6 internal, 14 external, 34 dynamic, 2 hash, 4 with no href | `next/link` | The 6 "internal" hrefs (`/privacy`, `/terms`, `/apps`, `/plugins-docs`, `/admin/audit-logs`) are paths on the marketing or admin site, not routes of this app. A `Link` would try client navigation to routes that do not exist here. | Leave as `<a>`. |
| 16 | `<iframe>` | 10 | Keep. | None | Fine. |
| 17 | `window.open` | 16 in 11 files | Keep for popups and external tabs. | None | Fine. |
| 18 | `<form>` without a submit handler | 1 (`MermaidView`) | Add `onSubmit` or change the element | Low | Tiny. |
| 19 | `new Image()` and `canvas` | 2 and 2 | Keep. They load and resize files, not render. | None | Fine. |

## What I would do next, if asked

1. Done in `ak`: 44 of 44 helpers are components; the 4 local render props stay (item 13).
2. Move the recorder script load to `next/script` or a hook (item 1).
3. Replace `replaceState` with the router, after adding a reload-restore test (item 3). Considered in `ak` and left unchanged on purpose (HANDOFF section 17).
4. Take the imperative DOM sites one file at a time (items 5, 7, 8, 10).

5. Done in `ax`: 305 namespace `Fragment` tags became `<>`, 16 direct `jsx()`/`jsxs()` calls became JSX, and 99 `(0, Package.member)()` calls became normal imports (HANDOFF section 21). The same call form on the project's own modules is not done, because their default exports are object literals and some members may use `this`.

## What this analysis does not show

- Behaviour. All counts come from reading code, not from running a logged-in session.
- Whether each `render*` helper would keep its identity and re-render cost as a component.
- Items 2, 4 and 15 touch licence, payments and the marketing site. They are marked leave because the brief says not to change those flows.

## Update for regeneration `bc`

- Export tables and `(0, Package.member)()` calls are gone where they could be proven safe: 306 files now use plain named imports from npm packages.
- Libraries that had been compiled into app files are imported from npm again (14 files removed). The list with the matched exports is `PACKAGES` in `scripts/bundled-packages.mjs`; `tests/bundled-packages.test.mjs` compares both on the same inputs.
- React hooks are imported by name (2212 uses).
- Icons that draw the same path as `@heroicons/react` use that package.
- The 28 files in `docs/PAYLOADS.md` are data shipped with the app, not bundled code.
