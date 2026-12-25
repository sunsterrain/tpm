# TypingMind — recovered Next.js client

## Project goal

This project reverse-engineers **TypingMind’s minified production build into an editable, independently buildable Next.js and React application**. The starting point is the browser distribution in `../src/`, not the original development repository. The goal is to recover how the client works as accurately as the shipped code allows, so a developer can change a component, rebuild it with Next.js, and verify the result against the original app.

The active project is **[`source/`](source/)**. A normal build compiles the recovered JSX and installed packages. It does not inject saved HTML, load the original `_next` chunks, or require `../src/`. We keep the distribution as a reference for recovery and comparison tests. `legacy-wrapper/` is an earlier approach, not part of the active build.

## How we reconstruct the source

The input is often described as “webpacked” JavaScript. This particular Next.js export uses **Turbopack**, identifiable by the `TURBOPACK` registrations in `../src/_next/static/chunks/`. Formatting the minified JavaScript alone would still leave numeric imports, generated React calls, and application code mixed with library internals. The [recovery pipeline](scripts/regenerate.mjs) works backward from those registrations:

1. **Trace the application from its entry points.** [The module mapper](scripts/map.mjs) parses the chunks into syntax trees and indexes the functions that register modules. [The extractor](scripts/recover.mjs) starts at the home page (`110477`) and app providers (`262727`), then follows dependencies, including lazy-loaded features. A chunk is a delivery unit, not an original source file. Several modules may share one function and its local variables.
2. **Separate the app from its dependencies.** We identify libraries using package paths, version strings, exports, and how the app calls them. [Vendor mappings](scripts/vendors.mjs) connect those calls to installed packages rather than recreating React, Next.js, or other library internals. For example, [the editor](source/modules/Canvas.jsx) uses Lexical packages while retaining TypingMind’s toolbar, Markdown conversion rules, and draft synchronization. [Sandbox payloads](docs/PAYLOADS.md) are a separate case: the toolbox loads them as runtime assets.
3. **Recover JSX and meaningful names.** The scripts convert compiled `jsx` and `jsxs` calls back into React elements and numeric dependencies into imports. They track variable scope so that two unrelated variables both named `e` can be renamed independently. Surviving prop names, storage keys, translated labels, and call sites provide evidence for names such as `ChatComposer` and `useDraftContent`. The [recovery map](source/recovery.json) records the relationship to the compiled modules.
4. **Rebuild component and module boundaries.** [Source restoration](scripts/restore.mjs) and [view extraction](scripts/views.mjs) move identifiable responsibilities into files while keeping shared state and initialization order intact. For example, [ChatComposer](source/modules/ChatPageParts/ChatComposer.jsx) owns the composer state and delegates rendering to [ChatHeader](source/modules/ChatPageParts/ChatComposerViews/ChatHeader.jsx), [ComposerTextArea](source/modules/ChatPageParts/ChatComposerViews/ComposerTextArea.jsx), and [SendControls](source/modules/ChatPageParts/ChatComposerViews/SendControls.jsx). Where ownership is uncertain, keeping code together is safer than changing hook order or duplicating state.
5. **Restore ordinary JavaScript imports and exports.** The [dependency](scripts/unbag.mjs), [import](scripts/native-imports.mjs), and [export](scripts/named-exports.mjs) passes move shared imports out of view arguments, collapse package aliases, and turn generated export tables into named ES exports where the binding is clear.
6. **Name locals, extract components, split big files.** [Locals](scripts/locals.mjs) renames minified local bindings where the code names them (an [alpha check](scripts/alpha-check.mjs) proves only names changed). [Components](scripts/components.mjs) merges look-alike styled elements into a few parameterised primitives (`components/ui/Button`, `Stack`, `Text`, `TextLink`, `Field`, `FieldLabel`, driven by [ui-spec.json](scripts/ui-spec.json)) and keeps a named component, in a folder per app feature such as `components/CloudFiles/`, only when the same element is used two or more times. [Split](scripts/split.mjs) moves self-contained declarations of big files into `<File>Parts/` folders.
7. **Give things the names and shape a person would write.** [Presets](scripts/presets.mjs), [class components](scripts/class-components.mjs) and [blocks](scripts/blocks.mjs) turn repeated markup into reusable components such as `Row`, `Heading`, `BackButton` and `HintedField`. [Import tables](scripts/import-tables.mjs) and [bundled packages](scripts/bundled-packages.mjs) restore plain npm imports. [Idioms](scripts/idioms.mjs), [names](scripts/give-names.mjs), [names chosen by hand](scripts/hand-locals.mjs) and [message comments](scripts/message-comments.mjs) undo minifier shorthand, name variables, and show the English text beside each translation id.
8. **Build and compare.** Recovery writes a separate candidate, checks its module graph, builds it with Next.js, and compares selected flows with the reference app in Chromium. A passing candidate is reviewed before it replaces active source. See the [module ledger](docs/MODULE-LEDGER.md) for coverage and the [evidence record](docs/EVIDENCE.md) for what has and has not been verified.

### Example: from a numeric import to a React component

This simplified example shows the kind of transformation the pipeline performs. The original IDs and aliases are specific to this build.

```js
// Compiled form: resolve two module IDs and call the JSX runtime.
var t = e.i(268601), s = e.i(446666);
return (0, t.jsx)(s.N, { open: a, onClose: n, children: r });
```

```jsx
// Reconstructed form: import the library component and expose the app's intent.
import { Dialog } from "@headlessui/react";

return <Dialog open={isOpen} onClose={onClose}>{children}</Dialog>;
```

For a real application path, start at [the home route](source/pages/index.jsx). It selects the suspended-organization screen, the public-chat gate, or [the chat workspace](source/modules/ChatPageParts/ChatWorkspace.jsx) from the host configuration.

## What “as accurately as possible” means

**Observable behavior is the primary measure of fidelity.** For example, the comparison suite types a multiline draft, opens the rich editor, and compares its contents with the original. A matching screenshot alone would not establish that the draft survived the transition.

The distribution did not include source maps or backend source. We can recover shipped client logic, but we cannot prove the author's original filenames, variable names, comments, types, or exact component boundaries. Some names remain abbreviated, some files still combine responsibilities, and selected browser tests do not establish parity for every live service. The [reconstruction plan](RECONSTRUCTION-PLAN.md) tracks the remaining work.

## Run

Use Node 22 (tested on 22.22.0). From this folder:

```sh
npm ci --legacy-peer-deps
npm run build
npm start
```

Open **http://localhost:3000**. The app checks for localhost or HTTPS. Use `npm run dev` for Next development. The production export is `source/out/`. Do not edit the generated `out` or `.next` directories.

## Engineering handoff, updated December 22, 2026

Read the [current runbook](HANDOFF.md) for the source map, reference distribution, test evidence, outstanding changes and recovery procedure. The [December 17 notes](HANDOFF-2026-12-17.md) preserve earlier investigation and debugging history only.

- Normal builds do not require recovery. Use `npm run audit-source` for the active module tree and `npm test` for local Chromium comparison with the original export.
- Test startup with `npm run test-start` while the app is running on port 3000.
- `npm run test-send -- source/out ../src` sends a message to a mocked OpenAI-compatible endpoint (no network, fake key) and compares the request and reply. `node scripts/utility-audit.mjs source/modules` lists the utility names and their users.
- `npm run test-account` compares the signed-in screens with the original, using a made-up account and local answers (about 14 minutes).
- Recovery requires an explicit input and a fresh external destination. It creates a candidate and does not promote it. The generator is deterministic: the active tree is `bh` (digest `2ddd547c37bcd26a1c3e7888386ec37841c894956009744ed7ef9be567db6779`, full value in `docs/EVIDENCE.md`; repeated markup patterns are listed in `docs/COMPONENT-SURVEY.md`; hand names are in `docs/EXPORT-NAMES.md`), which passed build, audit, unit tests and the browser parity check; it is `bg` with the pieces, unbundle and plain-names passes, `bg` is `bf` with the looks pass, `bf` is `be` with a second round of names, and `be` was made by running the steps after the module recovery on the recovered files of `ba`. The owner's Mac rebuilt `ba` from the export with an identical digest; repeating the full rebuild for `bh` is still to be done. Earlier digests are listed in the evidence record. See sections 10 to 23 of the handoff. `npm run test-unit` runs the unit fixtures (317 tests, some skipped without `../src`). The Tailwind setup recovered for reference is in `tailwind/`. `docs/NATIVE-ANALYSIS.md` lists code that could become more native React or Next.js (findings only). xlsx comes from `cdn.sheetjs.com`, so installs need that host reachable.
