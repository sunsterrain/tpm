# TypingMind: recovered Next.js client

**Status, December 25, 2026.** Recovery from the shipped build is finished and frozen as the git tag `recovery-baseline`. `source/` is now maintained by hand and is being simplified: feature folders are in place, import loops are gone, the large screens are split, import rules are enforced without exceptions, and the core data has types. The build and browser checks still have to be run on this version. See [section 24 of the handoff](HANDOFF.md#24-from-recovered-source-to-maintainable-application-2026-12-25).

| Folder | Holds |
|---|---|
| `source/pages` | Routes |
| `source/application` | Providers, theme, startup screens |
| `source/features` | One folder per part of the app: chat, models, agents, plugins, prompts, settings and others |
| `source/services` | Storage, sync, API and browser access |
| `source/shared` | UI elements, icons, hooks, utilities, constants and the types of the core data |
| `scripts`, `tests`, `docs` | Tools, checks and records |

## Project goal

This project reverse-engineers **TypingMind’s minified production build into an editable, independently buildable Next.js and React application**. The starting point is the browser distribution in `../src/`, not the original development repository. The goal is to recover how the client works as accurately as the shipped code allows, so a developer can change a component, rebuild it with Next.js, and verify the result against the original app.

The active project is **[`source/`](source/)**. A normal build compiles the recovered JSX and installed packages. It does not inject saved HTML, load the original `_next` chunks, or require `../src/`. We keep the distribution as a reference for recovery and comparison tests. `legacy-wrapper/` is an earlier approach, not part of the active build.

## How we reconstructed the source

The input is often described as “webpacked” JavaScript. This particular Next.js export uses **Turbopack**, identifiable by the `TURBOPACK` registrations in `../src/_next/static/chunks/`. Formatting the minified JavaScript alone would still leave numeric imports, generated React calls, and application code mixed with library internals. The [recovery pipeline](scripts/regenerate.mjs) works backward from those registrations:

1. **Trace the application from its entry points.** [The module mapper](scripts/map.mjs) parses the chunks into syntax trees and indexes the functions that register modules. [The extractor](scripts/recover.mjs) starts at the home page (`110477`) and app providers (`262727`), then follows dependencies, including lazy-loaded features. A chunk is a delivery unit, not an original source file. Several modules may share one function and its local variables.
2. **Separate the app from its dependencies.** We identify libraries using package paths, version strings, exports, and how the app calls them. [Vendor mappings](scripts/vendors.mjs) connect those calls to installed packages rather than recreating React, Next.js, or other library internals. For example, [the editor](source/features/canvas/Canvas.jsx) uses Lexical packages while retaining TypingMind’s toolbar, Markdown conversion rules, and draft synchronization. [Sandbox payloads](docs/PAYLOADS.md) are a separate case: the toolbox loads them as runtime assets.
3. **Recover JSX and meaningful names.** The scripts convert compiled `jsx` and `jsxs` calls back into React elements and numeric dependencies into imports. They track variable scope so that two unrelated variables both named `e` can be renamed independently. Surviving prop names, storage keys, translated labels, and call sites provide evidence for names such as `ChatComposer` and `useDraftContent`. The [recovery map](source/recovery.json) records the relationship to the compiled modules.
4. **Rebuild component and module boundaries.** [Source restoration](scripts/restore.mjs) and [view extraction](scripts/views.mjs) move identifiable responsibilities into files while keeping shared state and initialization order intact. For example, [ChatComposer](source/features/chat/composer/ChatComposer.jsx) owns the composer state and delegates rendering to [ChatHeader](source/features/chat/composer/ChatHeader.jsx), [ComposerTextArea](source/features/chat/composer/ComposerTextArea.jsx), and [SendControls](source/features/chat/composer/SendControls.jsx). Where ownership is uncertain, keeping code together is safer than changing hook order or duplicating state.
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

For a real application path, start at [the home route](source/pages/index.jsx). It selects the suspended-organization screen, the public-chat gate, or [the chat workspace](source/features/workspace/ChatWorkspace.jsx) from the host configuration.

## What “as accurately as possible” means

**Observable behavior is the primary measure of fidelity.** For example, the comparison suite types a multiline draft, opens the rich editor, and compares its contents with the original. A matching screenshot alone would not establish that the draft survived the transition.

The distribution did not include source maps or backend source. We can recover shipped client logic, but we cannot prove the author's original filenames, variable names, comments, types, or exact component boundaries. Some names remain abbreviated, some files still combine responsibilities, and selected browser tests do not establish parity for every live service. [Section 9 of the handoff](HANDOFF.md#9-remaining-work-in-priority-order) lists the remaining work.

## Run

Use Node 22 (tested on 22.22.0). From this folder:

```sh
npm ci --legacy-peer-deps
npm run build
npm start
```

Open **http://localhost:3000**. The app checks for localhost or HTTPS. Use `npm run dev` for Next development. The production export is `source/out/`. Do not edit the generated `out` or `.next` directories.

## Check

In this order. The comparison checks need the original export at `../src` and Chromium (`npx playwright install chromium`).

```sh
npm run typecheck
npm run audit-source
npm run check-architecture
npm run check-props     # no component is given a prop it ignores
npm run check-calls     # results and options have the names the code uses
npm run check-missing-props   # no component waits for a prop nobody passes
npm run build           # before the rest: they test the built app
npm run test-unit
npm test                # landing, trial, editor and mobile views against the original
npm run test-send       # one message to a mocked provider, no network
npm run test-models     # the model picker, click by click
npm run test-messages   # edit, regenerate, delete, queue, stop, fork, reset
npm run test-editors    # plugin and agent editors, screen by screen
npm run test-editors -- --sweep   # presses every button on every tab
npm run test-account    # signed-in screens, made-up account, four runs at once
```

The tests print a timed line for each step while they run, such as `[0:27] original: 4 of 22 done, editing cancelled`. If one step takes longer than 15 seconds they print `still working` with the time since the last step. These lines are information only; the result is at the end.

To repeat one case of the button sweep, add part of the button's id: `npm run test-editors -- --sweep --only=settings-data`.

The sweep uses up to six browsers at once and `test-account` runs its four runs together. Add `--jobs=N` to change the number, for example `npm run test-editors -- --sweep --jobs=3` when the computer gets too slow. Sweep cases that differ while several browsers run are checked once more alone.

With `npm start` running in another terminal, `npm run test-start` checks startup.

## Documentation

- [HANDOFF.md](HANDOFF.md): current state, code map, checks, remaining work, and the history of the recovery.
- [docs/BASELINE.md](docs/BASELINE.md): the frozen recovery result. `npm run recover` rebuilds that baseline into a new folder; never write it over `source/`.
- [docs/EVIDENCE.md](docs/EVIDENCE.md): digests and test results per tree.
- [docs/RENAMES.md](docs/RENAMES.md): old and new names of components, icons and files since `tpm-rebuild-15.zip`, by round.
- [worklogchat.md](worklogchat.md): session log.
- The module ledger, export names, component survey and native analysis in `docs/`, and [the reconstruction plan](RECONSTRUCTION-PLAN.md), describe the recovery and use the old `source/modules` paths.

xlsx comes from `cdn.sheetjs.com`, so installs need that host reachable. Styles: `source/tailwind.config.mjs` and `source/styles/`; `npm run check-styles` compares them with the original.
