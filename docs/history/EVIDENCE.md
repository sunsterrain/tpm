# Reconstruction evidence record (updated 2026-12-25)

This record separates what was **matched**, what **did not match or was changed on purpose**, and what is **unverified**. It does not claim the recovered source is identical to the original build. The original export (`../src`) is a Next.js production build; the recovered tree is a readable reconstruction that builds to a working app.

## Environment

- Linux sandbox, 2 GB RAM plus swap, Node 22.22.0, Next.js 16.4.6 (Turbopack), React 19.2.3, Playwright Chromium (headless shell).
- A recovery run needs a large heap and takes about 10 minutes. Run it in the background and keep a log.
- Install with `npm ci --legacy-peer-deps`. Regenerate the lockfile only with `npm install --package-lock-only` (without the legacy flag), otherwise peer entries (yjs, lib0, isomorphic.js, @types/react) are dropped.

## Content digests (`node scripts/digest.mjs source`)

The digest hashes `modules`, `pages`, `public`, `styles`, `next.config.mjs` and `recovery.json`.

| State | Digest |
|---|---|
| Initial commit `a761f57` (rollback target) | `5071cf96fea71bbfeb68536e43d7415b0701ee0896fe14c68fd9099badff94c3` |
| Candidate `c` (corrected generator, commit `dff6025`) | `c9cbd46875b4e63661e549df8378f4b16a49cb592bb76449272e294a3b417bd4` |
| Candidate `e` (generic views named through `scripts/roles.json`) | `3c983228af90969b235465341eb78c40450c743c73ed5981f668a39aa2583b1c` |
| Regeneration `h` (adds unbag, native-imports and named-exports) | `c8a5c69ae57613358aab9df27ac97915ddb3b51bdaefa880155ba0f1c94203a1` |
| Regeneration `l` (478 hand names and 80 icon names; superseded by `q`; `m` repeated it) | `0bc84a7f371da7b770ca680bf7c1c5233c990b243d47527a56b2e69c4f1b42ed` |
| Regeneration `q` (822 hand names; superseded by `s`; `r` repeated it) | `40053f06108cbeeb5ab2a871bf50d36e7e01cd53a307da847dfb746172889a54` |
| Regeneration `s` (828 hand names and 84 icon names, statements, jsx-natural; superseded; `t` repeated it, trees identical) | `dddc5b91ccb17da973395acc29f8c91cdc729951d89e0870722f8f67527c9d41` |
| Regeneration `x` (components rework; `y` repeated it) | `4236b12f3872db36e7e295f9a370b02ec9291769df1b8d9f0eb41cbcd18584f6` |
| Regeneration `z` (extract-big and extract passes; superseded; `z2` repeated it, trees identical) | `a172161a1dab40862be0b086e886913eb9b3b71fa04e95cb3cd0bc86eeb2fabd` |
| Regeneration `aa` (adds objectify; produced a chain of wrapper hook files; discarded; `ab` repeated it) | `aaf674f03e804d8f89100491124594aba310731067bb6eccd5be8ba9d85c2374` |
| Regeneration `ac` (objectify and the nested-hook guard; superseded; `ad` repeated it, same digest) | `303e6abb61db5b19ee2c95210dc4d36124d2225698b021585bb6363214ee6387` |
| Regeneration `ak` (second objectify round, extract name guard, call-site names, 44 of 44 render helpers; **active**; `al` repeated it, same digest) | `94ffc7348d2afb39403e1e42db5a43c1cb49246ba5efa3041cfb8b073af92e02` |
| Regeneration `ag` (render-components round 2; superseded; `ah` repeated it, same digest) | `48c7842aac5f4580e7f8e5be3ccd3e889dd9f01ea2816f5e10f239ab97d31bc4` |
| Regeneration `ae` (render-components round 1; `af` repeated it) | `b4c55c697c10ea9010cd28b1e2574c129cd8c62f2c3f135da9f4d79e8a9ef0e4` |
| Regeneration `ba` (presets, class components, blocks, import tables, bundled packages; repeated on the owner's Mac) | `35896abdd1bebd541b89959fab11d3db01075722bc73dca47b8a791766c16532` |
| Regeneration `bb` (idioms, give-names, shared helpers, message comments) | `621d67ade1dd537035bdded8e4c15e1f3e961686973b3d567b823bd9997eaab0` |
| Regeneration `bc` (more names chosen by reading) | `69e676dc1ce69563621b6a0729185e713f128163b04296ad8593d141b5bad402` |
| Regeneration `be` (leftover names read by hand) | `48db6eda59ef88be45ffb88265b6836546a7dae70fb68c6f6e942656721b35d1` |
| `bf` (second naming round, `more` table; superseded) | `41c4d47354c59e799f20e2bcb08f87b040121f71401fafc65aed63918e7fe6ba` |
| `bg` (looks pass, no leftover `process` imports; active; full rebuild still to be run) | `d04d9afa7948b18950552af4900e33d6477ed201937e82b287dcd6cc738470f4` |

## Matched

- **Reproducibility.** Candidates `a`, `b`, `c` and `d2` came from the same generator and inputs. `d2` reproduced `c` byte for byte (same digest). The generator is deterministic on this machine.
- **Naming-only change `c` to `e`.** After replacing the new names with a placeholder, the sorted lines of all 862 module files are identical between `c` and `e` (569,261 lines each). Only identifiers and file names changed. Pages, styles, public files and `next.config.mjs` are identical.
- **Structure audit.** `npm run audit-source`: 862 files, 0 issues (unresolved imports, missing exports, default or namespace misuse, re-exports, dynamic imports, package imports, cycles). 436 import cycles exist and are inherited from the bundle; they work at runtime.
- **Bundler residue.** No `__turbopack`, `webpackChunk`, `__webpack_require__` or `module.exports` in `source/modules` or `source/pages`.
- **Tag inventory.** 9,471 intrinsic JSX tags match between the intermediate and restored trees (`check-tags`).
- **Production build** of candidate `e` passed.
- **Browser comparison** (`npm test`, original export versus `source/out`, external requests blocked): 49 landing buttons, 33 trial-screen buttons, 296 characters of trial text, multiline composer input and a four-line rich editor draft, same-origin reload, 390 x 844 dark viewport, and the 404 text all matched.
- **Clean install** worked without `../src`, first on candidate `c` (including a dev-mode edit), then again on a fresh `git clone` of the committed tree `e`: `npm ci --legacy-peer-deps` exit 0 (xlsx 0.20.3 installed from the CDN tarball), `npm run build` exit 0, digest `3c983228…`, audit 862 files and 0 issues, server started, landing page showed 49 buttons and no page errors (only `/config.json` returned 404), and the unit tests gave 26 passed, 0 failed, 4 skipped (the skipped ones need the original export).
- **Unit tests** (`npm run test-unit`): auth-header parsing, xlsx attachment text, regenerate guards (missing arguments, output inside project or input, existing directory untouched, interrupted run leaves no `verified.sha256`), tidy-stage regression fixtures (side-effect imports, shadowing, JSX tags as uses, shorthand, circular imports, hook callee, strict-mode parse), auditor fixtures, and adapter fixtures (PowerPoint, PdfWorker, Font, MathStyles).
- **Rollback rehearsal.** `git checkout a761f57 -- source/modules source/recovery.json` gave digest `5071cf96…`. Restoring the saved `e` tree gave `3c983228…` again.

## Mismatched or changed on purpose

- **auth-header.** Module 18350 in the bundle is the `auth-header` package, not `@babel/runtime/helpers/interopRequireDefault`. The old mapping silently broke `www-authenticate` parsing. Fixed in `scripts/vendors.mjs`; `auth-header ^1.0.0` added. This is a behaviour correction.
- **xlsx.** `package.json` said `^0.18.5`; the bundle contains xlsx 0.20.3 (`docs/PAYLOADS.md`, `XLSX.version`). 0.18.5 has known security advisories and 0.20.3 is not published on npm. The dependency is now the SheetJS tarball `https://cdn.sheetjs.com/xlsx-0.20.3/xlsx-0.20.3.tgz` (lockfile integrity recorded). Installing needs network access to `cdn.sheetjs.com` as well as npm.
- **Generic names.** Five generic components were renamed from usage and rendered shapes (`CoinsIcon`, `ApiKeyIcon`, `ChatBubbleIcon`, `MagicWandIcon`, `ChipIcon`) and two toggle buttons (`BackgroundModeButton`, `ThinkingEffortButton`). These names are inferred, not original.
- **Dead code removal.** `tidy` removes bare identifier statements and unused wrapper constants and private `date-fns` imports.
- **Vendor internals.** Library code in the bundle (1,140 module groups behind replaced packages) is not reproduced; real npm packages replace it.

## Unverified

- Package versions without banners: react-draggable and idb-keyval have no banners in the bundle; the manifest, lock and installed copies agree on 5.0.0 and 6.3.0 (re-measured 2026-12-21), but the original's exact versions are inferred from call shapes, not byte-compared. react-markdown 7.1.2 and katex 0.18.11 are consistent with the bundle but not byte-compared.
- Behaviour with live services: sync, billing and licence flows, streaming replies, plugins, OAuth, and account-specific screens. Not tested; never use production credentials in test profiles.
- Service worker offline behaviour. `sw.js` has an inherited `.pathname` oddity that was left as is.
- `/config.json` returns 404 in the clean build. The original is assumed to behave the same; not confirmed against a live deployment.
- Dev-mode React key warnings are inherited from the original code.
- Rolled-back tree (`a761f57`) was not rebuilt after the rehearsal; only its digest and file restore were checked.
- Splitting the largest modules by ownership was **not done** (see below).
- Other operating systems, browsers other than Chromium, and screenshot-level visual equality.

## Module ledger

`docs/MODULE-LEDGER.md` and `docs/module-ledger.csv` classify all 2,323 original module groups: 373 application, 80 vendor replaced by a package, 1,140 vendor internals behind a replaced package, 338 runtime or stub (loader stubs and tiny helpers), 114 application-reachable but not emitted (toolbox payloads, Prism grammars, and shared groups inside replaced packages, reviewed by hand), and 278 unreachable from the app entries (Next.js and React runtime).

## Toolbox payloads

`docs/PAYLOADS.md` inventories the 28 files in `source/public/payloads`: single libraries (docx 9.9.0, jszip 3.10.1, papaparse 5.4.1, xlsx 0.20.3, pdf-lib 1.17.1, jimp 1.6.0, pptxgenjs 4.0.1), bare esbuild bundles (PDF, PPTX and DOCX preview), and Python or WebAssembly toolbox sets (Pyodide, numpy, plotly, pillow, openpyxl and other wheels). They are kept as opaque sandbox assets, loaded by the app at run time. Hash and licence evidence is in the file. Whether they should count as "bundled code" to be replaced is a decision for the repo owner.

## Not done: splitting by ownership

- `ChatPage.jsx` (4,095 lines) is 856 small top-level declarations, mostly minified names such as `dC` or `h_`, shared as a hub by the chat modules. The generator already moved every named declaration of 20 lines or more into `ChatPageParts`. Splitting the remainder needs a meaning for each name.
- `ChatComposer`, `ModelResponseGenerator` and `ChatWorkspace` are each one large React component whose state is shared by closure. Splitting them means moving hooks across component boundaries, which the handoff warns against.
- `ChatUtilities` (2,255 lines) is made of storage helpers and migrations that already have their own parts.

These are documented in HANDOFF section 9 for a follow-up that can inspect each piece by hand.

## Addendum: native-code passes (regeneration `h`)

**Matched.**
- Regeneration `h` ran the full pipeline from `../src` and exited 0: `next build source`, parity (49 landing buttons, 33 trial buttons, 296 characters of trial text, multiline draft, reload restore, 390 x 844 dark viewport, 404 text), check-tree 862 module files with 0 issues, orphans clean. The live tree was then set equal to this output (same digest).
- `node scripts/check-tree.mjs source` (modules plus pages): 866 files, 0 issues. Unit tests: 46 pass.
- Named exports: 1,038 member reads were rewritten to direct named or default imports and 185 export tables removed.

- A second full run (`i`) from the same input produced the identical digest `c8a5c69a…`, so the pipeline is repeatable on this machine (single machine, same Node version).

**Not matched or changed on purpose.**
- Compared with the previous live tree, 192 module files differ (import order and local names); 77 differ in more than line order (for example a Localization export table that is converted only in `h`). The cause was not analysed file by file. Behaviour was checked only through the build and the browser parity suite.
- 52 table-member uses remain (tables passed whole, namespace-imported or computed). They are left alone on purpose.

**Unverified.**
- Only the landing page, trial screen, composer, reload, mobile viewport and 404 are compared against the original in a browser. Chat sending, storage migrations, settings panels, plugins and live services are not exercised, so the import rewrite is covered for those paths by static checks and the build only.
- Side-effect import order in a few modules differs from the previous tree; no runtime difference was observed in the exercised paths.

## Addendum: components, local names and file splits (regenerations `v` and `w`)

**Matched.**
- `v` ran the whole pipeline from `../src` and exited 0 with digest `7676f954e8572c0fa85baa2e631e59d6d215157f709c75234fb0fcbca3340f6f`. `next build source` compiled, browser parity matched (49 landing buttons, 33 trial buttons, 296 characters of trial text, multiline draft, reload restore, mobile viewport, 404), check-tree 1881 files with 0 issues, orphans 0.
- `w`, a second run from the same input, gave the same digest, an empty `diff -r` of `source/modules` and an identical `recovery.json`.
- alpha-check on the locals pass: 1,539 files compared before and after, 0 differ. It renames bindings consistently in both trees and compares the rest of the syntax, so the pass changed names only.
- Components: unit tests render the markup with `react-dom/server` before and after and compare. 10 component tests, 14 locals tests, 10 split tests; whole suite 104 of 104.

**Not matched or changed on purpose.**
- Split and components change module boundaries and file names. Behaviour is not compared beyond the exercised pages. Imports of moved exports still resolve (check-tree), but module evaluation order inside the import cycle can differ for names that are no longer in their original file; the split pass leaves exported names alone that the cycle analysis marks as used early, which is an argument, not a run-time proof.
- 3,153 locals have placeholder names because the code gave no evidence. Names of derived components come from the author's `data-element-id` values; 97 table names are my choice.

**Unverified.**
- Chat sending, storage migrations, settings panels, plugins and live services are not exercised in a browser, so these passes are covered there by static checks, alpha-check and the build only.

## Addendum: components rework (regenerations `x` and `y`, supersedes the component numbers above)

**Matched.**
- `x` and `y` ran the whole pipeline from `../src`, exited 0 and gave the same digest `4236b12f3872db36e7e295f9a370b02ec9291769df1b8d9f0eb41cbcd18584f6`. `diff -r` of `source/modules` and `cmp` of `recovery.json` between them: identical.
- check-tree: 1238 files, 0 issues. orphans strict: 0. alpha-check: 895 files, 0 differ. `next build` compiled. Browser parity matched (49 landing buttons, 33 trial buttons, 296 characters of trial text, multiline draft). Unit tests 105 of 105 (11 component tests: rendered markup before and after with sorted class tokens and attributes, spreads and name clashes skipped, shared only when used 2 or more times).
- The tree was promoted to `source/modules`; the previous tree is kept at `/home/user/modules.pre-x` (this machine only).

**Not matched or changed on purpose.**
- Class token ORDER inside `class` can differ for elements rewritten to a primitive; the SET is identical (tested on synthetic cases, and on the real tree only through the build and the exercised pages). Not compared on every screen.
- Parity covers the landing page, trial screen and composer, not the logged-in app or live services.
- Hand-chosen option names in `scripts/ui-spec.json` are mine, not the author's. 2806 elements handled, 6 skipped. About 760 one-off wrappers are gone, so most feature folders do not exist; `components/` has `ui/`, `common/` and 5 small feature folders.

## Addendum: splitting the eight largest files (regenerations `z` and `z2`)

**Matched.**
- `z` ran the whole pipeline from `../src`, exited 0 and gave digest `a172161a1dab40862be0b086e886913eb9b3b71fa04e95cb3cd0bc86eeb2fabd`. `z2`, a second run from the same input, gave the same digest and an identical tree. 1385 module files.
- check-tree 0 issues. orphans strict 0. `next build source` compiled. Browser parity matched (49 landing buttons, 33 trial buttons, 296 characters of trial text, multiline draft, reload restore, mobile viewport, 404). `npm run test-start` passed against `npm start`.
- Unit tests 121 of 121. The 16 new tests (`tests/extract.test.mjs`) bundle a fixture with esbuild and render it, or evaluate the module, before and after each pass, and compare.
- Formatted line counts (prettier), before to after: `ChatPage` 1971 to 1364, `ChatWorkspace` 2658 to 1376, `ModelResponseGenerator` 3192 to 702, `Session` 2101 to 193, `PageMetadata` 1828 to 442, `CustomModelEditor` 1701 to 406, `builtInModels` 4290 to 26, `ChatComposer` 5106 to 1836.
- The promoted tree replaced `source/modules` and `source/recovery.json`. Rollback copies are on this machine only (`/home/user/modules.pre-z`, `/home/user/recovery.pre-z.json`).

**Not matched or changed on purpose.**
- (Historical, superseded by the `ac` addendum below.) `ChatComposer` was still 1836 lines, above the 1500 target. It is one component with about 300 interdependent locals and forward references inside hook runs. Moving more would only trade file length for very wide props lists. Left unresolved on purpose.
- Evaluation of moved markup now happens in the child's render, not the parent's. Hook call order is unchanged (hooks are moved whole, in order).
- Moving module-level bindings into parts files adds parent/child imports. The largest import cycle grew from 191 to 230 files.
- Names of hooks, sections, handlers and parts are inferred by the generator, not the author's. Interfaces between a god component and its parts are wide (many props or one object parameter).
- Class members that moved are called through `impl.call(this, ...)`, so `.length` of those members changes.
- Pure-data declarations moved out of hub files evaluate when their own module evaluates.
- Private scratch `let` temporaries are redeclared inside the moved section.

**Unverified.**
- Chat sending, storage migrations, settings panels, plugins and live services are not exercised in a browser. For the moved code they are covered by the unit fixtures, the static checks and the build only.
- Cycle behaviour for module evaluation order in the larger cycle is checked only through the exercised pages.

## Addendum: ChatComposer under 1500 (regenerations `aa` to `ad`)

**Matched.**
- `ac` ran the whole pipeline from `../src`, exited 0 and gave digest `303e6abb61db5b19ee2c95210dc4d36124d2225698b021585bb6363214ee6387`. `ad`, a second run from the same input, gave the same digest. 1384 module files (1390 files in the audit).
- check-tree 0 issues. orphans strict 0. `next build source` compiled. Browser parity matched with the same figures as before (49 landing buttons, 33 trial buttons, 296 characters of trial text, multiline draft, reload restore, mobile viewport, 404). `npm run test-start` passed against `npm start`.
- Unit tests 129 of 129. New: 7 in `tests/objectify.test.mjs` (render before and after; member rewrite, residual destructure, `(0, x.f)()`, spreads only for closed receivers, no spread on a name collision) and 1 for the nested-hook guard.
- Formatted line counts (prettier): `ChatComposer` 1836 to 1359, `ChatWorkspace` 1376 to 1036. All eight files are under 1500. The other files moved by at most one line (measurement noise from new imports).

**Not matched or changed on purpose.**
- `objectify` changes how hook results are read (`x.name` at the use site). A spread passes every returned key to its receiver. The generator refuses this when the receiver has a rest parameter, reads `arguments`, has a colliding key, or would read a returned key it did not get before.
- Moved markup is evaluated in the child's render (as in `z`). The import cycle is now 234 files (230 in `z`).
- Names of the new hooks are inferred (for example `useChatComposerSelectArtifact`, `useChatComposerIsDragActive`).
- The interfaces between `ChatComposer` and its hooks are still wide.
- Regeneration `aa` showed a flaw (a chain of four wrapper hook files, each holding the next); it was fixed in `extractHooks` and `aa` was not promoted.

**Unverified.**
- Same as the `z` addendum: the logged-in app, sending a chat, storage migrations and live services are not exercised in a browser. `ChatComposer` behaviour beyond the landing and trial composer is covered by unit fixtures, static checks and the build only.

## Addendum: render helpers as components (regenerations `ae`, `af`, `ag`, `ah`)

Round 2 (`ag`, `ah`): the pass was widened (returns from any sync function, `ref` prop, `XView` name fallback). `ag` gave digest `48c7842aac5f4580e7f8e5be3ccd3e889dd9f01ea2816f5e10f239ab97d31bc4`, `ah` repeated it. 43 of 44 helpers converted. check-tree 0 issues, orphans strict 0, build, parity (49, 33, 296), `npm run test-start` and 152 of 152 unit tests passed on the promoted tree. 11 module files changed against `ae`. The round 1 figures below are historical (`ae`).

**Matched.**
- `ae` ran the whole pipeline from `../src`, exited 0 and gave digest `b4c55c697c10ea9010cd28b1e2574c129cd8c62f2c3f135da9f4d79e8a9ef0e4`. `af`, a second run from the same input, gave the same digest. 1384 module files (1390 in the audit).
- check-tree 0 issues, orphans strict 0, `next build source` compiled, browser parity matched (49 landing buttons, 33 trial buttons, 296 characters of trial text, multiline draft, reload restore, mobile viewport, 404), `npm run test-start` passed on the promoted tree.
- Unit tests 149 of 149. New: 20 in `tests/render-components.test.mjs`. Three of them render the page before and after the pass and compare the markup (props, aliased import, no-parameter helper); one more covers a returned call with an async callback. The others check that the pass refuses: a call outside a child slot, the helper passed as a value, a call in an array, `key` or `ref`, computed keys, name collisions (file, nested scope, declaring file), re-export, namespace import, a hook, `this`, a helper-level `await`, a non-object argument, and a lower-case caller.
- 37 of 44 candidate helpers became components, with 37 call sites (`<X ... />`). All eight big files are still under 1500 lines.

**Not matched or changed on purpose.**
- Each converted helper now has its own render, so its markup is produced one level deeper (a new component boundary). The markup is the same in the exercised pages and the fixtures.
- 7 exported `render*` functions stay (6 with a use that is not a plain child call, 1 re-exported) and the 4 local `render*` props are untouched.
- Prop names are the neutral ones the helpers already had (for example `$`, `_`, `H`); they were not renamed.

**Unverified.**
- The logged-in app, sending a chat, storage migrations and live services are not exercised in a browser. The converted components on those screens are covered by the fixtures, static checks and the build only.

## Addendum: last open items (regenerations `ai`, `aj`, `ak`, `al`)

`ak` gave digest `94ffc7348d2afb39403e1e42db5a43c1cb49246ba5efa3041cfb8b073af92e02`; `al`, a second run from the same input, gave the same digest. `ai` (first objectify round only, 44 of 44 helpers, digest `3f7af2de5aba2a6d62a2a0e8620326db5d814771e083c2e31057259e37abb9eb`) also verified but was superseded. `aj` failed parity and was discarded (see below).

**Matched.**
- `ak` ran the whole pipeline from `../src`. On the promoted tree: check-tree 0 issues (1391 audit files), orphans strict 0, `next build source` compiled, browser parity matched (49 landing buttons, 33 trial buttons, 296 characters of trial text, multiline draft), `npm run test-start` passed, 163 of 163 unit tests passed. `diff -r` of `ak` and `al` module trees is empty.
- 44 of 44 render helpers are components (47 call sites). Fallback placeholder renames 3153 to 3036.
- `ChatComposer` 1359 to 1189 lines, `ChatWorkspace` 1036 to 922. ChatPage 1364 (an export hub).
- Tests added: 5 in `tests/locals.test.mjs` (call-site naming), 1 in `tests/extract.test.mjs` (name collision). The collision test fails when the fix is removed (checked).

**Not matched or changed on purpose.**
- `aj` failed parity with a runtime error (`Cannot read properties of undefined (reading 'allPlugins')`): a new hook file overwrote an existing one of the same name. Real generator bug, fixed in `extractFile` and tested. It shows that the parity run is the only check that catches this kind of fault; the import and tree checks passed on `aj`.
- `history.replaceState` (13 uses, 8 files) kept. 4 local `render*` render props kept.
- Hook parameter objects are still wide; only the hub's destructures got narrower. Import cycle 236 files (was 234). Names are inferred.

**Unverified.**
- Logged-in app, sending chats, storage migrations, billing, licence flows and live services are not exercised. Behaviour of the moved `ChatComposer` and `ChatWorkspace` code beyond the landing and trial composer is covered only by the build, the fixtures and the parity run.

## Addendum: merging repeated markup, with class order kept (regenerations `ap` and `aq`)

Request: one component with different parameters for look-alike markup (for example the `@container` grid in `ModelSettingsDialog` and the `@[600px]` grid in `Memories`), across all files and any pattern, with class order kept.

What changed (generator, not hand edits, so regeneration keeps it): `scripts/components.mjs` covers each element's class tokens only with option runs that are contiguous and in the option's own order, and checks the rendered string equals the original; `ui/ordered.js` joins props in call order; `Stack` and `Text` gained about 110 option groups (responsive container and grid, spacing, borders, sizing, text styles); `scripts/svg-icons.mjs` shares the svg and stroked-path boilerplate (`SvgIcon` 250, `StrokePath` 205); a tag plus class used 2 or more times becomes a named shared component that keeps each call's own `data-element-id` and props (150 files in `components/common`, names in `scripts/components.json`); `scripts/survey.mjs` repeats the counts.

Results: the active tree is regeneration `ap`, digest `77d0bb8e6be8d6078c6a24466f807943c5e6364ad76eb5e522422fa791cb89b1`; a second run, `aq`, gave the same digest. Build, audit (0 issues), orphans (0), parity (49 33 296, landing controls matched), startup test and 175 unit tests pass. Rollbacks kept outside the project: `modules.pre-ap` and `recovery.pre-ap.json`.

Deviations (full list and the hand-review list in `docs/COMPONENT-SURVEY.md`): elements whose option tokens are interleaved stay plain rather than being reordered (about 365 buttons); dynamic `className` (915), spread elements, plain `svg` and `path` with `fill="currentColor"` stay inline; 93 two-use shapes are not named yet. Not verified: pixel identity of licensed app screens.


## 19. Stale utility names and self-calling wrappers (regenerations `ar`, `as`)

Results: the active tree is regeneration `ar`, digest `3c259c6729ab35b461d55dbb064edc4a7d0c9f3e10e7bdcacd086a65931e5d36`; a second run, `as`, gave the same digest and an identical module tree. On the promoted tree: unit tests 202 of 202, audit-source 1518 files and 0 issues (new contract and self-call gates included), orphans 0, utility audit 31 entries, 146 table keys, 0 stale, `next build source` exit 0, parity matched (49 33 296), `npm run test-start` no page errors, `npm run test-send -- source/out ../src` passed with identical request payloads (Authorization header, roles system and user, last user message, model id, stream, reply shown). The previous tree `ap` failed the send test (stack overflow). Rollbacks outside the project: `modules.pre-ar` and `recovery.pre-ar.json`.

Not verified at runtime: file upload and cloud blob deletion (need a signed-in cloud account and licence state); they are covered only by the static contract gate. See HANDOFF section 19.

## 20. CommonJS wrappers, minifier literals and a steadier appearance check (regenerations `au`, `av`)

Results: the active tree is regeneration `av`, digest `dad0e05b4cb8b14e7f2ebf185d70c8259c6e8c5f46184b861a0641a324b8e773`; regeneration `au` gave the same digest. On the promoted tree: unit tests 219 of 219, audit-source 1483 files and 0 issues, orphans 0, utility audit 31 entries, 146 table keys, 0 contract errors, `next build source` exit 0, parity matched (49 33 296, appearance entries 2701 417 2636) on the second of two runs, `npm run test-start` no page errors, `npm run test-send -- source/out ../src` passed with identical request payloads. The first parity run on the promoted tree failed once on the landing look: a `textarea` box at 530,0,750,24 appeared in the rebuilt page at element 322 of 2521 and not at that spot in the original. This looks like the hidden measuring textarea used by the auto-growing input, caught at a different moment; it is recorded as an open timing flake, not fixed. Rollbacks outside the project: `modules.pre-av` and `recovery.pre-av.json`.

See HANDOFF section 20 and docs/COMPONENT-SURVEY.md (repeated shapes after `au`).

## 21. Shared field shapes, JSX runtime leftovers, package namespace calls and the measuring textarea (regenerations `aw`, `ax` and `ay`)

New passes, in pipeline order after `render-components`:

- `scripts/shapes.mjs` merges the four repeated shapes listed in the last survey into shared components in `components/common/`: `FieldHeading` (9 uses), `RequiredLabel` (5), `CaptionedHeading` (5) and `SortIndicator` (4), across 12 files. The rendered markup and class strings are unchanged. Tests: `tests/shapes.test.mjs`.
- `scripts/jsx-runtime.mjs` reverses what the bundler left of the JSX runtime:
  - 305 `<ReactJsxRuntime.Fragment>` tags without attributes become `<>`.
  - 16 direct `jsx()`/`jsxs()` calls become JSX elements, with their keys kept.
  - An element type chosen at run time is stored in a capitalised constant just before the statement (`Tag`, `Icon`, `StandardIcon`). This is done only when every name it uses resolves the same there and is never reassigned. 6 such types. An expression-bodied arrow gets a block body when that is needed.
  - The runtime import stays as a bare import, so the load order is kept.
  - Tests: `tests/jsx-runtime.test.mjs`.
- `scripts/ns-calls.mjs` turns 99 `(0, Package.member)(...)` calls on package namespaces (classnames, lodash helpers, next/dynamic, next/router, react, react-dom, crypto-js, md5, object-sizeof, fast-json-stable-stringify) into normal imports. An existing import is reused when there is one. A namespace that is no longer used becomes a bare import.
  - 31 stale `loadableGenerated: { modules: [ids] }` options on `dynamic()` are removed; they named module ids of the original bundle. The prerendered page keeps the same preload and script tags (1 and 40).
  - Tests: `tests/ns-calls.test.mjs`.
- Not done: the same call form on the project's own modules (for example `SiteLocaleAndPathUtilities.getLocalizedPath`, `LinguiReact.z`). Their default exports are object literals whose members are not exported one by one, and some members are `function`s that may use `this`, so a rewrite needs export changes across modules. Left as indirect calls.

Appearance check: the hidden textarea that the auto-growing input appends to `<body>` to measure text (react-textarea-autosize, visibility hidden, z-index -1000) is now read last on both sides. The flake recorded in section 20 came from its position among body-level nodes changing with timing. Regeneration `aw` hit it again, at the same element 322. Its box and styles are still compared strictly; only its place in the order is normalised. After the change, parity on `aw` matched.

Component survey: see `docs/COMPONENT-SURVEY.md`, "Regeneration aw (promoted as ax)". The remaining repeated shapes appear only twice each and are left inline.

Results: the active tree is regeneration `ax`, digest `64c73cb5366743f91bcec7c1584d5cd625fc411e00bef687a71bd4f93dfe118a`; regeneration `ay` gave the same digest, and the promoted tree digests to the same value. Regeneration `aw` stopped at the appearance check on the measuring textarea described above; after the fix its parity run matched, and it was not promoted. On the promoted tree: unit tests 247 of 247, audit-source 1487 files and 0 issues, orphans 0 (1487 modules), utility audit 31 entries, 146 table keys, 0 contract errors, `next build source` exit 0, `npm run test-start` (with `npm start` running) no page errors, `npm run test-send -- source/out ../src` passed with identical request payloads, and parity matched (49 33 296, appearance entries 2701 417 2636) on the second and third of three runs. The prerendered page keeps the same preload and script tags as `av` (1 and 40). The first parity run on the promoted tree failed once on the mobile dark look: at element 283 of 2457, a 390-pixel-wide block at y 440 was 102 tall in the original and 56 tall in the rebuilt page, with every following element in the same place. It did not repeat in the next two runs or in the `ax` and `ay` candidate runs, so it is recorded as an open timing flake, not fixed and not explained. Rollbacks outside the project: `modules.pre-ax` and `recovery.pre-ax.json`.

## 22. Reusable components, native imports, readable names (regenerations `ba`, `bb`, `bc`, `be`, `bf`)

| Pass | What it reverses | Result |
|---|---|---|
| `local-calls.mjs` | `(0, Api.member)(x)` on our own modules, when the member provably never reads `this` | 26 calls |
| `presets.mjs` | Recurring option sets of `Text`, `Stack`, `Button` and the other primitives become named components (`Row`, `Column`, `Heading`, `Paragraph`, `ActionButton`, `SelectField` and others) | 383 files; `Text` 1066 to 505 uses, `Stack` 2299 to 1139, `Button` 399 to 187 |
| `class-components.mjs` | Elements styled by one shared class constant become `FormLabel`, `MutedText`, `InlineLink`, `ErrorNotice` and others | 30 files |
| `blocks.mjs` | Repeated blocks of markup become 24 components with parameters in `components/blocks/` (`BackButton`, `OrDivider`, `HintedField`, `WarningAlert` and others) | 44 files |
| `import-tables.mjs` | The bundler's export tables (`const X = { z: Package["useLingui"] }`) become plain imports | 306 files |
| `bundled-packages.mjs` | npm packages compiled into app files (uuid, jose, use-exit-intent and others) go back to the published package | 14 files removed |
| `idioms.mjs` | Minifier shorthand: `a && b();` statements, swapped comparisons, `typeof` tricks, comma sequences, `React.useState` | 996 files, 1149 `if` statements, 2212 hook imports |
| `give-names.mjs` | Stand-in names (`value3`, `callback`, `flag2`) and minified props; hand choices in `scripts/hand-names.json` | 6595 variables renamed; the rest go to `hand-locals.mjs` |
| `shared-helpers.mjs` | Private copies of the class joiner become `joinClassNames`; hand-inlined icons become the `@heroicons/react` icon with the same path | 18 joiners, 4 icons |
| `message-comments.mjs` | Writes the English text beside every translation id, as a comment | 500 files, 5221 messages |
| `hand-locals.mjs` | Runs after the other naming passes. Names chosen by reading each file, in `scripts/hand-locals.json`; setters, call results and list entries follow the name they belong to | 2424 names chosen (2053 in `locals`, 371 in `more`), 1056 followed, 10 generic names left on purpose |
| `looks.mjs` | Runs last. Long class lists and raw Headless UI menus, popovers, inputs and rows become components whose props say what the classes were for (names in `scripts/looks-table.mjs`) | 429 files; elements outside `components/ui` with 5 or more classes 1468 to 605 |

Checked on this tree (`bg`, 2026-12-25, Linux sandbox, Node 24): unit tests 306 of 306 (six are skipped unless the original export is at `../src`), `check-tree` (1542 files, 0 issues), `orphans --strict` 0, `next build`, `npm test` (appearance entries 2701, 417, 2636), the mocked send-message check, `test-start` with the server running, and 2851 class combinations compared before and after the looks pass with 0 differences. Applying the looks pass again to the same input gives the same digest.

Not run on this tree: the full rebuild from the original export, and the signed-in comparison (`npm run test-account`). The signed-in comparison was clean on the first version of this round (39 screens, 22258 elements, 23 requests; and 12 screens, 6728 elements, 8 requests; 0 differences in both). The second looks round and the `process` import fix came after it.

**Long commands go to the owner.** The full rebuild (13 minutes or more) and `npm run test-account` (about 14 minutes) are not run in the sandbox. Hand over the command and the expected output; the owner runs it and reports back.

`ba` was rebuilt from the original export on macOS (Node 22.23.5) by the owner: every check passed and the digest was the same as in the sandbox. For `be`, `bf` and `bg` that full rebuild has not been run.

Second naming round (2026-12-25, `bf`): the remaining generic names were read in context and named in the `more` table of `scripts/hand-locals.json` (182 files). It runs after `locals`, and its places (`value#2`) count what `locals` leaves. Only names changed: the pass compares the code before and after and stops on any other difference. Less certain names, inferred from little context: `isAppDialogOpen`, `recordPromptUse`, `isRequestPending`, `lastLicenseReminderAt`, the `pluginID` in `ChatComposer` and the `tag` in the training examples. A formatting check on the 89 multi-line objects that contain a renamed variable found none that a rebuild would be expected to lay out differently.

Not verified: live AI providers, real cloud sync, licence activation and payments. Screens behind a login are only compared with a made-up account and fixed answers. Names are inferred, and 10 local variables (in 9 files, named `value` or `handler`) keep that name because it is accurate there or is the real prop name. The previous record said 406 in 199 files; a recount before this round found 380 in 189, and the difference is not explained.

## Tree `bh` (2026-12-25)

Digest `2ddd547c37bcd26a1c3e7888386ec37841c894956009744ed7ef9be567db6779`. Unit tests 317 of 317, `check-tree` 2220 files and 0 issues, orphans 0, build, `npm test` (2701, 417, 2636 on both sides), `test-send` and `test-start` passed in the Linux sandbox (Node 24). A clean unpack with `npm ci` also built and had this digest. The full rebuild and `npm run test-account` have not been run on it.

## After the baseline: feature folders and import loops (2026-12-25)

Digest `deb07efefbbc4346100550638c7f5706fa7a2c2c7c26fc1d1df6c8c5b058b06d`. Unit tests 337 of 337, `audit-source` 2196 files and 0 issues, orphans 0, `check-architecture` (1 import loop of 7 files, widest call 246 props), build, `npm test` (2701, 417, 2636 on both sides), `test-send`, `test-models` and `test-start` passed in the Linux sandbox (Node 24). `source/` is maintained by hand from the tag `recovery-baseline` on, so this digest cannot be reproduced with `npm run recover`. Not run: `test-account`, `recover`.

## Composer, feature UI folders, import rules, grouped props (2026-12-25)

Digest `0729874aba3f06dd26ad75c803d468983c8df4fcd007d5df189b45c82581010e`. Unit tests 341 of 341, `audit-source` 2190 files and 0 issues, orphans 0, `check-architecture` (0 import rule violations, 1 loop of 7 files, widest call 73 props), build, `npm test` (2701, 417, 2636 on both sides), `test-send`, `test-models` and `test-start` passed in the Linux sandbox (Node 24). `test-messages` passed five times in a row after one earlier run that did not finish with a match; its cause is unknown. Not run: `test-account`, `recover`.

## Types, smaller screens, no import loops or exceptions (2026-12-25)

Digest `fbef5a47c2c10300cc95ad900bfe0c857134b057a08e8adfb0b46df6e20e7635`. Run on this tree: `typecheck`, `audit-source` 2225 files and 0 issues, orphans 0, `check-architecture` (0 import rule violations and no exceptions, 0 loops, widest call 62 props). Not run on this tree: build, unit tests, every browser comparison, `recover`. They go to the owner with `tpm-rebuild-12.zip`. Results from earlier states of this round, and what they do not cover, are in HANDOFF section 24.

## Provider list dot, button sweep (2026-12-25)

Digest `a78ee6d2134feb6dd18449361f78367de11e786fc2e658eed443075cc8bb5bdf`. Run on this tree: `typecheck`, `audit-source` 2225 files and 0 issues, orphans 0, `check-architecture` (0 violations, 0 loops), `check-props` 0 lost props (on the tree before it finds the two faults that were fixed). Short sweep cases ran against an older build only. Not run on this tree: build, unit tests, the full browser comparisons, `recover`. They go to the owner with `tpm-rebuild-14.zip`. Causes of the owner's 21 differences are in HANDOFF section 24.

## Welcome dialog in the tests (2026-12-25)

Same digest as above: only `scripts/` and documents changed. The owner's run of `tpm-rebuild-14.zip` had 9 differences, all from the welcome dialog staying open in one app; `plugins-switch-disabled` matched. After the fix, 14 short sweep cases match and `test-send` passed, on a build from before the dot fix. The full runs go to the owner with `tpm-rebuild-15.zip`. Cause and details are in HANDOFF section 24.

The owner then ran all tests on `tpm-rebuild-15.zip`, the button sweep included, and reported that they passed.

## Components and names (2026-12-25)

Digest `a4ef5c5153fbffd117be21288140e856cffec0f9f5df34f6f0374f225e56f85c`. Run on this tree: `typecheck`, `audit-source` 2618 files and 0 issues, orphans 0, `check-architecture` (0 violations, 0 loops, widest call 62 props), `check-calls` 45272 names and 0 lost, `check-props` 38190 props and 0 lost, `check-missing-props` 3296 components and 0 missing (154 known optional), and the home page code bundled and loaded once without a browser. Not run on this tree: build, unit tests, every browser comparison, `recover`. They go to the owner with `tpm-rebuild-16.zip`. The passed results above belong to the previous digest.

The owner then ran all tests on `tpm-rebuild-16.zip` with `tpm-test-update-17.zip` and reported that they passed.

## Large functions and icons (2026-12-25)

Digest `04c0e53e3b09867769373d42f7d434fa32b1e9d055d2ba9151cfa52c0bf13fd2`. Run on this tree: `typecheck`, `audit-source` 2652 files and 0 issues, orphans 0, `check-architecture`, `check-calls` 46046 names and 0 lost, `check-props` 38374 props and 0 lost, `check-missing-props` 0 missing, six unit test files. Old against new code: sync 22 scenarios, Claude 37, OpenAI chat 38, OpenAI Responses 54, Gemini 48, data import 16, 74 icons drawn; 0 differences. Not run: build, the full unit tests, every browser test.

The owner then ran all tests on `tpm-rebuild-18.zip` and reported that they passed. In the sweep 60 of 61 buttons matched directly and 1 when it was checked again.

## Repeated markup, screens and the plugin runner (2026-12-26)

Digest `e04cf09ec7e7894a286d3653612d8dc46396d72fd5d344249ff61c5319152b58`. Run on this tree: `typecheck`, `audit-source` 2818 files and 0 issues, orphans 0, `check-architecture`, `check-calls` 46257 names and 0 lost, `check-props` 38385 props and 0 lost, `check-missing-props` 3381 components and 0 missing, the unit test files one by one (no failures; tests that read the build used an older one). Old against new code: Gemini 20,000 random conversations, Claude 37 scenarios, model capability tests 3,000 random setups, plugin runner 20,000 random runs, sync 22 scenarios early in the round; 0 differences. Not run: build, every browser comparison, `recover`. They go to the owner with `tpm-rebuild-19.zip`.

## Large functions, names and a passkey bug (2026-12-26)

Digest `2c8a7df1d2a4ef5084d29c3ea7d795bdcf03df758e7e06281b16981ef8470587`. Run on this tree: `typecheck`, `audit-source` 2876 files and 0 issues, orphans 0, `check-architecture`, `check-calls` 46530 names and 0 lost, `check-props` 38520 props and 0 lost, `check-missing-props` 3414 components and 0 missing. Builds, unit tests and browser tests were not run.

Fixed: creating a passkey and passkey autofill called each other's library function. Found by reading the code while renaming; confirmed against the original export. No test covers it.

### Test fixes after the owner's run of update 19

- `npm test` failed on the landing page because of how one CSS variable is written. The original has `'Inter', 'Inter Fallback'`, the built stylesheet `"Inter","Inter Fallback"`. The browser reports a custom property as typed, so every element that inherits it hashed differently. Swapping only the quotes on the original page changed every element in the same way. `scripts/appearance.mjs` now compares custom properties without regard to quote style and spacing; every other property is still compared strictly.
- `npm run test-start` failed because no app was running. It now starts the app itself when port 3000 is free, and stops it afterwards. Passed here on an older build.
- Development server compared with the original (not a build): chat 415 of 415 elements equal, dark phone 2,637 elements with only the random sparkles different, landing 2,519 elements with only the sparkles and two moving demo cards different. Development mode uses random numbers of its own and starts later, which moves those. The full `npm test` on a build is still to be run by the owner.

The owner then ran `npm run test-all` on `tpm-rebuild-21.zip` and reported that every test passed.

## Plain logic in TypeScript (2026-12-26)

Digest `64799c4f45b085032fc5f37673ef4bf290853e391a667d815cf4b81d6057817a`. Run on this tree: `typecheck` 0 errors, `audit-source` 2876 files and 0 issues, orphans 0, `check-architecture`, `check-calls` 46530 names and 0 lost, `check-props` 38520 props and 0 lost, `check-missing-props` 0 missing. Running code compared with update 21: 708 files the same, 37 different, listed in HANDOFF section 24. The development server returned the start page (200) without compile errors. Not run: `build` and the whole `test-unit`. `test-all` was started by mistake against an older build and stopped; it says nothing about this tree.

## Class strings become components (2026-12-26)

Digest `ea9635cf432608fe8192a734f80d29c7299e2dff0661833737fc0289c6aa9b3d`. Owner's run of `tpm-rebuild-22.zip`: built; 8 of 9 test commands passed; `test-unit` failed on one orphan test, fixed here. Run on this tree: the static checks listed in section 24 of HANDOFF.md, `typecheck` 0 errors, nine unit test files. Rendered 776 of the 949 changed components with unchanged props, before (`tpm-rebuild-22.zip`) and after, with generated props: 14879 renderings, 0 differences; a changed class put in on purpose was reported. Not run: `build`, the full unit tests, every browser comparison.

## Fixes after the owner's run of update 23 (2026-12-26)

Digest `5df713fba3f86c610de5350cca25a3939ac3d046ea7fbd1a13f0e21d3c4ec647`. Owner's run of `tpm-rebuild-23.zip`: built; 6 of 9 test commands passed. `test` failed on the landing page (5 zero-size elements), `test-editors` and the sweep on the New chat button (2 and 61 differences). Causes and fixes are in section 24 of HANDOFF.md. Run on this tree: the static checks and `typecheck` (0 errors); one pass of the changed `scripts/parity.mjs` over the original site only (54 seconds, 2701, 417 and 2636 entries, the same counts as in earlier runs); the wider drawing check described in section 24. Three unit test files passed (orphans, looks, model selection). Not run: `build`, the other unit tests, every comparison of the rebuilt site in a browser.

## Components in TypeScript (2026-12-27)

Digest `c7942cf39ef26882904b1ce6f50752f46637f5ba3872e3b4229dc2b60bdb12c8`. Owner's run of `tpm-rebuild-24.zip`: built, all 9 test commands passed. On `tpm-rebuild-25.zip`, here: `typecheck` 0 errors, `test-unit` 342 of 342, the static checks 0 issues, and 2911 of 2930 files equal to update 24 once the types are removed. The build and the browser tests have not been run on it yet.

## Small files merged, and three fixes (2026-12-29)

Digest `c099fa1f5951f3d0df1bd696f415995f1f9ebb3e80bcda64f06258eb2807249e`. Owner's run of `tpm-rebuild-25.zip`: built, all 9 test commands passed. On `tpm-rebuild-26.zip`, here: `typecheck` 0 errors, `test-unit` 342 of 342, the static checks 0 issues. The merge kept all 6,329 top-level statements; the typing after it changed no running code (2,689 files compared, 0 different). Three mistakes of the rebuild were found by the type checker and fixed after comparing with the original: "Use prompt" on the Prompts page, the chat name in the browser tab, and the licence key dialog. Not run here: the build and the browser tests. No test covers the three fixes.

## Styles in place, readable texts (2026-12-29)

Digest `6ed5a9395695560036f62e30ae15ca399260e28ed464fafd661ade87a794ce65`. Owner's run of `tpm-rebuild-26.zip`: built, all test commands passed. On `tpm-rebuild-27.zip`, here: `typecheck` 0 errors, `test-unit` 342 of 342, the static checks 0 issues. 1,489 components drawn before and after: 36 still differ, 26 of them because their props changed on purpose, the others looked at one by one (made-up values, or the same menu position written shorter).
