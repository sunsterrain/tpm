# TypingMind client reconstruction — remaining work after candidate `e`

**Decision: keep `e` as the reference. Reconcile this checkout before changing the generator or splitting more files.** The recovered app is already a standalone Next.js client. The biggest remaining risks are silent behavior differences, incomplete dependency evidence, and losing uncommitted recovery work. Re-extracting every chunk or renaming every short identifier would not resolve those risks.

**Review basis.** Original export `../src`, Next build `FyICPhe88Xy1iSb6TIEv7`; [current handoff §11](HANDOFF.md#11-plan-execution-record-2026-12-21-evening), [evidence record](docs/EVIDENCE.md), [module ledger](docs/MODULE-LEDGER.md), [2,323-row CSV](docs/module-ledger.csv), [payload inventory](docs/PAYLOADS.md), active source, package files, recovery scripts and tests. This revision supersedes the `c`-era instructions. The session is dated 2026-12-20, while the supplied Linux records say 2026-12-21. Identify snapshots by digest and revision, not by the apparent order of dates.

**Evidence convention:** “observed” means read or computed locally during this review; “reported” means a prior run recorded in the handoff or docs. No install, regeneration, promotion, build, browser suite or unit suite was run for this documentation update. The commands below are for a future implementation session.

## 1. What changed and what can be closed

| Workstream | Evidence now available | Remaining qualification |
|---|---|---|
| Independent application | Next 16.4.6 and React/React DOM 19.2.3; editable Pages Router, no legacy assembly step. A fresh independent `e` install, build, audit, startup and landing smoke test are reported. | Do not repeat as a discovery task. Revalidate from the actual revision to be released. The working directory is not a clean copy of that revision. |
| Generation | `d2` reportedly reproduced `c` byte-for-byte. The `c` → `e` comparison found a naming-only change after normalization. Staging guards, source hashing, import checks and tag comparison exist. | This proves neither two independent runs of the final `e` generator nor semantic equivalence after future edits. Sorted lines can hide ordering changes. |
| Structure and naming | [recovery.json](source/recovery.json) records 362 groups, 117 package/adapter entries, 15,042 rename operations, 450 parts, 40 catalogs and zero unresolved entries. The earlier 16 `ChatPageView#` entries and the seven later icon/toggle names are superseded in the reachable tree. | These are generator counters, not numbers of independently verified names. Old files still exist locally; see §2. Do not rename their replacements a second time. |
| Source checks | Prior `e` audit: 862 files, zero issues; 9,471 intrinsic JSX tags preserved. Audit now handles more default, namespace, re-export, dynamic and package import cases. `tidy` tests cover unused bindings, JSX, shadowing, cycles and side effects. | The reported 445 DFS back-edges are not 445 proven-safe cycles. The default audit root is `source/modules`, not all pages and runtime contracts. |
| Behavioral baseline | Reported Chromium comparison: 49 landing buttons, 33 trial buttons, 296 characters of trial text, multiline input, four-line rich editor draft, reload, 390 × 844 dark viewport and 404 text. `startup.mjs` now honors `PORT`. | These are reference observations, not universal expected values for all locales, devices or A/B variants. Several checks compare two outcomes without requiring success. |
| Dependencies and fixtures | `auth-header` mapping fixed; SheetJS 0.20.3 tarball pinned; six unit-test files, 30 cases. `e` independent clone reports 26 passed and four skipped because the reference export was absent. PowerPoint, font, PDF worker and math fixtures exist. | Run the reference-dependent checks in a paired environment. Neither package unit tests nor worker existence prove integration parity. |
| Inventory and rollback | Ledger and payload documents exist. A rollback and restore were reportedly checked by digest. | Complete the per-entry evidence and actually build/start the rollback tree in a disposable rehearsal. |

## 2. P0 — Reconcile this workspace and protect the work

### 2.1 Explain the digest before editing

The following are **local measurements**. The [digest script](scripts/digest.mjs) hashes modules, pages, public files, styles, Next config and recovery metadata, ignoring `.DS_Store`. It does **not** authenticate the generator, tests, dependency lock, original export or installed packages.

| Snapshot | SHA-256 |
|---|---|
| Local `node scripts/digest.mjs source` | `e4f0a2abd5520e817ef23b98b24132b31176f696b7e462d5481caeefd5165fd9` |
| Same calculation excluding only 35 unreferenced JS/JSX files in memory | `3c983228af90969b235465341eb78c40450c743c73ed5981f668a39aa2583b1c` |
| Recorded `e` | `3c983228af90969b235465341eb78c40450c743c73ed5981f668a39aa2583b1c` |
| Historical `c` / `d2` | `c9cbd46875b4e63661e549df8378f4b16a49cb592bb76449272e294a3b417bd4` |

The local tree has **897** JS/JSX files under `source/modules`. A Babel walk from the four files under `source/pages` followed relative static imports, re-exports and literal dynamic imports. It visited **866 files: 4 pages + 862 modules**, with no unresolved literal local targets. The other 35 explain the entire source digest difference. The walk does not prove absence of computed paths, script references or valuable unmerged edits.

| Candidates for comparison, not a deletion list | Count |
|---|---:|
| `ChatPageView{2,3,6,9,18,20,21,22,23,27,29,33,36,37,40,41}.jsx` | 16 |
| `AppProvidersView2`, `Lazymodule128536`, `SettingsPanelView2`, `OpenAISpeechPlayer2` | 4 |
| `readMIGRATEBLOB`, `readMIGRATECHATREMOVEAGENT`, `readMIGRATEMESSAGEANNOTATIONS`, `readMIGRATEOPENROUTERUNUSEDIMAGES`, `readUseFolderList2`, `readUseProviderSettings`, `readUseStateUpdateHistory`, `readUseUserInstalledModelIDs` | 8 |
| `AgentsView3`, `ToggleThinkingButtonView`, `ToggleThinkingButtonView2`, `WidthHeightView`, `WidthHeightView3`, `WidthHeightView6`, `WidthHeightView7` | 7 |

1. Snapshot the entire worktree, including untracked files, before cleanup. Local `HEAD` at review was `8800c46`; `git ls-files docs tests` returned no tracked paths. Updated scripts, seven replacement JSX files, tests and evidence are among untracked files; other changes are in tracked files. Do not assume the recorded Linux commit or `/home/user/backup` exists here. Do not use `git clean`, reset, or promote by copying over an old module directory.
2. Save the exact relative-path list from a fresh walk, including computed-loader and manifest checks. Compare each unmatched file against the intended replacement in `roles.json`, `source/recovery.json`, imports and Git history. For the migration group, compare schema keys and execution order, not just names. Preserve intentional edits in generator inputs or manual adapters. Quarantine reviewed superseded files **outside** the build tree in a disposable copy first; do not add a blanket exclusion to `digest.mjs`.
3. Recalculate the unfiltered standard digest on that copy. Require the recorded `e` value, or a reviewed per-file explanation. Add a report-only orphan check to prevent future overlay promotions. Do not freeze the number 862 forever: approved new features change it.
4. Review and version the intended sources, generator inputs, adapters, docs, tests and lockfile together. Exclude caches, credentials, local work logs and split archives unless explicitly needed. Record the actual revision and independent checksums for the reference export, package lock and generator inputs.

### 2.2 Repair the test environment, not the recorded history

Observed in this checkout: the lock resolves `auth-header` 1.0.0 and `xlsx` 0.20.3, but the local `node_modules` lacked `auth-header` and contained `xlsx` 0.18.5. The generator copies installed packages into staging. A candidate built from this installation is not a valid reproduction. Do not change the lock back to the stale versions.

- In a **fresh disposable checkout** of the reviewed files use Node 22 (reported Linux 22.22.0), record npm and Chromium versions, and run `npm ci --legacy-peer-deps`. Allow the pinned SheetJS CDN as well as npm or use a verified cache. Check the tarball integrity and actual installed versions; do not silently substitute the registry package. Install Playwright Chromium for browser runs.
- Keep two lanes: **paired**, with the immutable export at `../src`, and **standalone**, with neither `../src` nor `legacy-wrapper/` nor copied `node_modules`. Paired runs require the full unit set and differential browser checks. Standalone must install/build/start and run all independent tests. Record each reference-dependent skip by name; do not label a skip a pass.
- Record Git revision, dirty state, source digest, lock digest, Node/npm, OS, browser, build ID, fixture version and command outcomes in [EVIDENCE.md](docs/EVIDENCE.md) during later implementation. Distinguish local results from the Linux record.

**Exit:** the 35 extras are explained and preserved or reviewed away, the active snapshot is reproducible from versioned files, and installed dependencies match the lock before any comparison.

## 3. P0 — Make the current evidence repeatable

### 3.1 Run the corrected pipeline twice, not the old flat extractor

Run the following **from `next-app/` in the clean paired lane**, after §2. Budget for the documented 6.5 GB recovery heap, space for copied dependencies and two generated trees. Run sequentially. Never use obsolete `pass1` or call the intermediate writer directly on active modules.

```sh
npm run audit-source
npm run test-unit
npm run build
npm test
RUN=$(mktemp -d)
npm run recover -- --input ../src --output "$RUN/a"
npm run recover -- --input ../src --output "$RUN/b"
```

- Stop on any failure. Read [regenerate.mjs](scripts/regenerate.mjs) for the exact output layout. Use distinct, nonexistent destinations outside the project and export. Recompute each printed candidate source digest with `node scripts/digest.mjs <candidate-source-directory>` and compare **both** to their `verified.sha256`, each other, and `e`. Compare path lists, diffs, binding maps, pages, public payloads and styles as well. Ignore only the documented OS metadata. Never compare generated `.next` caches as source.
- `regenerate.mjs` runs generation, tag comparison, tree audit, build and parity. Its marker does not certify a clean install, unit tests, full startup suite, live integrations, or two-run repeatability. Require unit and startup checks on the exact candidate in a release runner, or add them before issuance and include the completed gate set in a versioned manifest. Detect a changed lock, generator or test set even if the source digest is unchanged.
- Extend the existing destination/interruption tests with symlinked parents, source aliases, case-insensitive paths, an interruption after conversion, and forced audit/build/parity failure. Require no success marker, no writes to the active tree or reference and no overwriting an existing output. Check metadata exclusions agree in both digest implementations.
- Cover macOS and Linux path handling, especially case-only names, spaces and copied dependencies. If the two reviewed runs differ, compare stage-by-stage output from `map` → `recover` → `adjust` → `restore` → `views` → `simplify` → `tidy`. Fix the first divergent stage, not the final files.

### 3.2 Make smoke tests assert actual behavior

- [parity.mjs](scripts/parity.mjs) currently converts a dark-mode timeout to `false`. Equality can pass when both sides fail. Assert `darkApplied`, actual dark styling, input visibility and viewport fit independently. Check the full multiline composer value and the editor’s exact four-line content. Establish what the original intentionally restores after reload; assert that contract on each side, including intentional clearing, rather than accepting two empty drafts.
- Replace timing-only readiness with observable conditions: chat store loaded, transition finished, editor synchronized and draft persisted. Preserve deterministic first-run state; exercise both landing variants separately. Report hydration warnings, page errors, unexpected failed local resources, service-worker errors and unexpected console errors. Keep a narrowly documented exception list with owners.
- Check `/404.html` content and an actual nonexistent route separately. A static file can legitimately return 200. Compare missing-route status, body, asset URLs and client navigation. Reproduce the recorded `/config.json` 404 on the reference server and with valid/malformed fixture configurations before choosing fallback behavior.
- [startup.mjs](scripts/startup.mjs) now accepts `PORT` and checks both local hostnames. Test default and custom ports, exact 307 with redirects disabled, retained pathname/query, unsupported Host rejection, invalid/occupied ports, root delegation where supported and cold start with no `source/out`. Force `npm run build` before testing edited source: [start.mjs](scripts/start.mjs) only builds when the exported index is absent.

```sh
# After building, in one terminal; run the matching check in another.
PORT=3100 npm start
PORT=3100 npm run test-start
```

**Exit:** two reviewed runs of the same generator produce matching inputs and source; browser checks fail when a required outcome is deliberately broken; standalone startup and full paired tests pass with recorded evidence.

## 4. P1 — Turn the inventories into a coverage ledger

### 4.1 Module ownership and import integrity

The [ledger](docs/MODULE-LEDGER.md) and [CSV](docs/module-ledger.csv) already exist. **Do not count the 373 application rows as 11 missing modules.** They contain 362 distinct primary IDs, all present in `recovery.json`. Preserve chunk occurrences separately from unique IDs. Compare repeated factories and export shapes to detect a conflicting duplicate rather than assuming identical semantics.

| Ledger class | Rows | Work still needed |
|---|---:|---|
| Application | 373 | Map each original ID and secondary export to active file, inferred name, consumer and a fixture or reason it cannot run. Preserve many-to-one and one-to-many relationships. |
| Vendor replaced / vendor internals | 80 / 1,140 | Verify the public import path, named/default/namespace shape, side effects, version evidence and lazy behavior. Do not regenerate library internals as app source. Review mixed groups independently. |
| Runtime or stub | 338 | Resolve loader targets, dependencies and CSS/worker side effects. Verify each meaningful lazy target actually loads in a browser. |
| Application-reachable, not emitted | 114 | The prior manual review describes toolbox data, grammars and shared vendor groups. Add a **row-specific** disposition, source excerpt or marker, replacement/payload path, consumer, confidence and test. Do not implement 114 invented components. |
| Unreachable from current seeds | 278 | [ledger.mjs](scripts/ledger.mjs) seeds `110477` and `262727`. Include the original error route `318434`, manifest entries, dynamic contexts, workers, sandbox/preview and locale loaders in a second pass. Trace computed imports or explicitly mark them unresolved. Verify runtime-only classifications. |

- Make the ledger reproducible without overwriting reviewed annotations: generate raw rows separately, join a keyed review file and fail on unexplained new or missing IDs. Compare CSV totals, unique primary and secondary IDs, and missing targets. Record evidence for exclusions rather than embedding the conclusion as fixed prose.
- Extend [check-tree.mjs](scripts/check-tree.mjs) to audit `source/pages` and cross-directory paths as well as modules. Check installed package export maps, conditional browser exports, namespace member names, computed imports, casing, static assets and orphan paths. Keep negative fixtures for all checks. Reference counts alone do not prove that a symbol resolves at runtime.
- Compute strongly connected components and identify top-level reads, getter-based exports, storage initialization, context singletons and lazy entry order. Add cold-start and lazy-first tests before touching any cycle. Preserve side-effect-only imports, `this`, live bindings, shadowed variables, shorthand keys, optional chaining, JSX tags, SVG casing and intrinsic names. Compare normalized ASTs **in order**, not only a sorted line multiset or tag count.

**Exit:** every row has a reasoned owner or exclusion, every critical lazy target has a load test, and there are no unexplained import or initialization differences.

### 4.2 Package, adapter and asset decisions

| Area | Current evidence and next verification |
|---|---|
| React, React DOM, Next, Lexical | Keep locked 19.2.3 / 19.2.3 / 16.4.6 / 0.27.2 unless evidence requires a change. Verify one React tree, hydration, editor plugin identity, selection and lazy loading. Capture development key warnings with a minimal reference case before changing list keys. |
| Draggable and IndexedDB | `Dialog.jsx` uses `react-draggable`; `Storage.jsx` dynamically imports `idb-keyval`. The manifest, lock and local installation indicate **5.0.0 / 6.3.0**, whereas the installed-version wording in EVIDENCE is reversed and earlier bundle identifications are uncertain. Recheck original exports and usage before choosing a target. Compare drag handles, bounds, refs and touch; test IndexedDB transactions, bulk reads, fallback and blocked storage. |
| Markdown and tooltips | Current lock: react-markdown 7.1.2, remark-breaks 3.0.3, remark-gfm 3.0.1, remark-math 5.1.1, rehype-katex 6.0.3, KaTeX 0.18.11, react-tooltip 5.30.1. Earlier version guesses conflict. Use the original call contracts and rendered fixtures, not a blind upgrade. Compare links, escaped HTML, tables, lists, code, math, line breaks, directionality, hover and focus. |
| Auth header and OAuth | Keep `auth-header` 1.0.0 for original module `18350`. Test the real OAuth client response path with mock challenges, multiple schemes, malformed headers, fallback and errors. A library-only parse test does not detect a broken app adapter hidden by a catch. |
| Spreadsheet and previews | The lock now pins SheetJS 0.20.3 via the CDN. Run attachment ingestion through the actual app, not only `sheet_to_txt`. Compare sheet order, formula display, dates, encoding, empty and malformed inputs. Distinguish the main import, spreadsheet preview payload and toolbox copy. |
| Adapters | Review all seven [adapter inputs](scripts/adapters). For PowerPoint test relationship order versus numeric filenames, alternate XML prefixes and corrupt files. For PDF check an actual page, worker URL/MIME, cancellation and disposal. Verify font metrics, KaTeX font loading, code highlighting and lazy grammars. Test mouse/touch/keyboard dragging, recorder script retry, microphone denial, worker paths and teardown. Compare original behavior before changing an imperfect adapter. |
| Styles, offline and distribution | Compare original CSS order, media URLs, dynamic classes, responsive breakpoints, icons, metadata, manifest, service worker and shared assets. `sw.js` reads `.pathname` on an already extracted string; test cold, warm and offline navigation. Preserve or explicitly document an intentional fix separately. Keep missing desktop installers, platform bridges and downloadable assets on an explicit scope list; do not infer desktop source from filenames. |

**Executable sandbox assets.** The [payload inventory](docs/PAYLOADS.md) has 28 entries. All 28 local files matched the recorded 16-hex hash prefixes in this review. Seven `Size` values differ from on-disk byte counts because [inventory-payloads.mjs](scripts/inventory-payloads.mjs) measures decoded string length. Use `Buffer.byteLength` or raw buffers, record full file SHA-256 and verify embedded code hashes separately. Eighteen rows contain “not stated” license evidence; this is a documentation gap, not a legal conclusion. Track licenses, notices and provenance per embedded package and version, including multi-library sets, grammars, fonts and workers.

Owner decision (recorded): the 28 toolbox payloads do not count as webpacked code and are out of scope for source recovery. They stay as preserved, verified opaque assets, and are rebuilt only if equivalent artifacts can be pinned and compared. Do not silently replace sandbox code with host imports. Verify offline loading, origin isolation, message contracts, object URL cleanup, worker errors, cancellation and outputs with small non-sensitive fixtures. For each decision record the trade-off, acceptance tests and rollback artifact.

## 5. P1 — Expand differential testing before structural refactors

Use separate clean profiles for reference and candidate, matching fixtures, origin policy, locale, time zone and viewport. Keep external traffic blocked; route known endpoints to synthetic responses. Compare requests, ordered events, rendered state, persistence and cleanup, not just string counts. Store sanitized results per scenario: **matched / intentional difference / regression / blocked / not exercised**. A result may match the original but still be a product bug. Track improvements separately.

| Order | Feature and first files to inspect | Required comparisons |
|---|---|---|
| 1 | Storage and all 18 migration modules | Seed synthetic pre-migration chats, folders, profiles, blobs, annotations, installed models and provider settings. Compare record counts, IDs, schema and visible state. Run twice to prove idempotence; simulate interruption, quota exhaustion, missing IndexedDB, denied localStorage, fallback, export/import and recovery. Verify migration names and actual call order. |
| 2 | `ChatWorkspace`, sidebar, `ChatComposer` | Create two chats; type separate drafts; switch, reload, rename, search, archive, restore and delete. Verify isolation, current chat, focus, scroll, IME and keyboard handling. Exercise temporary chats, folder moves, drag cancellation, bulk actions, attachment queues and model selection. |
| 3 | `Canvas`, `DraftSync`, toolbar, message rendering | Edit rich → raw → rich Markdown with custom nodes, pasted text, tables, links, math and code. Compare exact content and selection after undo/redo, normalization confirmation, cancel, close/reopen, draft persistence and message editing. |
| 4 | `ModelResponseGenerator`, providers, MCP/tool handlers | Mock provider requests and compare model IDs, parameters, history, attachments and configured endpoints. Feed split stream frames, Unicode, tool events, partial errors and completion. Test cancellation, abort cleanup, retries, 401/429/5xx, offline behavior, malformed events, duplicate sends and persisted partial responses. No real model charges. |
| 5 | Settings, agents, plugins, tools and files | Open every lazy panel from the UI. Add/edit/remove disposable models, agents, prompts and plugin settings; verify validation, persistence and reload. Exercise tool approval, cancellation, file preview, import/export and a failed lazy resource with retry. |
| 6 | Router, contexts, account and hosted branches | Exercise normal, suspended and public-chat configurations, verification URL and member-login flag. Use synthetic identity, sync conflict, sign-out, permission and error states. Verify the OAuth fallback, storage debug view and error boundary. Test live sync, billing, licensing or external services only with explicit authorization and isolated test accounts. |
| 7 | Locale, design, accessibility and platform | Switch languages, including RTL and missing catalogs. Check dates, formatting, search icons, keyboard order, modal focus return, responsive layout and themes. Capture stable screenshots with fixed fonts, motion, clock and data. Diff desktop/mobile and narrow/wide layouts, then repeat critical paths in Chromium, WebKit and Firefox. Review macOS/Linux differences. |

**Exit:** every high-risk path has an independent expected outcome and paired comparison, including failure cases. Record live and platform-specific gaps explicitly; mocked parity is not live-service parity.

## 6. P2 — Recover readable source by ownership, not line count

**Observed in the reachable source:** `_View…`, `…SectionN` and short `…Api.x` references remain. The earlier numbered files are not the main problem. Text-pattern counts are a prioritization aid, not a proof of bad code. Use [binding metadata](source/recovery.json), original factories, call sites, public package exports, data-element IDs, English translations, persistence keys and request/response types to confirm intent.

1. **Name the interfaces before the files.** Map each high-use `Api` property and `SectionN` to its actual symbol and every consumer; prioritize `ChatUtilities`, `ChatStorage`, model/provider helpers, contexts and icons. Review the seven recent names plus search-provider glyphs, Account/Models local icons, loader maps and migration roles. Record old ID, old binding, new name, evidence, confidence and ambiguity. Preserve public keys, translated strings and serialized shapes. A locally scoped `i` is not a reason to invent a business name.
2. **Eliminate safe alias chains.** Convert stable wrapper members into named ES imports and exports. Check default interop, live getters, circular dependencies, side effects, method receivers and callback identity first. Keep explicit adapters when runtime lookup or package interop requires them. Update `roles.json`, `names.json`, `folders.json`, `utility-names.json`, `vendors.mjs` or the appropriate AST pass; avoid one-off edits that regeneration erases.
3. **Prove each extraction on one bounded feature first.** Write a responsibility map listing inputs, outputs, effects, state owner, consumers and initialization order. Move leaf computations and display-only views first, then dedicated hooks or services only when the lifecycle is understood. Pass focused props rather than transferring a closure as one enormous object. Preserve hook order, ref identity, keys and child boundaries. Re-run the affected scenarios immediately.

| Target, observed lines | Practical split and regression gate |
|---|---|
| `ChatPage.jsx` — 4,095 | It is a shared initialization and export hub. Group imports and consumers by ownership; separate lazy routes, view registries, pricing/marketing, feature defaults and static UI helpers. Keep startup effects ordered and shared stores single. Compare first paint, trial flow, deep links and a lazy-first cold load. |
| `ChatUtilities.jsx` — 2,255 | Extract pure formatting, IDs, model defaults, usage and cost helpers first. Separate storage contracts from migration orchestration, not just the files already in `migrations/`. Use fixtures for rounding, timestamps, nulls, chat normalization and repeated migrations. |
| `ModelResponseParts/ModelResponseGenerator.jsx` — 2,115 | This is a **factory returning an event-emitting class**, not a React component. Separate request building, stream parsing, tool dispatch and persistence around a stable event contract. Preserve `this`, listener lifecycle and abort ordering. Gate on the complete event transcript and saved result. |
| `ChatPageParts/ChatComposer.jsx` — 2,878 | Separate draft state, input/IME events, attachments, shortcuts and send lifecycle. Retain the owning component until focus, selection, autosize, submit, queued requests and cancellation are covered. Review previously extracted `ChatComposerViews` and shrink long prop lists only where ownership permits. |
| `ChatPageParts/ChatWorkspace.jsx` — 1,459 | Separate routing and chat selection, controller registry, configuration, startup effects and dialog state. Verify one controller per chat, cleanup, no duplicate initialization and no draft loss on navigation. |
| Secondary review | Inspect `PageMetadata`, `Session`, provider-specific adapters, account/settings and plugin groups. Distinguish real logic from model/pricing tables and audio or translation data. Move data to JSON/media only if order, encoding, MIME, lazy loading and filenames remain compatible. |

Keep styles and pages as explicit inputs to regeneration. Add types or explanatory comments only where supported by inferred contracts. Format small batches and rebuild; broad formatting previously triggered a compiler failure. On each batch compare original and candidate DOM, ordered behavior, storage and network fixtures. Retire fallbacks only when their replacements have evidence.

**Exit:** cross-feature interfaces read as domain operations, risky cycles and aliases are explained, generic names have a review disposition, and regeneration preserves the splits. No arbitrary file-size target or claim of exact historical names.

## 7. P3 — Release, rollback and final evidence

1. Build a candidate in isolation with a reviewable commit and input manifest. Diff source, metadata, adapter mappings, lock, static assets and tests. Separate expected naming changes from behavioral changes. Preserve intentional manual changes in the generator inputs. Compare cold load, lazy bundle sizes, memory and first interaction against the reference.
2. Rehearse full rollback on a **disposable** copy, not the current working tree. Verify availability of `a761f57` or use a saved complete known-good revision. Restore its matching source, configuration, scripts, adapters and lock; install, build, start, smoke-test and verify the digest. Restore the new revision and repeat. The earlier file/digest rollback alone does not prove either environment starts.
3. Promote only after review. Stop the server, save the entire current tree on the same filesystem, and switch whole reviewed directories with matching `source/recovery.json`. Never overlay new generated files on an old directory, copy the candidate’s `src` reference link over `../src`, or modify the reference export. Rerun the paired and standalone lanes and rollback on regression.
4. Update [README](README.md), [handoff](HANDOFF.md) and [evidence](docs/EVIDENCE.md) together. Remove superseded claims about versions, leftover filenames, dark-mode assertions, the class-based generator and checkpoint dates. Publish the exact source and input hashes, per-browser results, skips, adapter/payload decisions, screenshots, approved deviations and remaining unknowns. Keep secrets out of fixtures and logs.

**Definition of complete:** a clean checkout installs and builds without the original; the exact reviewed generator reproduces it; every shipped group and asset has a disposition; priority workflows have passing positive and failure tests; remaining differences are explicitly accepted or tracked as blockers. Report source readability, client behavior and live integrations separately. Without source maps, the original repository or backend, no test can establish the author’s exact filenames, comments, types or server implementation.

## 8. Status note, 2026-12-21 (late)

Section 6 progress: 828 generated and short-key export names and 84 icon names were hand-reversed from definitions and call sites (`docs/EXPORT-NAMES.md`), and the `statements` and `jsx-natural` passes make the generated code read as ordinary JavaScript. Still open under section 6: ownership splits of the large files, the 81 exported or module-level generated names that were too uncertain to name or must not be renamed, minified function locals and the 187-file import cycle. Sections 4, 5 and 7 are unchanged by this work.

## 9. Next phase (owner request, not started)

The owner asked for three things, in this order of risk. Counts are from `source/modules` at digest `dddc5b91…c9d41` (857 JSX files, about 180,000 lines).

1. **Reusable components.** Inline markup repeats across files: 636 `<button`, 3697 `<div`, 116 `<input`, 266 `<svg` (inline icon SVGs are mostly already named icons). Target: a `components/` folder with categories (for example `components/buttons`, `components/dialogs`, `components/forms`, `components/chat`) holding components with named props, such as an `IconButton` for the "regenerate title" button (`data-element-id`, `aria-label`, `onClick`, `disabled`, tooltip props). Method: detect repeated element shapes by AST structure, extract only where the prop set and hook usage are identical, keep `data-element-id`, class strings and translation ids exactly as they are, and verify with check-tree, build and parity after each category. Render order and hook order must not change.
2. **Minified locals.** About 3900 one or two character declarations remain inside functions (`e`, `t`, `r`, `e5`, `oe`, `e2`). Names must come from usage evidence (state setter next to its state, handler parameter `event`, array callback parameters), so this is hand or evidence-driven work, not one blanket rename. Each file needs scope-aware renames with collision checks.
3. **Splitting large files.** `ChatPage.jsx` has 6570 lines and `ChatUtilities.jsx` 2966. Splitting must keep hook order, live bindings and the 187-file import cycle intact, so it goes by ownership, one extraction per regeneration check.

Not claimed: none of these three is done. Until they are, the tree is readable in structure and names for exports, but function internals still contain minified names.

## 10. Remaining work, measured (superseded by section 11; this table describes tree `s`)

Measured on the promoted tree (regeneration `s`, 862 files, commit 94bfa70 base):

| Item | Measured now | Done |
| --- | --- | --- |
| Reusable components folder (`components/` with categories) | does not exist; 636 `<button` tags, 1915 distinct `data-element-id` values in 2011 uses | no |
| Repeated element shapes worth extracting | 40 className strings used 5+ times (304 uses); 20x `text-xs text-slate-500 dark:text-slate-400`, 16x blue link text, 12x info card, 11x range input, 11x primary button | no |
| One or two letter declarations inside functions | about 3789 `const/let/var`, plus about 4428 short arrow-function parameter lists | no |
| Worst files for short names | ChatComposer (148), ModelResponseGenerator (124), ChatUtilities (116), ChatPage (110), ChatStorage (91), ChatWorkspace (77), Session (75) | no |
| Files over 1500 lines | ChatPage 6570, ChatComposer 4854, builtInModels 4288 (data), ModelResponseGenerator 3074, ChatUtilities 2966, ChatWorkspace 2563, Session 2062, PageMetadata 1824, CustomModelEditor 1635, pricingSections 1488 (data) | no |
| Unnamed exports | 81, deliberate (see docs/EXPORT-NAMES.md) | n/a |

Order of work, one regeneration check per step: (1) shared className constants and small leaf components (Text, Link, InfoCard, RangeInput, PrimaryButton, IconButton) in `components/<category>/`, same props and same class strings; (2) short locals renamed per file, worst files first, scope-aware; (3) split ChatPage, ChatComposer, ModelResponseGenerator, ChatUtilities by ownership. Each step is accepted only after check-tree, orphans strict, unit tests, build and parity.

## 11. Status after sections 9 and 10 work (2026-12-21, night)

Measured on the promoted tree (regeneration `v`, digest `7676f954e8572c0fa85baa2e631e59d6d215157f709c75234fb0fcbca3340f6f`, 1881 module files):

| Item | Now | State |
| --- | --- | --- |
| `components/` | superseded: 6 parameterised primitives in `ui/`, 32 shared components in `common/` and feature folders; 2806 elements handled, 6 skipped (see HANDOFF section 14) | done for literal-`className` elements; computed class strings and spreads stay inline |
| One or two letter local names | 37 declarations left, all `_` or `id` (legitimate); 0 short arrow or function parameters found by pattern | done, with alpha-check proof that only names changed |
| Placeholder names | about 13,600 uses of `value`, `helper`, `Component` | open: no evidence for a better name |
| Large files | `ChatPage` 1971 lines (3907 before the split pass); 404 declarations moved to 337 files | partly done |
| Files over 1500 lines | 8 (see HANDOFF section 14) | open: need JSX or logic extraction |

Order of the remaining work: (1) extract the view sections of `ChatComposer`, `ModelResponseGenerator`, `ChatWorkspace` into components with explicit props, one extraction per regeneration check; (2) replace placeholder names file by file where a reading of the code gives evidence; (3) shrink the 191-file import cycle. Each step is accepted only after check-tree, orphans strict, unit tests, build, parity and a repeat run with the same digest.

## 12. Status after the big-file split and the render conversion (2026-12-21, regenerations `ac` and `ae`)

Measured on the promoted tree (digest `94ffc7348d2afb39403e1e42db5a43c1cb49246ba5efa3041cfb8b073af92e02`, regeneration `ak`, 1385 module files, 163 unit tests passing). This section supersedes the file-size rows in sections 10 and 11.

| Item | Now | State |
| --- | --- | --- |
| Files over 1500 formatted lines | 0. `ChatComposer` 1189 (was 5106). Others: ChatPage 1364, ChatWorkspace 922, ModelResponseGenerator 703, PageMetadata 443, CustomModelEditor 407, Session 194, builtInModels 27 | 8 of 8 done. `ChatComposer` needed the `objectify` pass (hook results read as one object) plus a second extract |
| Placeholder names | about 13,600 uses of `value`, `helper`, `Component` (counted before the call-site rule, not re-counted) | partly done: fallback renames 3153 to 3036 after a call-site rule (HANDOFF section 17); names are inferred |
| Import cycle | 236 files (was 191), grew because moved module-level bindings are imported back from the parent | open |
| Native React/Next analysis | `docs/NATIVE-ANALYSIS.md` | done. Its top item (`render*` helpers) was then implemented: 44 of 44 helpers are components; the 4 local `render*` render props are kept on purpose (HANDOFF section 17) |

Done in section 17 of the handoff: last helper, narrower hub reads, call-site names. `history.replaceState` was left as is on purpose. Still open: the hook parameter objects are wide, the import cycle, inferred names, and everything in the unverified list.

## 12b. Merging repeated markup, with class order kept (regenerations `ap` and `aq`)

Request: one component with different parameters for look-alike markup (for example the `@container` grid in `ModelSettingsDialog` and the `@[600px]` grid in `Memories`), across all files and any pattern, with class order kept.

What changed (generator, not hand edits, so regeneration keeps it): `scripts/components.mjs` covers each element's class tokens only with option runs that are contiguous and in the option's own order, and checks the rendered string equals the original; `ui/ordered.js` joins props in call order; `Stack` and `Text` gained about 110 option groups (responsive container and grid, spacing, borders, sizing, text styles); `scripts/svg-icons.mjs` shares the svg and stroked-path boilerplate (`SvgIcon` 250, `StrokePath` 205); a tag plus class used 2 or more times becomes a named shared component that keeps each call's own `data-element-id` and props (150 files in `components/common`, names in `scripts/components.json`); `scripts/survey.mjs` repeats the counts.

Results: the active tree is regeneration `ap`, digest `77d0bb8e6be8d6078c6a24466f807943c5e6364ad76eb5e522422fa791cb89b1`; a second run, `aq`, gave the same digest. Build, audit (0 issues), orphans (0), parity (49 33 296, landing controls matched), startup test and 175 unit tests pass. Rollbacks kept outside the project: `modules.pre-ap` and `recovery.pre-ap.json`.

Deviations (full list and the hand-review list in `docs/COMPONENT-SURVEY.md`): elements whose option tokens are interleaved stay plain rather than being reordered (about 365 buttons); dynamic `className` (915), spread elements, plain `svg` and `path` with `fill="currentColor"` stay inline; 93 two-use shapes are not named yet. Not verified: pixel identity of licensed app screens.

## 13. Tailwind setup recovered (2026-12-22, reference only)

**Superseded on 2026-12-29:** the build now compiles Tailwind from `source/`, and `tailwind/` is gone. See "Styles" in `HANDOFF.md`.

Status: recovered as a reference in `tailwind/` (config, pinned versions, and a rule-by-rule check). The build still ships `source/styles/site.css` unchanged, so the appearance can't change. The recovered setup is:
- tailwindcss 3.4.19 with `darkMode: "class"`
- @tailwindcss/forms 0.5.6, using the class strategy
- @tailwindcss/typography 0.5.16, with an override that drops the code, pre and blockquote quote styles at every size. Versions 0.5.14 to 0.5.16 give identical output.
- @tailwindcss/container-queries 0.1.1
- autoprefixer with the `defaults` browserslist

Result against site.css (4634 rules): 4079 identical, 3 differing but not visible, 552 that are not Tailwind, and 5 extra. The 552 non-Tailwind rules break down as:
- katex: 228
- slick: 47
- prism theme: 36
- react-tooltip: 21
- custom animations and keyframes: 38
- other custom CSS: 60

See `tailwind/README.md`. Run the check with `cd tailwind && npm install && npm run check`.

Not done, and why:
- Switching the build to compile Tailwind needs the exact source order and `@layer` placement of the 60 custom rules and 38 animations. Those can't be proven from the bundle, and any reordering risks the cascade.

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

## 22. Status on 2026-12-25 (`bg`)

Done: named presets, class components, parameterised blocks, plain npm imports, natural code, variable names, shared helpers, English text beside translation ids, class lists turned into named props, and an automated comparison of signed-in screens with a made-up account. Details and results are in HANDOFF section 22.

Remaining, both run by the owner because they take 13 minutes or more:

1. The full rebuild for `bg`. The last line must end in `d04d9afa7948b18950552af4900e33d6477ed201937e82b287dcd6cc738470f4`.
2. `npm run test-account` on `bg`. Expected: 39 and 12 screens, 0 differences, then `Signed-in screens match`.
