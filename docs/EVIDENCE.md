# Reconstruction evidence record (2026-12-21)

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
| Regeneration `s` (828 hand names and 84 icon names, statements, jsx-natural; **active**; `t` repeated it, trees identical) | `dddc5b91ccb17da973395acc29f8c91cdc729951d89e0870722f8f67527c9d41` |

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
