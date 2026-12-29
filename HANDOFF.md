# TypingMind reconstruction — engineering handoff

**Checkpoint: 2026-12-26, Linux sandbox (Node 24). `source/` is maintained by hand from here on. Start with sections 1, 3, 9 and 24.**

Sections 4 to 8 and 10 to 23 are the record of the recovery that led up to tree `bh`. Paths in them such as `source/modules/ChatPageParts/...` were right at the time and no longer exist: `source/modules` was replaced by the feature folders in section 3. The [December 17 record](HANDOFF-2026-12-17.md) is older still.

## 1. Resume here

The objective is an independent, editable Next.js app, not a wrapper or a decompiled copy of third-party packages. The original browser distribution did not include source maps, server code, original folder names, author comments or a complete development manifest. Names are inferred. Passing selected tests does not establish exact original source or full behavioral equivalence.

There were two jobs. The first, recovering readable source from the shipped export, ended with tree `bh` (git tag `recovery-baseline`). The second turns that source into an application people can work on: feature folders, no import loops, smaller components, types for the core data. The planned code changes are made; the browser checks of the last round still have to be run. Plan and status are in section 24.

| State | Location | Evidence |
|---|---|---|
| Reference distribution | `../src/` | Static build `FyICPhe88Xy1iSb6TIEv7`. Needed for recovery and for the comparison tests, not for normal builds. |
| Active application | `source/` | 2475 files, 0 audit issues, 0 orphans, digest `0bb70885031fce2be4e204f428bae395f8be4aaf6d0af1fe32acd4c7372f9ff6`. Section 24 lists what was checked and what still has to be run. |
| Recovery baseline | git tag `recovery-baseline` | Tree `bh`, digest `2ddd547c37bcd26a1c3e7888386ec37841c894956009744ed7ef9be567db6779`. See [the baseline record](docs/BASELINE.md). |
| Recovery tools | `scripts/` | Rebuild the baseline only. **Never write their output over `source/`.** |
| Refactoring tools | `scripts/refactor.mjs`, `scripts/refactors/` | The scripted steps from the baseline to the current tree, in order. They have been applied; do not run them again. |

### Run the active project

From this folder, use Node 22 (tested with 22.23.5) and npm. Install on a clean machine; do not reinstall while another build is running.

```sh
npm ci --legacy-peer-deps
npx playwright install chromium  # once for browser tests
npm run audit-source
npm run build
npm start
```

Open **http://localhost:3000**. `npm run test-start` checks that the app starts: it uses the app on port 3000 if one is running, otherwise it starts one and stops it again. For development use `npm run dev`.

| Check | What it does | Needs |
|---|---|---|
| `npm run test-all` | Runs all the tests below that open the app, plus the unit tests and the sweep, at the same time. Prints what has finished, and at the end the output of those that failed, ready to paste. With this much running at once a slow computer can cause a timeout: run a failed test alone before looking for a fault in the code | a build, `../src`; port 3000 is used for the start check |
| `npm run test-unit` | Unit tests | a build (three tests read `source/out`); some are skipped without `../src` |
| `npm run audit-source` | Every import resolves, no missing names | |
| `npm run orphans -- --strict` | No file is unreachable from a page | |
| `npm run typecheck` | Checks the type files in `shared/types` and the code that uses them | |
| `npm run check-architecture` | Fails when import loops or prop lists get larger than today's limits, or a file imports across a forbidden boundary | |
| `npm run check-props` | Fails when a component is given a prop that it neither uses nor passes on to a valid HTML attribute | |
| `npm run check-calls` | Fails when code takes a name from a function's result that the function does not return, passes an option the function never reads, or gives one element the same prop twice | |
| `npm run check-missing-props` | Fails when a component reads a prop that none of its uses passes, unless `scripts/optional-props.json` lists it | |
| `npm test` | Compares landing, trial, editor, mobile and 404 views with the original | a build, `../src` |
| `npm run test-send` | Sends a message to a mocked provider and compares request and reply | a build, `../src` |
| `npm run test-models` | Opens the model picker and compares it with the original click by click | a build, `../src` |
| `npm run test-messages` | Edits, regenerates, deletes, queues, stops, forks and resets a chat and compares each step with the original | a build, `../src` |
| `npm run test-editors` | Steps through the plugin and agent editors and compares each screen with the original. `-- --sweep` presses every button on every tab instead; `--only=text` limits that to buttons whose id contains the text, and `--jobs=N` sets how many browsers work at once (six, or fewer with fewer processor cores) | a build, `../src` |
| `npm run test-account` | Compares the signed-in screens. Two accounts in two builds, all four runs at the same time; `-- --jobs=1` runs them one after another, which took about 14 minutes | a build, `../src` |

The comparison tests start their own servers and read `source/out`, so build first.

Every test prints its progress with [progress.mjs](scripts/progress.mjs): a timed line per step, and `still working` after 15 quiet seconds. New test scripts should use it too. `test-unit` uses [unit-progress.mjs](scripts/unit-progress.mjs), which prints a line as each file finishes, names a failure at once and repeats all failures in full at the end. The lines do not change what is compared.

**Startup incident:** the original root command could fail with missing `http-server`. The static server advertised `127.0.0.1`, but the app rejected HTTP on that hostname. [start.mjs](scripts/start.mjs) now binds to loopback, prints localhost and redirects 127.0.0.1 to localhost with a 307. It builds only if `source/out/index.html` is absent. If the UI appears stale, rebuild; do not edit `out` or `.next`. Stop another server on 3000 or set `PORT` for manual use. The production HTTPS rule was not disabled. Fresh Chromium loads of both local addresses reached the welcome screen in the earlier check.

## 2. What was recovered and why

1. Inspected the HTML, manifests, 226 JS and five CSS chunks. The root manifest describes serving the export, not building it. Evidence identified Next 16.4.6, React/React DOM 19.2.3 and Turbopack, not Webpack. Some strings belong to model catalogs, docs or sandbox tools rather than dependencies.
2. An early hybrid implementation rebuilt three factories and reused the original bootstrap. It is archived in `legacy-wrapper/` because that approach did not produce independently maintainable application code. The active `next build source` no longer uses it. An isolated build without the reference export succeeded before the later splits; repeat after final promotion.
3. Parsed registrations and traced `/` (110477) and `/_app` (262727). Several IDs can share one lexical factory. Recovery preserves scope, live getters and evaluation order, converts imports and lazy loaders, and recovers JSX. Installed package APIs replace identified framework internals. Examples include React, Headless UI, Lingui, date-fns, Lodash, Paddle, Lexical, react-dropzone and react-confetti-explosion. Fused editor logic was separated from Lexical while keeping custom nodes, draft synchronization, toolbar and Markdown conversion.
4. Addressed SSR access to browser storage, media queries and lifecycle handlers, circular imports, provider aliases and drag hooks. Import order mattered. A blanket formatting pass exposed a Turbopack parser crash in a bundled date helper; replacing it with the package resolved the build. See the archived record for the incident sequence.
5. Classified the original 325 numbered files by UI labels, data, callers and behavior. Split large scopes into declaration files and render functions, retaining hook ordering and owner state. A tag check caught lowercase HTML getting renamed and React components becoming intrinsic tags. Directory casing and duplicate basenames also caused false matches on macOS. Checks now compare actual paths. The 15,042 reported rename operations are not proof of exact historical names.
6. December 20: preserved a snapshot, reconstructed the seven flat adapters, added isolated regeneration and stage-only guards, made source auditing recursive, recorded top-level binding mappings, and added conservative import cleanup. The former temporary baseline was gone. An interrupted first run reached compilation; its module files matched the active files on disk, but it was not a verified candidate. A subsequent `pass1` completed successfully.

## 3. Code map

| Folder | Holds |
|---|---|
| `source/pages` | Routes. They choose which feature to show. |
| `source/application` | Providers, theme, host configuration, crash and stale-version screens. |
| `source/features/<name>` | One folder per part of the app: its components, state, constants and data. Styled pieces that only this feature uses are in its `ui/` folder. |
| `source/services` | `storage` (IndexedDB, localStorage, saved settings, migrations), `sync`, `api`, `browser`. |
| `source/shared` | `ui`, `icons`, `hooks`, `utils`, `constants`: used by several features. `types` describes the core data (chat, message, model, provider, agent, plugin, attachment, user settings). |
| `source/i18n`, `source/styles`, `source/public` | Translations, prebuilt CSS, media, workers and opaque toolbox payloads. |

| Start here | For |
|---|---|
| [Home route](source/pages/index.jsx), [app](source/pages/_app.jsx), [providers](source/application/AppProviders.jsx) | Startup, suspended organization, public-chat gate, global providers. |
| [ChatWorkspace](source/features/workspace/ChatWorkspace.jsx), [WorkspaceLayout](source/features/workspace/WorkspaceLayout.jsx) | The app shell: sidebar, active chat, dialogs. |
| [ChatComposer](source/features/chat/composer/ChatComposer.jsx), [its hooks](source/features/chat/composer/hooks/), [its actions](source/features/chat/composer/actions/) | Writing and sending a message. State is shared through scoped contexts; each job has its own hook. `useComposerDialogs` holds which dialog is open. |
| [ModelResponseGenerator](source/features/chat/generation/ModelResponseGenerator.ts), [MCPClient](source/features/chat/generation/MCPClient.ts), [providers](source/features/providers/) | Streaming, tools, requests per provider (`openai`, `claude`, `gemini`). |
| [ModelPicker](source/features/models/picker/ModelPicker.jsx), [useModelSelection](source/features/models/useModelSelection.ts), [useModelSettings](source/features/models/useModelSettings.ts), [modelSelection](source/features/models/modelSelection.ts) | Choosing a model. The pattern to copy: logic in a tested module, state in a hook, small components. |
| [CustomModelEditor](source/features/models/CustomModelEditor.jsx), [AgentEditor](source/features/agents/AgentEditor.jsx), [PluginEditor](source/features/plugins/PluginEditor.jsx) | The large editors. |
| [Canvas](source/features/canvas/Canvas.jsx), [MarkdownEditor](source/features/canvas/MarkdownEditor.jsx), [EditorToolbar](source/features/canvas/EditorToolbar.jsx), [DraftSync](source/features/canvas/DraftSync.ts), [ImageNode](source/features/canvas/ImageNode.jsx), [CustomBlockNode](source/features/canvas/CustomBlockNode.ts) | Rich editor and Markdown switching. Preserve focus, refs, undo history and update tags. |
| [Storage](source/services/storage/Storage.ts), [ChatStorage](source/services/storage/ChatStorage.ts), [persistedState](source/services/storage/persistedState.ts), [migrations](source/services/storage/migrations/), [sync](source/services/sync/sync.ts) | Saved data. Never change stored keys, shapes or migration markers. |
| [recovery.json](source/recovery.json) | Maps compiled modules to the files of the **baseline**. Its paths do not follow later moves. |

File names: a file with one export is named after it. Icons from `react-icons` are listed in [libraryIcons.ts](source/shared/icons/libraryIcons.ts) under the names the app uses. Every other icon has its own file, `shared/icons/<Name>.jsx`; when two drawings would share a name, the name says what differs (`KeyIcon`, `KeyFilledIcon`). Old and new names since `tpm-rebuild-15.zip` are in [docs/RENAMES.md](docs/RENAMES.md). `*Elements.jsx` holds small styled pieces used by the component beside it, `*Helpers.js` plain functions, `*Constants.js` plain values.

Rules for new code: features do not import pages; `shared` does not import features, services or the application; services do not import components (these three are enforced by `npm run check-architecture`, without exceptions); a styled piece used by one feature goes in that feature's `ui/`, not `shared/ui`; a name is imported from the file that declares it; no new `*Parts`, `*Sections`, `*Members` or `*Functions` folders.

Headless UI's `Listbox`, `Menu` and `Transition` render no element of their own by default and hand their attributes to their child. A component placed directly inside one must pass the rest of its props on. `TransitionChild > Root` in `features/marketing/LandingPage.jsx` has not been checked for this.

## 4. Local evidence and backups

These are local-only paths, not prerequisites for a new machine. Set them in the shell only if they exist:

```sh
BACKUP="$HOME/Downloads/typingmind-checkpoint.Oi01ka"
WORK="$HOME/Downloads/typingmind-recovery.xoVv4v"
```

- BACKUP contains the pre-staging scripts, package files, docs, source modules, manifest, pages, styles, public assets and Next config. Its old recovery command is unsafe. The active modules matched this backup at the checkpoint.
- WORK/baseline: stopped during compilation; useful for comparison, not a success. WORK/labels: intermediate naming investigation. WORK/expanded.log: expanded tests of the active build.
- WORK/pass1/next-app: complete earlier candidate including flat/, flat.json and source/. WORK/pass1/verified.sha256 contains **209140ef5090b34fe8f2641dab258a5f336f59dd57aef75d7d34050eee9b039c**. This is not the hash of the latest scripts or live application.

## 5. Recovery pipeline and December 20 changes

*Rebuilds the baseline, not the current `source/`.*

The previous command wrote flat files into the live nested tree. Its cleanup could remove good outputs after a partial conversion. The temporary flat baseline from December 17 was no longer available, so the seven hand-maintained adapter inputs were reconstructed from the active project and preserved under [scripts/adapters](scripts/adapters/). `Highlight.jsx` there imports the *flat* theme export, not the later semantic alias. Edit these inputs if a replacement must survive regeneration.

The [new driver](scripts/regenerate.mjs) takes explicit input and output paths. It refuses an output inside the project or original input and requires a **new** destination with an existing parent. Its build-ID check is specific to the supplied export. The [stage guard](scripts/stage-only.mjs) protects first-pass writers against accidental direct invocation. It is an accident-prevention measure, not a sandbox. Do not manually set `RECOVERY_STAGE`.

1. Create a scratch sibling layout: `<destination>/src` is a **symlink to the original export**; `<destination>/next-app` is a copy of package files, scripts, installed dependencies, route files and Next config. Never write through the symlink. Plan for disk space for multiple builds. The driver copies `node_modules` rather than testing a clean install.
2. [prepare](scripts/prepare.mjs) copies static assets, fixes media URLs in CSS and supplies the PDF worker. It excludes the reference HTML, `_next` runtime and installers. [map](scripts/map.mjs), [analyze](scripts/analyze.mjs), [recover](scripts/recover.mjs), [vendors](scripts/vendors.mjs) and [canvas](scripts/canvas.mjs) identify module groups, route factories and package boundaries, reconstruct JSX and dynamic imports, and preserve embedded data. [adjust](scripts/adjust.mjs) applies browser guards, cycle fixes and route splits. Prettier formats this first stage. The driver retains it in `flat/` and `flat.json` for inspection.
3. [restore](scripts/restore.mjs) uses [names](scripts/names.json), [folders](scripts/folders.json), [roles](scripts/roles.json) and [utility names](scripts/utility-names.json) for scoped renames, feature splits and data extraction. The candidate manifest records top-level bindings by module for tracing generated names back to the original local identifiers.
4. [views](scripts/views.mjs) extracts render helpers. [simplify](scripts/simplify.mjs) resolves individual UI aliases. [tidy](scripts/tidy.mjs) removes unused import specifiers while retaining bare imports for side effects. Verify cycles before removing those imports.
5. [check-tags](scripts/check-tags.mjs) compares intrinsic JSX counts. [check-tree](scripts/check-tree.mjs) inspects local imports and selected missing bindings. The driver then installs the candidate manifest, builds the candidate and runs [parity](scripts/parity.mjs). Only after success does it write verified.sha256. No live files are promoted.

## 6. Reproduce safely on any machine

*Use a separate clone with `git checkout recovery-baseline`. Comparing the result with the current `source/` is not meaningful, the folders differ; compare digests with the baseline.*

Run from next-app after installing dependencies and Chromium. Keep the sibling distribution available. The output parent must exist; each destination must not exist. Do not use the project, the reference tree, or another candidate as output. Keep logs of each invocation.

```sh
RUN=$(mktemp -d "$HOME/Downloads/typingmind-review.XXXXXX")
echo "$RUN"
npm run recover -- --input ../src --output "$RUN/a" &&
npm run recover -- --input ../src --output "$RUN/b" &&
cmp "$RUN/a/verified.sha256" "$RUN/b/verified.sha256" &&
diff -qr "$RUN/a/next-app/source/modules" "$RUN/b/next-app/source/modules"
# Review expected changes separately. A nonzero diff here can mean intentional changes.
diff -qr source/modules "$RUN/a/next-app/source/modules"
```

The digest covers sorted relative paths and bytes of modules, pages, public assets, styles, Next config and recovery.json. It excludes the generator scripts, dependency tree, .next and out. Identical digests are evidence of source repeatability, not identical generated bundles. A missing verification marker means the candidate is unverified. Preserve failed logs and retry with a new destination. Never override the stage guard. If the build ID changes, re-map and review boundaries rather than bypassing the check.

## 7. Verification and limitations

- pass1 reported 15,042 rename operations, 1,760 UI alias replacements, 1,408 unused import bindings removed, 9,471 matching intrinsic tags and zero reported structural issues in 862 files. The production build passed. These checks do not prove semantic identity.
- The earlier browser suite compared 49 landing buttons, 33 trial buttons, 296 characters of trial-screen text, multiline typing and the same four-line rich editor draft. External requests were blocked. Initial differences included rotating promotional content, trial dismissal timing and randomized landing variants. The test fixes the variant and waits for the UI.
- The latest suite also compared a same-origin reload (four lines restored), a 390 × 844 dark viewport (input visible and fitting), and direct /404.html navigation (matching text, HTTP 200 from the static server). The expanded log is for the **active** build. The explicit file is not a test of unknown-route HTTP status. These are not screenshots, complete accessibility tests, or proof of live integrations.
- Still uncertain: dependency versions without banners, inferred names, unused or fused vendor code, service worker offline behavior, other platforms, account-specific flows, streaming, sync, billing and optional tools. Never use production credentials in test profiles.

## 8. Promotion and rollback

No automatic promotion exists. Before promotion, stop the local server and preserve a fresh copy of the active source, scripts and package files. Verify both candidate markers and inspect changes including manual edits, pages, public payloads and styles. Reconcile manual changes in the generator inputs or explicitly port them. Test the reviewed tree in isolation before switching. Keep modules and their matching recovery.json together. Do not replace the package directory wholesale or copy the candidate's src symlink over the reference export.

Keep the old source on the same filesystem so it can be restored by rename. After switching, rerun audit-source, build, test, start and test-start. On failure move the rejected tree aside, restore the saved source and matching configuration, rebuild and check localhost again. A failed staging run left active modules unchanged. The rollback was rehearsed on 2026-12-21 (section 11).

## 9. Remaining work in priority order

Section 24 has the detail.

1. **Build and run every test on `tpm-rebuild-27.zip` with `npm run test-all`** (after `npm ci --legacy-peer-deps`, the packages changed). On `tpm-rebuild-26.zip` all passed.
2. **Try by hand what no test covers.** First: add a passkey (account security and the two-factor setup form) and passkey autofill on organisation sign-in, see "Bug fixed" below. Then: folders and swipe in the chat sidebar, agent editor, plugin editor, custom model test and save, canvas toolbar, voice recording, provider settings, licence check at startup, pricing table.
3. **Functions over 250 lines.** Ten are left on purpose because they only wire pieces together or read well from top to bottom: `ConversationMessages`, `useChatComposerState`, `useWorkspaceSession`, `useChatWorkspaceView`, `ChatComposer`, `useAgentEditorState`, `sync`, `ChatSidebar`, `tools/run`, `useCustomModelForm`.
4. **Fewer `any`.** Every component is `.tsx` and type-checked. The four files in `source/pages` stay `.jsx` on purpose (see "Components in TypeScript" in section 24). 5,115 uses of `any` are left, from 8,196; 1,531 of 2,684 files have none. Type them from the root, by hand: one good type at the source fixes its users. Good roots for next time: `target` of events, `current` of refs, `activeSession` and `sandbox` in the plugin runner, `selectedArtifact`, `props` in `ContextWindowTruncation`, `runResult` in the plugin toolbox. A "property does not exist" error can be a real mistake of the rebuild: compare with the original before you change the type.
5. **Not covered by any test:** live AI providers, real cloud sync, licence activation, payments, offline use. Test them only with authorized test accounts.

## 10. Promotion record, 2026-12-21

**Environment:** Linux sandbox, 2 GB RAM plus 6 GB swap, Node 22.22.0, Playwright Chromium headless shell. Recovery needs about 6.5 GB heap and takes about 10 minutes per candidate. Run it in the background with a log.

**Runs**

| Run | Result |
|---|---|
| Candidate `a` (generator as received) | 862 files, 0 issues, build passed, parity passed. |
| Candidate `b` (same generator) | Digest `fbda767ac1ddf510fe6dfbc574ff41f7fdeff7bbbf0eff9a025ada99614a9655`. `diff -qr` of modules and pages against `a`: identical. The generator is deterministic. |
| Candidate `c` (after fixes below) | Digest `c9cbd46875b4e63661e549df8378f4b16a49cb592bb76449272e294a3b417bd4`. Build and parity passed. Promoted. |

`pages`, `styles`, `public` and `next.config.mjs` were identical between the old active source and the candidates. Only `modules` and `recovery.json` changed.

**Generator fixes made before promotion**

1. `scripts/vendors.mjs`: module 18350 was mapped to `@babel/runtime/helpers/interopRequireDefault`. In the original bundle it is the `auth-header` package (`parse` and `format`). `OAuthClient` calls `parse` on the `www-authenticate` response header inside a try/catch, so the wrong mapping failed silently. It now maps to `auth-header`, and `package.json` lists `auth-header ^1.0.0`. This is a behaviour correction, not a rename.
2. `scripts/tidy.mjs`: removes dead top-level statements made only of bare identifiers, then removes unread wrapper constants around library imports, then removes the now-unused `date-fns` and `date-fns/_lib/*` imports. No private date-fns imports remain.

**Naming result.** `ChatPageView#` files went from 16 to 0 (examples: `ReviewRatings`, `LicenseCostComparison`, `LocalizedLink`, `AlternatingArrows`, `BingSearchIcon`, `StorageErrorNotice`, `localeLoaders`). Four examples were spot-checked against their contents. The full role list has not been reviewed against translations. Still generic: 5 `View#` files and 4 `WidthHeightView*` files.

**Post-promotion checks (active source):** `npm run audit-source` gave 862 files and 0 issues. `npm run build` exited 0. `npm test` (49 landing buttons, 33 trial buttons, 296 characters of trial text, multiline editor, reload, 390 x 844 dark viewport, 404 text) exited 0. `npm run test-start` and a clean install without `../src` were **not** repeated and remain open.

**Bundler code scan.** No `__turbopack`, `webpackChunk`, `__webpack_require__` or `module.exports` remains in `source/modules` or `source/pages`. Large files that look bundled are data: base64 audio in `NotificationSound.jsx`, `ProviderCatalogParts/builtInModels.jsx`, `catalogs/*.json`, locale translations and the 28 toolbox payload files in `source/public/payloads`. The payloads are sandbox toolbox libraries from `pnpm build:toolbox`. Whether they should be replaced by package imports is an open question for the owner.

**Rollback.** The pre-promotion modules and recovery.json are kept in `/home/user/backup` on the sandbox and in git commit `a761f57`. To restore: `git checkout a761f57 -- source/modules source/recovery.json`, then audit, build and test. The dependency addition (`auth-header`) can stay.

**Still open:** dependency versions versus the original bundle (react-markdown 9.0.3 vs ^7.1.2, xlsx 0.20.3 vs ^0.18.5, react-draggable 4.4.6 vs ^5.0.0, idb-keyval 6.2.1 vs ^6.3.0, react-tooltip and the remark and rehype plugins); remaining generic names; alias chains and the `Api` object bindings; the extended test list in section 9 item 4; `test-start`; clean install without `../src`.

## 11. Plan execution record, 2026-12-21 (evening)

Full evidence, with matched, mismatched and unverified items kept apart, is in `docs/EVIDENCE.md`. Summary:

- **Reproducibility.** A fourth run (`d2`) reproduced `c` byte for byte. After naming the generic views (`scripts/roles.json`) candidate `e` was generated, built, audited (862 files, 0 issues) and parity-tested, then promoted. Digest `3c983228af90969b235465341eb78c40450c743c73ed5981f668a39aa2583b1c`. Against `c` only identifiers and file names differ (normalised line multisets are identical).
- **Parity test made stable.** `scripts/parity.mjs` waits for the same controls on both sides and checks that dark mode is applied before measuring. `scripts/startup.mjs` accepts `PORT`.
- **New scripts.** `scripts/digest.mjs <source dir>` (content digest), `scripts/ledger.mjs` (module ledger into `docs/`), `scripts/inventory-payloads.mjs` (payload inventory into `docs/PAYLOADS.md`). `scripts/check-tree.mjs` now checks default and namespace imports, re-exports, dynamic imports, package imports and cycles.
- **Tests.** (46 at the latest checkpoint, see section 12.) `npm run test-unit` runs `tests/*.test.mjs`: auth-header, xlsx attachment text, regenerate guards, tidy fixtures, auditor fixtures and adapter fixtures (PowerPoint, PdfWorker, Font, MathStyles).
- **xlsx.** Now `https://cdn.sheetjs.com/xlsx-0.20.3/xlsx-0.20.3.tgz` (the version in the bundle; 0.18.5 has advisories and 0.20.3 is not on npm). Installs need access to cdn.sheetjs.com. `@xmldom/xmldom` was added as a dev dependency for the PowerPoint fixture.
- **Rollback rehearsal.** Done: `git checkout a761f57 -- source/modules source/recovery.json` gave digest `5071cf96…`; restoring gave `3c983228…`. The old tree was not rebuilt.
- **Clean install** without `../src` passed earlier on candidate `c` (build, start, smoke test, dev edit). The committed tree `e` was then cloned fresh and re-checked: install, build, start, 49 landing buttons, audit 0 issues, unit tests 26 passed and 4 skipped (they need `../src`).
- **Not done at the time (later done, see section 15).** Splitting `ChatPage`, `ChatComposer`, `ChatUtilities`, `ModelResponseGenerator` and `ChatWorkspace` by ownership. Naming of the other generic `WidthHeightView*`, `View#` files and the Account/Models local icons remains. The toolbox payloads are kept as opaque assets (owner decision: they are not webpacked code).
- **Open dependency checks.** react-draggable and idb-keyval versions, and live-service behaviour, are unverified.

## 12. Native-code passes, 2026-12-21 (night)

Three generator passes now run after `check-tags` and before the final tidy. They turn webpack leftovers into plain ES modules. All are in `scripts/regenerate.mjs`, each with fixtures under `tests/`.

- **unbag** (`scripts/unbag.mjs`): environment bags become direct reads.
- **native-imports** (`scripts/native-imports.mjs`): `var X = XImport` alias chains and `(0, X.f)(...)` calls become named imports.
- **named-exports** (`scripts/named-exports.mjs`): export tables named `*Api` and `*SectionN` become real named exports. It follows hub re-exports to the owning module, handles self reads, `import(...).then(m => m.Name)`, JSON/data modules with a `default` key, and `...t.exports` spread keys (read through the default import). Anything passed around whole, namespace-imported or computed keeps its table. Remaining: 52 `Api.member` or `SectionN.member` uses in 31 files. The pass prints reason counts (module re-exported or namespace-imported, bag passed or computed, key not convertible) when run on a copy of `source/modules`.
- **check-tree** also audits `source/pages` and CSS imports when run as `node scripts/check-tree.mjs source`. `npm run audit-source` still checks `source/modules` only.
- **Repeatability.** A second full run (`i`) gave the same digest as `h`. Regeneration `h` ran the whole pipeline (including these passes) from `../src` and passed build, audit, orphans and parity. Its tree was copied into `source/modules` and `source/recovery.json`. The previous live tree was an incremental application of the passes and differed (192 files, mostly import order and local names), so it was replaced rather than kept.
- **Vendors fix.** `@dnd-kit/utilities` `CSS` is now imported as `r:CSS` in `scripts/vendors.mjs` and `SortableItem.jsx`. This was a latent defect in the earlier reconstruction, not in the original export.
- **Tests.** `npm run test-unit`: 46 pass.
- **Still open.** Splitting `ChatPage` and the other large files by ownership; row-level dispositions for the 114 not-emitted ledger rows and extra seeds for the 278 unreachable rows; live-service behaviour; the 28 toolbox payloads (owner decided they are not webpacked code, kept as opaque assets).

## 13. Hand-reversed export names, statements and natural JSX (2026-12-21, late)

- **New passes** in `scripts/regenerate.mjs`: `export-names` (after `named-exports`), then `statements` and `jsx-natural` (each with tests in `tests/`), then prettier and check-tree. `check-tags` still runs before all native passes.
- **Hand naming.** `scripts/export-names.json` holds 828 names in 115 files (478 in the first round, 275 for short-key exports in the second, plus 75 added in between), chosen by reading each definition and call sites. `scripts/icon-names.json` holds 84 icon names in 27 files, chosen by rendering the SVGs. These are behavioural names, not the original author's names. Details, the unnamed list (81 rows) and the full table are in `docs/EXPORT-NAMES.md`.
- **Regeneration `s`** passed check-tree (862 files, 0 issues), orphans strict, build, parity and the start check. A second run `t` gave the same digest `dddc5b91ccb17da973395acc29f8c91cdc729951d89e0870722f8f67527c9d41` and identical files. `source/modules` and `source/recovery.json` were replaced by it (no overlay). Rollback: the previous committed tree is the parent commit, plus local branch `local-backup-3e17aac`.
- **Tests.** `npm run test-unit`: 70 pass, 0 skipped.
- **Deviations.** Function and class exports are now declared, so they are hoisted: an export that was a `const` alias becomes available earlier, never later (faithful in practice, noted). Guarded unwrapping of text and attribute expressions in jsx-natural. Importer aliases `import { New as Old }` stay where `New` was already taken.
- **Not done.** About 81 exported or module-level generated names that were left on purpose (39 translation descriptors, uncertain ones, key-versus-local aliases; see `docs/EXPORT-NAMES.md`), minified function locals, the 52 `Api` or `SectionN` member uses, `(0, obj.fn)()` indirect callees, the 187-file import cycle, splitting the large files, ledger row dispositions. The 28 toolbox payloads stay opaque assets: the owner decided they do not count as webpacked code. Nothing was pushed to GitHub.
- **Still unverified.** Live services, Paddle and licence flows against real servers, react-draggable and idb-keyval versions.

## 14. Components, local names and file splits (2026-12-21, night)

Three new generator passes, all in `scripts/regenerate.mjs`, all re-run by `npm run recover`:

- **components** (`scripts/components.mjs`, spec `scripts/ui-spec.json`, names table `scripts/components.json`). Replaces the first design (759 one-to-one wrappers in 8 type folders, superseded). Now: (1) six primitives in `components/ui/` (`Button`, `TextLink`, `Field`, `FieldLabel`, `Stack`, `Text`) take look-alike elements as options (variant, rounded, scale, padding, state and so on). For each element a greedy cover picks, per option group, the largest option whose class tokens are all present; tokens nothing covers stay in `className`. The spec lists the option groups and is the only place to tune them. (2) A shape used 2 or more times with the same tag, class and id, and not already carried whole by a primitive, becomes a named component in `components/<Feature>/` (feature from the longest name prefix in the spec; otherwise `common/`). Named from the author's `data-element-id` or from the hand table. (3) Used once means inline: no one-off component is written. `data-element-id` stays at the call site. Elements with a spread attribute, a non-literal `className` or a name clash in scope are skipped (6 in the current tree).
  - Result in `x`: 362 files changed, 2806 elements, 2654 became a primitive with options, 152 use 32 shared components, 6 skipped. Module files 1881 to 1238.
  - **Deviation (documented, not hidden):** the class token SET of every element is unchanged but the token ORDER in the class attribute can differ, because primitives join their option strings. Browsers treat class order as irrelevant. Tests compare class sets and rendered markup with sorted attributes.
  - Honest outcome for feature folders: because one-offs are inlined, `components/` holds `ui/` (6 primitives and `cx.js`), `common/` (26) and 5 small feature folders (AiCharacters, Attachments, Login, Models, Plugins). Folders like `CloudFiles/` do not exist because no CloudFiles element is used twice.
- **locals** (`scripts/locals.mjs`). Scope-aware renames of local bindings from evidence (callback and event parameters, `catch` to `error`, state and setter pairs, destructured names, array callback receivers). 16,558 bindings renamed, 891 left alone (exported names, eval-frozen scopes, collisions), 3,153 given a neutral placeholder (`value`, `helper`, `Component`) because the code gave no evidence. Placeholders are not real names. `scripts/alpha-check.mjs` re-reads the tree before and after and proves that only binding names changed: 1,539 files, 0 differ (the `pre-locals` copy is deleted after the check).
- **split** (`scripts/split.mjs`). Self-contained declarations are moved out of big files (900 lines or more) into `<File>Parts/<category>/<Name>.jsx`. Exported names are re-exported with `export { X as Y } from`, so imports elsewhere still work. A cluster that is at least half of a file is not moved, because that only renames the file. Declarations used early in an import cycle stay where they are. Result in `v`: 4 files split, 404 declarations moved to 337 new files, 4,041 lines.

Verification for `v` and `w` (same machine, Node 22): check-tree 1881 files, 0 issues; orphans strict 0; `next build` compiled; parity (49 landing buttons, 33 trial buttons, 296 characters of trial text, multiline draft, reload restore, mobile viewport, 404) matched; unit tests 104 of 104; `diff -r` of `modules` between `v` and `w` empty, `recovery.json` identical.

Still open: see section 15 (the file-size list that stood here is out of date).

## 15. Splitting the eight largest files (2026-12-21, regenerations `z` and `ac`)

Generator passes run after `split`, all in `scripts/regenerate.mjs`: `extract-big`, `extract` (1000-line threshold), then `objectify` (1000) and a second `extract`, then a second `objectify` (1000) and a third `extract` (the second `extract` returns new hook results to the hubs). A file counts as big by its prettier-formatted line count (`bigFiles` in `scripts/extract.mjs`).

- **extract** (`scripts/extract.mjs`). `splitDeclarations`, `extractSections` (JSX sections of a component become child components), `extractHooks` (a run of hook calls becomes a custom hook), `extractFile` (depth cap 4), `extractDir`. A move is refused when the code uses `this`, `super`, `arguments`, `new.target`, `await`, `yield`, an outer-owned `return`, labels, assigns to an outer binding, or has hooks inside a JSX section. Free locals become props or an object parameter. Module-level bindings are exported from the parent and imported by the part. `relocate()` rewrites relative `import("./x")` strings when code moves folder.
- **extract-big** (`scripts/extract-big.mjs`). For hub files (1500 formatted lines or more): `extractMembers` (class members), `extractData` (a big object literal returned from a function), `extractFunctions` and `extractTopFunctions`, `extractReExports` (20 or more `export {} from` become an `export *` file), `extractHandlers` (handler bodies in a component).
- **objectify** (`scripts/objectify.mjs`). In a hub at 1000 formatted lines or more (was 1500 until regeneration `ak`), `const { a, b, ... } = useX({...})` (a hook from a `...Hooks/` folder that returns a plain object literal) becomes `const x = useX({...})` and uses read `x.a`. A name assigned later, or used as a JSX tag, stays in a small destructure. Callee positions use `(0, x.a)(...)` when the hook uses `this` or the value is imported. Groups of 4 or more `k={x.k}` attributes or `k: x.k` properties become `{...x}` only when the receiver has a closed object-pattern parameter (no rest, no `arguments`), no other attribute or key collides with a returned key, and the receiver does not read a returned key it would newly receive. Narrower interfaces let the second `extract` move more. Tested in `tests/objectify.test.mjs`.
- **Nested hook files.** `extractHooks` with `sameFolder` refuses a split when the new hook would be longer than 70 percent of the function it leaves (parameter lines count). Regeneration `aa` showed why: without this a hook file was split into a chain of four near-identical wrappers (`...RenderAvatarResultRenderAvatarResult...`). Test in `tests/extract.test.mjs`.
- **native-report** (`scripts/native-report.mjs`). Read-only survey that feeds `docs/NATIVE-ANALYSIS.md`.
- Result and checks: `docs/EVIDENCE.md`, addendum for `z` and `z2`. Digest `303e6abb61db5b19ee2c95210dc4d36124d2225698b021585bb6363214ee6387` (regeneration `ac`; `ad` repeated it), 1384 module files, unit tests 129 of 129, parity matched, build, audit, orphans strict and `npm run test-start` pass.
- Sizes now (formatted lines, regeneration `ak`): ChatComposer 1189 (was 1359), ChatPage 1364, ChatWorkspace 922 (was 1036), ModelResponseGenerator 703, PageMetadata 443, CustomModelEditor 407, Session 194, builtInModels 27 (all under 1500).
- Deviations: see the evidence addendum (child-render evaluation, wide interfaces, import cycle 234 files, inferred names, `impl.call(this, ...)` for moved members, data evaluated in its own module, redeclared private temporaries).
- New deviation from `objectify`: hook results are read as `x.name` at the use site, spreads pass every returned key to a closed-pattern receiver, and risky callees use `(0, x.a)()`. `ChatComposer` is under the target, but its hook interfaces are still very wide (about 300 values). About 13,600 uses of neutral placeholder names remain; local names are inferred, not original. The import cycle is 236 files (was 234). Rollback copies of the earlier trees are on the machine that ran the work only.

## 16. Render helpers become components (2026-12-21, regenerations `ae`, `af`, then `ag` and `ah`)

New generator pass `scripts/render-components.mjs`, run in `scripts/regenerate.mjs` after the last `extract` and before prettier. The `views` pass had made `renderX({ ... })` functions. This pass turns a helper into a component `X` and its calls into `<X ... />`.

- A helper converts only when it is `export function renderX(param)` with no param, one identifier or one object pattern, and has no hook call, no `this` or `arguments` of its own, no `await` or `yield` of its own (an `async` callback inside is fine). The file must be imported only by name (no default or namespace import, no `export *` or re-export, no dynamic `import()`). The helper must not be used in its own file.
- Every use must be a direct call with one object literal (or none), in a JSX child slot or returned from any synchronous function (not `async`, not a generator), through `? :`, `&&` and `||` only. Keys must be plain names and not `key` (`ref` is allowed, React 19 passes it as a prop); spreads are kept as `{...x}`. The new name is `X`, or `XView` when `X` is taken; it must be free in the declaring file and at every call. If one use fails, the helper is left unchanged everywhere.
- Result on the real tree: 44 candidates, 43 converted (43 call sites). First version (`ae`) converted 37; the second round (`ag`) added returns from any sync function, `ref` props and the `XView` fallback and converted 6 more. 1 is left because it is re-exported (`renderFeatureDescription`, two positional parameters). 1 `export function render*` remains, and 4 local `render*` props (`renderHeader`, `renderMessage` x2, `renderTextContent`) were not touched.
- Tests: `tests/render-components.test.mjs` (23 tests; render before and after with esbuild and react-dom/server, plus refusals for every rule above). Unit tests are now 152 of 152.
- Checks on `ag`: check-tree 0 issues (1390 audit files), orphans strict 0, build, parity matched (49, 33, 296), `npm run test-start`; `ah` repeated the digest. Only 11 module files differ from `ae`.
- Deviation (intentional, small): the helper body now runs in the new component's own render, one level deeper in the React tree. Output markup is the same; component identity and re-render boundary are new. Not verified in a logged-in session.

## 17. Last open items (2026-12-21, regenerations `ai`, `ak` and `al`)

The four items the user asked for at the end of section 16, and what was done.

- **Last render helper and the 4 local render props.** `render-components` now follows re-exports, so `renderFeatureDescription` converts. Result on `ak`: 44 of 44 candidates converted, 47 call sites, no `function renderX` left. The 4 local `render*` values (`renderHeader` in `ChatSidebar`, `renderMessage` x2, `renderTextContent`) are kept on purpose: they are render-prop callbacks passed to a child that calls them with positional values, which is a normal React pattern and not a helper called from JSX. Faithful.
- **Narrower hook interfaces.** `objectify` now starts at 1000 lines (was 1500) and runs twice, with a third `extract` after the second. `ChatComposer` went from 1359 to 1189 lines and `ChatWorkspace` from 1036 to 922. `ChatComposer` now holds 3 hook results read as objects (`selectArtifactResult`, `isDragActiveResult`, `maxLengthResult`) plus 3 remaining destructures. The hook parameter objects are still wide; a count of values per interface was not measured, so "narrower" here means fewer destructured names in the hub, not a smaller contract. `ChatPage` is an export hub (no wide hook call), so nothing was narrowed there.
- **Bug found by parity, fixed.** The second `objectify`/`extract` round named a new hook `useChatComposerPart4`, which overwrote an existing file of that name that another hook still imported (runtime error `Cannot read properties of undefined (reading 'allPlugins')` in the parity run of candidate `aj`). `extractFile` now seeds its name sets from the `...Hooks/` and `...Sections/` folders on disk. Test: `tests/extract.test.mjs`, "a hook or section file already on disk is never overwritten" (fails without the fix, checked).
- **`history.replaceState`.** Intentionally NOT replaced. 13 uses in 8 files only change the hash. The Next router would fire route events and change `history.state` (`__N`), the logged-in flows cannot be verified here, and the brief says not to change behaviour. Documented as an intentional non-change.
- **Neutral placeholder names.** `scripts/locals.mjs` has a new rule: a parameter takes the name its callers agree on (all references are direct calls, same plain name or member name; never for exported functions, functions used as values, spreads or rest). It also accepts optional calls as callbacks (`tag`). Fallback names (`value`, `helper`, `Component`): 3036 (was 3153). Names are inferred, not original. 5 unit tests.
- **Checks on `ak`:** digest `94ffc7348d2afb39403e1e42db5a43c1cb49246ba5efa3041cfb8b073af92e02` (`al` repeated it), check-tree 0 issues (1391 audit files), orphans strict 0 (1391 modules), `next build source`, parity matched (49, 33, 296), `npm run test-start`, 163 of 163 unit tests. Import cycle 236 files.
- **Not verified:** the logged-in app, sending chats, storage migrations, billing and live services were not exercised. The 28 toolbox payloads are not webpacked code and were not changed.

## 18. Merging repeated markup, with class order kept (regenerations `ap` and `aq`)

Request: one component with different parameters for look-alike markup (for example the `@container` grid in `ModelSettingsDialog` and the `@[600px]` grid in `Memories`), across all files and any pattern, with class order kept.

What changed (generator, not hand edits, so regeneration keeps it): `scripts/components.mjs` covers each element's class tokens only with option runs that are contiguous and in the option's own order, and checks the rendered string equals the original; `ui/ordered.js` joins props in call order; `Stack` and `Text` gained about 110 option groups (responsive container and grid, spacing, borders, sizing, text styles); `scripts/svg-icons.mjs` shares the svg and stroked-path boilerplate (`SvgIcon` 250, `StrokePath` 205); a tag plus class used 2 or more times becomes a named shared component that keeps each call's own `data-element-id` and props (150 files in `components/common`, names in `scripts/components.json`); `scripts/survey.mjs` repeats the counts.

Results: the active tree is regeneration `ap`, digest `77d0bb8e6be8d6078c6a24466f807943c5e6364ad76eb5e522422fa791cb89b1`; a second run, `aq`, gave the same digest. Build, audit (0 issues), orphans (0), parity (49 33 296, landing controls matched), startup test and 175 unit tests pass. Rollbacks kept outside the project: `modules.pre-ap` and `recovery.pre-ap.json`.

Deviations (full list and the hand-review list in `docs/COMPONENT-SURVEY.md`): elements whose option tokens are interleaved stay plain rather than being reordered (about 365 buttons); dynamic `className` (915), spread elements, plain `svg` and `path` with `fill="currentColor"` stay inline; 93 two-use shapes are not named yet. Not verified: pixel identity of licensed app screens.

## 19. Stale utility names and self-calling wrappers (regenerations `ar` and `as`)

Report: sending to an OpenAI-compatible endpoint failed with `(0 , undefinedBinding9.BU) is not a function` in `getLastHumanMessage`.

Cause 1, stale member names. Turbopack sometimes keeps a duplicate alias of a module (`module3572872 = module357287`). `restore.mjs` read the alias digits as a module id, `pascal("")` gave `undefined`, and the regex-based member rename never reached accesses through the alias. Four accesses kept their minified keys: `ModelResponse.jsx` `.BU` (now `getMessageText`), `useFileUploader.jsx` `.mC` (`uploadChatFile`), `deleteSyncedBlobsViaCloudStorage.jsx` `.kk` (`resolveApiOrigin`) and `.q9.BLOB` (`resourceTypes.BLOB`). Fix: `scripts/utility-aliases.mjs` resolves aliases by binding (`aliasedModule`) and renames members through scope bindings (`renameUtilityMembers`), so direct, indirect, shadowed and cross-module aliases are handled; shadowed names are left alone. The `(0, fn)(...)` call form is kept. Other `.BU`-like keys (DocumentPreview, ToolboxPayloads, ImportDataDialog) belong to other objects and were not touched.

Cause 2, found while testing the send path: `extract-big.mjs` named an extracted handler after the local that held it, so the wrapper `let appendReplyAndSubmit = (...args) => appendReplyAndSubmit({...}, ...args)` called itself and the import was pruned. Sending overflowed the stack; saving a custom model (`CustomModelEditor.jsx` `handleClick2`) had the same bug. Fix: `uniqueName` also avoids names bound in the enclosing scopes. The extracted files are now `appendReplyAndSubmit2.jsx` and `handleClick22.jsx`.

New gates (regeneration fails on them): `scripts/api-contract.mjs` checks every member access on an object table (getter keys) against the table's real keys, and flags any function whose body only calls itself. `scripts/utility-audit.mjs <modules>` lists all 31 utility-name entries with their consumers; all 31 are in the table and used, 0 stale on the new tree. `npm run test-send -- <roots>` serves a mocked OpenAI-compatible SSE endpoint (no network, fake key) and asserts the Authorization header, the last user message, the model id and the shown reply; it passes on `../src` and the new tree with identical payloads and failed on the old tree. Unit tests: 202 (alias, contract, self-call and naming cases added).

Not verified at runtime: file upload and cloud blob deletion need a signed-in cloud account and licence state, so they are only checked statically by the contract gate.

Results: the active tree is regeneration `ar`, digest `3c259c6729ab35b461d55dbb064edc4a7d0c9f3e10e7bdcacd086a65931e5d36`; a second run, `as`, gave the same digest and an identical module tree. On the promoted tree: unit tests 202 of 202, audit-source 1518 files and 0 issues (new contract and self-call gates included), orphans 0, utility audit 31 entries, 146 table keys, 0 stale, `next build source` exit 0, parity matched (49 33 296), `npm run test-start` no page errors, `npm run test-send -- source/out ../src` passed with identical request payloads (Authorization header, roles system and user, last user message, model id, stream, reply shown). The previous tree `ap` failed the send test (stack overflow). Rollbacks outside the project: `modules.pre-ar` and `recovery.pre-ar.json`.


## 20. CommonJS wrappers, minifier literals, Tailwind reference and a steadier appearance check (regenerations `au` and `av`)

New passes, in pipeline order after `svg-icons`:

- `scripts/unwrap-cjs.mjs`: the 66 modules that still used a CommonJS wrapper (`const options = { exports: {} }; options.exports = ...`) now declare their value directly (`const SupportedLocaleCatalog = [...]`). One module built its exports property by property and is rebuilt as an object. Tests: `tests/unwrap-cjs.test.mjs`.
- `scripts/literals.mjs`: minifier literals back to plain code across 454 files: `!0` and `!1` to `true` and `false` (1478), `void 0` to `undefined` where no local `undefined` exists (401), and literal-first equality checks flipped so the variable comes first (2595, only `===`, `!==`, `==`, `!=`, which are symmetric). Indirect calls `(0, x.y)()` are kept on purpose because rewriting them changes `this`. Tests: `tests/literals.test.mjs`.

Appearance check (`scripts/parity.mjs`), made steadier. Repeated runs on the already promoted tree failed at random spots, so the failures came from timing, not from the code:

- the composer's autofocus landed before or after the reading (focus ring); focus is now cleared on both sides;
- the model comparison demo moves its highlighted avatar every second; the reading now waits until both the logo strip and the demo are at their first step;
- images are loaded (lazy ones too) before reading;
- the page clock is paused for the reading, so a timer still pending never fired on one side; the check now waits 1.5 s with the real clock first;
- elements with zero width or height paint nothing; up to 4 of them may differ between the two sides (reported as a warning), more is still a failure. Visible elements are compared strictly, in order, as before.
- `PARITY_RAW=1` prints the differing style properties and text; `PARITY_CLASS=1` prints sorted class lists, for diagnosis only.

Tailwind: see "Styles" below. At this point the build still shipped the original's compiled CSS.

Component survey, this round (see `docs/COMPONENT-SURVEY.md`, "Repeated shapes left after regeneration au"): 397 files, 4497 elements, 120 shared components, 94 layouts, 44 render helpers turned into components. The remaining repeated shapes are listed there; none was merged in this round.

Results: the active tree is regeneration `av`, digest `dad0e05b4cb8b14e7f2ebf185d70c8259c6e8c5f46184b861a0641a324b8e773`; regeneration `au` gave the same digest. On the promoted tree: unit tests 219 of 219, audit-source 1483 files and 0 issues, orphans 0, utility audit 31 entries, 146 table keys, 0 contract errors, `next build source` exit 0, parity matched (49 33 296, appearance entries 2701 417 2636) on the second of two runs, `npm run test-start` no page errors, `npm run test-send -- source/out ../src` passed with identical request payloads. The first parity run on the promoted tree failed once on the landing look: a `textarea` box at 530,0,750,24 appeared in the rebuilt page at element 322 of 2521 and not at that spot in the original. This looks like the hidden measuring textarea used by the auto-growing input, caught at a different moment; it is recorded as an open timing flake, not fixed. Rollbacks outside the project: `modules.pre-av` and `recovery.pre-av.json`.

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

## 22. Reusable components, native imports, readable names (2026-12-22, regenerations `ba`, `bb`, `bc` and `be`; `bf` and `bg` on 2026-12-25)

Twelve passes were added after `ns-calls` in `scripts/regenerate.mjs`:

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

The passes in this table are covered by the unit tests in `tests/` (some share a file: `presets`, `class-components` and `local-calls` are in `readable-components.test.mjs`). Classes may be reordered, never added or lost, so the appearance is unchanged.

Rebuild: `npm run recover -- --input ../src --output ../rebuild-7`. The last line must end in `d04d9afa7948b18950552af4900e33d6477ed201937e82b287dcd6cc738470f4`. The output folder must not exist yet.

Digests: `ba` `35896abdd1bebd541b89959fab11d3db01075722bc73dca47b8a791766c16532` (rebuilt from the original export on the owner's Mac with the same result), `bb` `621d67ade1dd537035bdded8e4c15e1f3e961686973b3d567b823bd9997eaab0`, `bc` `69e676dc1ce69563621b6a0729185e713f128163b04296ad8593d141b5bad402`, `be` `48db6eda59ef88be45ffb88265b6836546a7dae70fb68c6f6e942656721b35d1`, `bf` `41c4d47354c59e799f20e2bcb08f87b040121f71401fafc65aed63918e7fe6ba`, `bg` (active) `d04d9afa7948b18950552af4900e33d6477ed201937e82b287dcd6cc738470f4`.

Checked on this tree (`bg`, 2026-12-25, Linux sandbox, Node 24): unit tests 306 of 306 (six are skipped unless the original export is at `../src`), `check-tree` (1542 files, 0 issues), `orphans --strict` 0, `next build`, `npm test` (appearance entries 2701, 417, 2636), the mocked send-message check, `test-start` with the server running, and 2851 class combinations compared before and after the looks pass with 0 differences. Applying the looks pass again to the same input gives the same digest.

Not run on this tree: the full rebuild from the original export, and the signed-in comparison (`npm run test-account`). The signed-in comparison was clean on the first version of this round (39 screens, 22258 elements, 23 requests; and 12 screens, 6728 elements, 8 requests; 0 differences in both). The second looks round and the `process` import fix came after it.

**Long commands go to the owner.** The full rebuild (13 minutes or more) and `npm run test-account` are not run in the sandbox. Hand over the command and the expected output; the owner runs it and reports back.

The original for these comparisons is `src/` from the public TypingMind/typingmind repository (commit `7e7be57`), static build `FyICPhe88Xy1iSb6TIEv7`.

**Looks pass (2026-12-25, `bg`).** `bf` still had elements such as `<MenuButton className={joinClassNames(...)}>` with long class lists, for example in `ModelPicker`. `scripts/looks.mjs` turns them into components:

- `MenuTrigger`, `MenuPanel`, `PopoverTrigger`, `PopoverCard`, `OptionList`, `OptionRow`, `ComboboxField`, `GrowingTextArea`, `Dropdown` and `PopTransition` replace raw Headless UI parts.
- `Anchor`, `TableCell`, `TableHeader`, `SummaryLine`, `Preformatted`, `CodeText`, `Label`, `List`, `DialogTitleText` and `Box` replace plain elements with named classes.
- `Stack`, `Text`, `Button`, `Field` and `ThemedButton` gained option names for class groups that were still written out.

An element keeps its set of classes, its props and its place in the React tree. Classes without a name stay in `className`. The pass stops when one name would stand for two sets of classes. It reads formatted code, so it runs between two prettier passes. To name more, add to `scripts/looks-table.mjs`.

What is left: 605 elements with 5 or more classes, mostly one-off designs (landing page, pricing, sidebar) and icons, and 2518 with 1 to 4 classes. A name for a one-off list would say less than the classes do.

**Signed-in comparison.** `npm run test-account` (`scripts/account-screens.mjs`) signs in with a made-up account through the real email and code form, opens the screens that need an account, and compares visible text, element boxes, styles, page errors and requests with the original. All `/api/` calls are answered locally with fixed data; other non-local requests are aborted.

**Leftover imports.** The bundler's `process` import became the plain global, and three bare `import "process"` lines that remained (`ModelResponse`, `PresignedResourceFetch`, `DynamicContextManager`) are now dropped by `shared-helpers.mjs`. `check-tree` would have stopped a full rebuild on them.

Second naming round (2026-12-25, `bf`): the remaining generic names were read in context and named in the `more` table of `scripts/hand-locals.json` (182 files). It runs after `locals`, and its places (`value#2`) count what `locals` leaves. Only names changed: the pass compares the code before and after and stops on any other difference. Less certain names, inferred from little context: `isAppDialogOpen`, `recordPromptUse`, `isRequestPending`, `lastLicenseReminderAt`, the `pluginID` in `ChatComposer` and the `tag` in the training examples. A formatting check on the 89 multi-line objects that contain a renamed variable found none that a rebuild would be expected to lay out differently.

Not verified: live AI providers, real cloud sync, licence activation and payments. Screens behind a login are only compared with a made-up account and fixed answers. Names are inferred, and 10 local variables (in 9 files, named `value` or `handler`) keep that name because it is accurate there or is the real prop name. The previous record said 406 in 199 files; a recount before this round found 380 in 189, and the difference is not explained. The full rebuild from the original export has not been repeated for `be`, `bf` or `bg`: `be` comes from the steps after the module recovery, run on the recovered files of `ba`, and `bf` is `be` with the `more` table applied and the changed files reformatted. `bg` is `bf` with the `process` import fix, then the looks pass and prettier. The command above settles it.

Fixed on the way: scripts did nothing when the project folder name contained a space or `%20` (they now compare with `pathToFileURL`, enforced by `tests/folder-names.test.mjs`), and the appearance check waits for the page to settle.

To name more variables: add `"file": { "currentName": "newName" }` to `names` in `scripts/hand-names.json`. The pass stops if a name would collide.

## 23. Named pieces, unbundled code, plain names (2026-12-25, tree `bh`)

Section 22 describes `bg` (digest `d04d9afa7948b18950552af4900e33d6477ed201937e82b287dcd6cc738470f4`). Its rebuild digest no longer applies: three passes now run after `looks` in `scripts/regenerate.mjs`, each followed by prettier.

| Pass | What it does | Result |
|---|---|---|
| `pieces.mjs` | Every element with a long list of looks gets a named component. Repeated designs are shared and take parameters | 881 elements use 325 shared components in `components/{layout,text,icons,fields,buttons,menus,common}`; 1531 one-off components sit in 359 `<File>Elements.jsx` files |
| `unbundle.mjs` | Takes apart comma chains, functions called on the spot and the bundler's lazy module wrappers | names in `scripts/unbundle.json` |
| `plain-names.mjs` (calls `message-names.mjs`) | Values, props and list entries are named after what they hold | 1909 values and 836 properties; hand choices in `scripts/plain-names.json` |

Rebuild: `npm run recover -- --input ../src --output ../rebuild-8`. The last line must end in `2ddd547c37bcd26a1c3e7888386ec37841c894956009744ed7ef9be567db6779`. The output folder must not exist yet.

Checked on `bh` (Linux sandbox, Node 24): unit tests 317 of 317, `check-tree` 2220 files and 0 issues, orphans 0, `next build`, `npm test` (2701, 417, 2636), `test-send`, `test-start`. Running the three passes on `bg` gives this digest exactly.

Not run on `bh`: the full rebuild from the original export and `npm run test-account`. The owner runs both. The owner reported on 2026-12-25 that the build and test commands for `bg` ran fine.

Open:

- About 150 bindings are still called `_`, `_Viewa`, `WidthHeightView` or similar (some `_` are Lingui's own idiom and stay), and about 55 components have a made-up name such as `AccountView2`. `plain-names.mjs` leaves 3175 dull but readable names (`item`, `result2`).
- About 30 files are named after a variable, for example `handleUrls.jsx` and `readOVERRIDESYNCENDPOINT.jsx`.
- 22 assignments inside expressions, and seven lazy wrappers (six kept because of load-order cycles, plus `DynamicContextManager`).
- `plain-names.mjs` and `message-names.mjs` have no unit tests yet.

## 24. From recovered source to maintainable application (2026-12-25)

The owner supplied a conversion plan (`convert.md`: "Architecture & Simplification Report") with eight phases and approved it. The rule throughout: what users see, what is stored and what is sent do not change.

| Phase | Status | Result |
|---|---|---|
| 0. Baseline | Done | Tag `recovery-baseline`, [docs/BASELINE.md](docs/BASELINE.md). |
| 1. Architecture measurements | Done | `npm run architecture`; `npm run check-architecture` fails when things get worse. |
| 2. Utilities | Done | The 117 `ChatUtilitiesParts` files became modules by responsibility, with tests. Every saved setting is declared once, beside its feature. |
| 3. Models as the pilot feature | Done | The picker is split into small pieces, its selection rules are plain tested functions, and it is compared with the original click by click. The custom model form passes its state as one `form` object. `useModelSettings` holds the model settings; the composer has one state for the open dialog (`useComposerDialogs`). |
| 4. Chat composer | Done | State is shared through scoped contexts instead of the layout. Generation, submission, editing and selection have their own hooks. Compared with the original by `npm run test-messages` (22 steps). |
| 5. Feature folders | Done | `source/modules` is gone. Everything lives in the folders of section 3. |
| Import loops (from phases 5 and 7) | Done | None left. The last one, in the canvas editor, went when its nodes and Markdown rules got their own files. |
| 6. UI system | Done | About 310 files used by one feature moved from `shared/ui` to `features/<feature>/ui`; 31 one-line text styles became `Text`; icons live in `shared/icons`. Repeated fields, sliders, dialogs, headers and copy buttons are shared components with parameters. |
| 7. TypeScript and enforcement | Done as planned | Import rules (no exceptions), loops and prop count are enforced. The core data is described in `shared/types` and checked by `npm run typecheck`. All source files are TypeScript except the four route files in `source/pages`. |

| Measure | Baseline | Now |
|---|---|---|
| Files | 2224 | 2652 |
| Groups of files that import each other in a circle | 45 (largest 245 files) | 0 |
| Re-export statements | 305 | 15 (14 are the lines of `libraryIcons.js`) |
| `.jsx` files without JSX | 617 | 19 |
| Short files with one user | 740 | 707 |
| Files in `shared/ui` | not measured | 249 (586 before phase 6) |
| Component calls with more than 30 props | 35, widest 246 | 16, widest 62 (`ChatComposer`) |

The prop limit in `check-architecture` is 62, today's widest call. Lower it when that call gets smaller; do not raise it. Two wide calls stay as they are on purpose:

- `ChatComposer` (62): these are the workspace page's own values, needed by different parts of the composer. Grouping them would move the list, not shorten it.
- `MemoizedMessageHistory` (52): it is wrapped in `memo`, which compares each prop. Reading contexts inside it would make it render again on every change of those contexts.

### Styles in place, readable texts, fewer own helpers (2026-12-29, `tpm-rebuild-27.zip`)

The owner approved a plan of seven steps. Steps 1 to 6 keep looks and behaviour. This update holds steps 1, 3 and 4.

| Step | State |
|---|---|
| 1. Small leftovers, safe library swaps, duplicates | Done |
| 2. A real Tailwind build in place of the recovered `styles/site.css` | Done, see "Styles" below |
| 3. Fold single-use components back in, remove the second styling system | Done |
| 4. Readable text in the code | Done |
| 5. Shared state for chat and workspace, then better types and names | To do |
| 6. Clean up files, setup and tests | To do |
| 7. Riskier library swaps and upgrades | To do |

### Shared state (update 29)

Wide components take typed groups instead of long lists of inputs: `chat/sidebar/sidebarTypes.ts`, `chat/conversation/messageHistoryProps.ts`, `OrganizationSignIn` and `ChatItemActions`. A group handed to a memoised component has to stay the same object until something in it changes: build it with `shared/hooks/useStableObject.ts`. Still wide: `ConversationMessages` (43) and `AttachmentItem` (33).

### Styles (update 28)

`npm run build` and `npm run dev` compile the styles from source. Change them here:

| File | What it holds |
|---|---|
| `source/tailwind.config.mjs` | Breakpoints, the Inter font, text styles for `prose`, plugins, the folders Tailwind reads class names from |
| `source/postcss.config.mjs` | Runs Tailwind and autoprefixer. Next.js runs it from `source/`, so it needs no paths |
| `source/styles/globals.css` | Tailwind's three layers and our own CSS, in sections |
| `source/styles/markdown-editor.css` | The message editor |
| `source/styles/fonts.css`, `source/styles/fonts/` | Inter |

The styles of `katex` and `react-tooltip` come from their packages. `source/pages/_app.jsx` imports everything, and the order matters.

- `npm run check-styles` compiles the styles and compares them with the original's stylesheets, one selector at a time: 0 differences on 3,764 styles. It also checks the order of rules that one element can have at the same time. 1,140 styles that no code uses are left out. Intended differences are listed with a reason in `expected` in `scripts/check-styles.mjs`; add to it when you change the design.
- `scripts/appearance.mjs` skips one variable, `--typing-animation-width`. The original sets it on every page for an animation no code uses.
- Tailwind only finds class names that are written out in full. Never build one from pieces (`"w-" + size`). `npm run check-styles` fails when a component does.
- The texts in `source/i18n/messages` are not scanned (11 MB, no class names).
- The old compiled files (`site.css`, `app.css`), the hashed fonts in `public/media/` and the reference folder `tailwind/` are gone.
- `scripts/prepare.mjs` still writes a `site.css`. It belongs to `npm run recover`, which rebuilds the first recovery stage in another folder.

- **Styling: write Tailwind classes in `className`.** The props that stood for classes (`gap="2"`, `layout="rowCenter"`) are gone, with `Box`, `Stack`, `Text`, `SvgIcon`, `ordered.ts` and their tables. What is left is a small `variant` on `Button`, `Field` and panels (`buttonLooks.ts`, `fieldLooks.ts`, `panelLooks.ts`). A shared component that sets classes itself merges the caller's with `joinClassNames(own, className)`.
- **A component used once lives where it is used.** 945 wrappers are written out in place, about 540 moved into the file that uses them. 167 `*Elements.tsx` files became 4.
- **Texts are their own id:** `<Trans id="Copy Content" />`. All 5,056 places and 16 catalogs changed together. Ten texts with two meanings carry a suffix such as ` (tab)`. New text: write the English sentence as id and add it to the catalogs in `i18n/`.
- **Icons:** 189 of 224 are made with `shared/icons/createIcon.tsx`.
- **Libraries in place of own code:** lodash `debounce` and `isEqual`, `structuredClone`, `nanoid`, `tlds`. `react-fast-compare` and `react-slick` are no longer dependencies.
- **How it was checked:** 1,489 components drawn before and after with made-up props. That found mistakes of the clean-up (classes passed inside option objects in the agent and model selectors, folder menu colours, one icon size, a search label), all fixed. The remaining differences come from props that changed on purpose or from the made-up values.
- **Known, not changed:** `public/sw.js` compares `url.pathname` on something that already is a pathname, so its offline cache never works. The original has the same bug. Fixing it changes behaviour, so it waits for the owner's OK.

### Small files merged, and three fixes (2026-12-29, `tpm-rebuild-26.zip`)

- **Three mistakes of the rebuild, fixed.** The type checker pointed at them; each was compared with the original. No test covers them.
  - `features/workspace/WorkspaceMain.tsx`: "Use prompt" on the Prompts page called `push` on something undefined, so it would crash. It uses the router again.
  - `features/workspace/WorkspaceLayout.tsx`: the browser tab never showed the name of the open chat. The title was read from a name that did not exist.
  - `features/workspace/dialogs/LicenseKeyDialog.tsx`: the dialog got the wrong function for checking a licence key, so entering a key there would fail.
- **243 small files merged** into the one file that used them: 2,930 files became 2,688 (one new: `features/chat/generation/generatorTypes.ts`). The list is in `docs/RENAMES.md`. Rule for new code: a helper or component with one user goes in that user's file, until a second file needs it.
- **`any` went from 5,389 to 5,115.** New shared types cover memories, billing, limits, cloud files and provider replies. Three guessed types were wrong and are corrected: `fallbackModel` is a model id, `currencyCode` and `blobURL` are strings.

### Components in TypeScript (2026-12-27, `tpm-rebuild-25.zip`)

- **All components are `.tsx`** and are checked by `npm run typecheck`. Imports name the extension. Types are imported with `import type`.
- **The four files in `source/pages` stay `.jsx`.** Next.js switches on its own TypeScript setup when it finds a `.ts` or `.tsx` file there: it writes `source/tsconfig.json` and runs a second type check inside the build. The four files are short and hold no logic.
- **`any` went from 8,196 to 5,389.** 1,743 files have none. Typed by hand: the reply generator (`ModelResponseGenerator`), plugins and their functions, prompts, custom models, Claude's streamed message, chat entries in storage. `composerTypes.ts` is new and holds the composer's shared types.
- **`check-architecture` skips `import type` when it looks for loops.** Such an import is erased before the code runs. The rules on which folder may import which still count it.
- **`typecheck` asks for up to 3 GB of memory**; it uses about 1.3 GB, more than Node allows by default on a small machine.
- **Changes to running code, 18 files, same behaviour:**
  - Unused imports removed in 10 icon and marketing files, `AgentsPageElements` and `ChatInputActions`.
  - An object key written twice, of which the first had no effect, removed in `McpConnectorProvider` and `ConnectorSetupDemo`.
  - `React.default.x` is now `React.x` in `ArtifactCardsAndSearchSources` and `ProviderSettingsProviderList`.
  - `className` is `undefined` instead of `false` in `TitleWithDescriptionElements`.
  - `getLastBlock` replaces a repeated expression in `ClaudeMessageConversion`.
- `scripts/idioms.mjs`, `tidy.mjs`, `alpha-check.mjs`, `literals.mjs`, `give-names.mjs` and `utility-audit.mjs` belong to the recovery and only read `.jsx`. They are not part of any check.

### Fixes after the owner's run of update 23 (2026-12-26, `tpm-rebuild-24.zip`)

- **New chat button.** `NewChatButton` was written by hand and left out `px-2 ps-3 pe-4`. They come before `!px-2` and change nothing on screen, but the browser tests compare the set of classes of every element with the original. Keep classes like these. All 61 sweep differences and the two in `test-editors` were this button.
- **Landing page test.** Three demos on that page loop on timers. `scripts/parity.mjs` waited for two of them, so the deep research demo could be at another step on each site. It now stops the page clock and moves it forward 200 ms at a time until all three are at their first step.
- **Wider drawing check.** 3230 of 3274 components were drawn to HTML before (`tpm-rebuild-22.zip`) and after, also the ones whose props changed; earlier it was 776. With the button mistake put back, the check reports it. 73 components differ when drawn alone, because their props changed (a caller now passes a named prop in place of a class), because of random ids, or because of placeholder values; the first difference of each was read by hand. 11 changed components cannot be drawn alone and were read by hand. No other lost class was found.

### Class strings become components (2026-12-26, `tpm-rebuild-23.zip`)

The owner pointed at class strings with conditions inside `ModelListRow`, `ModelList` and `ModelSelector`. The whole of `source/` was searched for the same pattern. This comes before the components get types, so that props are typed once.

How it is done now:

- An element with its own look is a named component, in `<File>Elements.jsx` beside the file that uses it, or in `shared/ui` when several features use it.
- A state is a prop (`selected`, `locked`, `size`, `tone`, `look`), not a class string that the caller builds. The strings are in a table inside the component.
- Most helper functions that only returned class strings are gone; 5 are left.

New shared pieces:

| Component | Used for |
|---|---|
| `menus/SearchableSelector` | The model and the AI agent selector |
| `menus/ComboboxSearchPanel`, `menus/ComboboxListOption` | The agent and prompt lists of the message box |
| `ToggleSwitchControl` (`look`) | The switch in `ConfigurableToggleSwitch` and `LabeledToggleSwitch` |
| `buttons/ComposerIconButton` | Every icon button of the message box |
| `buttons/DangerConfirmationButton`, `buttons/LayoutSwitchButton`, `UnderlinedTabButton`, `SubmitButtonRow`, `DisclosureChevron` | Repeated markup in several features |
| `blocks/WarningAlert` (`tone`) | Warnings and errors |
| `EmptyLibraryHighlights` | The empty agent and prompt library |

About 30 conditions are left on elements inside a larger component (an icon size, one spacing or visibility class). They are short and read better in place.

**The orphan test.** `scripts/orphans.mjs` had learned to read `.ts` files in update 22 and also counted `.d.ts` files, which nothing imports. Declaration files are skipped now, with a test.

### Plain logic in TypeScript (2026-12-26, `tpm-rebuild-22.zip`)

No `.js` file is left in `source/` outside `public`. `npm run typecheck` reports 0 errors and must stay at 0.

Rules for `.ts` files:

- Write the extension in imports: `./sync.ts`, `./ModelPicker.jsx`.
- Import types with `import type`.
- Use only syntax that can be erased: no `enum`, no `namespace`, no parameter properties. The unit tests load these files in Node directly.
- Use `declare name: Type;` for a class field that the constructor or a parent class sets. Without `declare` the field is reset to `undefined`.
- Browser globals of the app are described in `browser-globals.d.ts`.

The conversion changes types, not behaviour. The running code was compared with update 21 after removing the types: 708 files are the same and 37 differ, each on purpose:

| Difference | Why |
|---|---|
| `retrieveOpenAIResponse.ts` uses the model name from the error message | **Bug in the original, fixed.** When OpenAI refused the model of a background answer, building the message failed on an undeclared name, so the reader never saw it |
| `Math.trunc` for `parseInt` on numbers, `Number(date)` in sorting, text passed to `setItem` | Same result, correct types |
| Duplicate object keys and negated calls whose result nobody read are gone | No effect |
| `useRef(undefined)`, `createContext(undefined)`, clearer parameter names, declared class fields | No effect |

`check-tree` no longer allows undeclared names anywhere.

### Last round: large functions, names and a passkey bug (`tpm-rebuild-20.zip`)

**Bug fixed.** Two functions of `@simplewebauthn/browser` were swapped in the rebuild from the start. `features/account/registerPasskey.ts` and `features/authentication/MfaProofForm.jsx` called the "does this browser support autofill" check instead of `startRegistration`, so a passkey could not be added. `features/organization/useOrganizationSignIn.ts` had it the other way round, so passkey autofill never started. Confirmed against the original export (`1gq3qq9b0opqh.js`: module 381705 is `startRegistration`, 877834 is `browserSupportsWebAuthnAutofill`). All other named imports from packages were looked through and fit their use.

| Area | What changed |
|---|---|
| Large screens and hooks | Split into named parts next to the screen they belong to; ten functions over 250 lines are left on purpose |
| Workspace | `useWorkspaceData`, `useWorkspaceActions`, `useWorkspaceChatActions`, `useWorkspaceChatItemActions`, `actions/subscribeToSyncEvents.js` |
| Repeated markup | Pricing table, provider cards, pinned agents and onboarding checklist use one component with parameters. Four small pairs of similar markup are left in the whole app |
| Variables | About 580 local variables called `filtered`, `items`, `map`, `text`, `sliced` and so on are named after what they hold |
| Functions | 33 functions named after their inputs are named after what they do (`handleStoreQuery` is `searchMemories`), see `docs/RENAMES.md` |
| Numbers | 448 shortened numbers are written out (`1e3` is `1000`, `0x3200000` is `50 * 1024 * 1024`) |

**Compared old against new:** the storage migration for attachments (4,000 random cases, equal apart from repeated ids in one console line). The name and number changes were compared as syntax trees: only names, number spelling and import paths differ.

### Earlier round: repeated markup, screens and the plugin runner (`tpm-rebuild-19.zip`)

| Area | Where the pieces are |
|---|---|
| Buttons and icons | Buttons take `icon` and `loading` instead of an icon wrapped in a `<span>` (`shared/ui/withIconContent.jsx`). `MutedSpinner`, `ListMenuItem` and `ConfirmDeleteIconButton` replace copies |
| Tooltips | `shared/ui/tooltip.ts` builds the tooltip attributes (it replaced 164 copies in 118 files) |
| Styles | The `styled-jsx` leftovers are gone. The font and global rules are in `styles/fonts.css` and `styles/globals.css` |
| Requests and downloads | `services/api/fetchAsCloudUser.ts`, `services/api/responseError.ts`, `shared/utils/downloadFile.ts` (replaced 11 copies) |
| Settings lists | `OutputSettingSelect.jsx` with `outputSettingChoices.js` (format, tone, style), `ChatFilterChecklist.jsx` |
| Account | User panel, security, two-factor, linked devices, subscription, shared links, storage report: `features/account/` |
| Models | Model details, prices, custom model editor, `useOpenRouterImport.js`; the capability tests are a table in `customModel/capabilityProbes.js` |
| Agents, prompts, plugins, skills | Library cards, agent details, plugin manager, MCP connection form, skills import |
| Chat | Startup screens, dialogs, sidebar menus, conversation body, message history, several answers side by side, attachment viewer, sharing |
| AI providers | `gemini/buildGeminiContents.js` with one file per author of a message; `claude/buildClaudeRequest.js` and `readClaudeAnswer.js` |
| Running a plugin | `chat/generation/tools/pluginHandler.js` calls `runPluginFunction.js` (one function per kind of plugin) and `pluginOutput.js` (what the model is told, saving images) |
| Sync | `SessionProvider` is split; the effects keep their order |

**Compared old against new code, all equal:** Gemini conversations (20,000 random ones), Claude requests (37 scenarios), model capability tests (3,000 random setups), the plugin runner (20,000 random runs), sync (22 scenarios, run early in the round). One known difference: in the capability tests the prompt caching request is started last instead of first, in the same moment. Everything else, mainly screens, was only read and checked statically.

### Earlier round: large functions and icons (`tpm-rebuild-18.zip`)

| Area | Where the pieces are |
|---|---|
| Sync | `services/sync/`: `sync.js` calls one function per step (`buildSyncRequest`, `applyRemoteItems`, `mergeRemoteChats`, `applyRemoteUserSettings`, `checkChatUploads`, `resendItemsMissingOnServer`, `handleSyncErrorResponse`) |
| AI providers | `features/providers/{claude,openai,gemini}/`: preparing the history, building the request, reading the stream, reading errors and finishing the message are separate files |
| Writing a reply | `features/chat/generation/tools/`: choosing plugins, building messages, asking the model, summarizing, queue, errors |
| Data import | `features/backup/`: new IDs, attachments, merging, settings |
| Theme colours | `shared/themes/`: `getThemeStyles`, `accentThemeColors`, `accentThemeRules`, `citrusSunsetTheme` replace `buildPageMetadataCss` |
| Workspace | `features/workspace/Workspace*.jsx`; `useWorkspaceSession` was `useChatWorkspaceHandleNewChatRequestedResult` |
| Chat screens | `features/chat/sidebar/use*.js`, `features/chat/composer/*Popup.jsx`, `*Notice.jsx`, `handleComposerKeyDown.js`, `handleComposerPaste.js`, `features/chat/conversation/` |
| Agents, plugins, account | `features/agents/Agent*Details.jsx`, `AppliedLimitList` (was `TrainingExampleList`), `features/plugins/usePluginDraft.ts`, `features/account/use*.js` |
| Sign-in, voice | `useCloudLogin`, `useOrganizationSignIn`, `features/speech/useWhisperRecording.ts` |
| Icons | 77 copied drawings are imports from `react-icons` in `shared/icons/libraryIcons.ts`. 11 files keep a `GenIcon` drawing: the installed version has no icon with exactly the same output, so replacing them could change what is drawn |

Rules kept while splitting: effects and hooks run in their old order, `key` stays at the call, elements keep their order and structure.

**Compared old against new code, all equal:** sync (22 scenarios), Claude (37), OpenAI chat (38), OpenAI Responses (54), Gemini (48), data import (16), and the drawn output of 74 icons (the other 3 were chosen by the same comparison). The theme style sheet is equal except for two trailing spaces. The split screens, the reply generator and the sign-in screens were only read and checked statically.

### Before that: components and names (`tpm-rebuild-16.zip`)

| Area | Change |
|---|---|
| Components | More than 130 blocks of the largest screens are components, named after what they show |
| Shared, with parameters | `AppDialog` takes `size` (`sm` to `7xl`). `ResettableParameterField` and `ParameterSlider` (model settings), `CompactSettingToggle`, `SpeechSlider`, `SpeechApiKeyField`, `CopyAndDownloadButtons`, `PluginListSection`, `ChatAgeSelectField`, `JsonTextField`, `RequiredNameField`, `SortableHeaderCell`, `LibrarySortSelect`, `SquareBox` and others replace copies |
| Icons | One file per icon. The `ReactIcons*` packs and files such as `ProhibitedAndGridIcons` are gone |
| `ChatPage.jsx` | Split into startup migrations, login options, sync phases, temporary chats and lazy tabs |
| Model lists | Split by provider instead of `Part1` to `Part9` |
| Compiled leftovers | Nested conditions became early returns, lookup tables or small components; factories called once became plain declarations |
| Names | Props, state, handlers, refs and locals say what they hold. Names in saved data, translation ids and `data-element-id` values did not change |

**Rules that follow from it:** look for a shared component before copying a field or a dialog; do not rename a saved key, even a misspelled one (`trainingDataAcessibility`).

**Two mistakes made and corrected in this round.** Both came from moving and renaming code, neither was in an earlier package, and each led to a check:

| Mistake | Effect it would have had | Found by |
|---|---|---|
| The organization login received the same ref twice | One of the two refs was lost | `check-calls` |
| `ModelsTabContent` read a prop under a name `Models` no longer passed | The "Add custom model" button was gone | `check-missing-props` |

`check-missing-props` cannot see a prop that only some uses leave out. The props in `optional-props.json` were compared with the first recovered source: none of them was passed there either. When the check reports a prop, first look for a dropped or renamed one. Run it with `-- --update` only when the prop really is optional.

### Before that: splits, types, no import exceptions

| Area | Change |
|---|---|
| Message block | `ResponseBlock` and its parts are in `features/chat/conversation/blocks/` |
| Account security | `features/account/security/` |
| Cloud subscription | `features/account/cloud-subscription/`, widest call from 42 to 13 props |
| Plugin editor | `features/plugins/editor/sections/`, from 43 to 13 |
| Import rules | The seven exceptions are gone. Chat search returns plain text matches and `highlightChatMatches.jsx` draws them; the server host configuration is split into a service and a provider |
| Audit | `audit-source` now also reports names that are used but declared nowhere |

**Fixed: creating an agent crashed the app.** In `tpm-rebuild-11.zip` the auto-fill model button in the agent editor used a whole module as a component. By reading the code, earlier packages have the same fault. Do not use them for agents. No check opened that editor; `test-editors` now does.

**Fixed later, on purpose:** `features/providers/openai/retrieveOpenAIResponse.ts` used a name, `model`, that was declared nowhere. The original has the same bug. See "Plain logic in TypeScript".

### The scripted steps

They are kept in `scripts/refactors/` as a record of what moved and why, on top of `scripts/refactor.mjs`. Work between them was done by hand, so running them from the baseline does not give the current tree.

| Script | Does |
|---|---|
| `01-chat-utilities` | Groups the chat utilities by responsibility |
| `02-saved-settings` | Declares each saved setting once, imports names from their owner |
| `03-feature-folders` | Moves every file out of `source/modules` |
| `04-honest-names` | Renames exports after what they do |
| `05-model-picker-folder` | Gives the model picker its own folder |
| `06-file-names-and-constants` | Takes Gemini code out of the Claude adapter, one constants file per feature, files named after their export |
| `07-frequently-asked-questions` | Swaps two names that were the wrong way round |
| `08-break-import-loops` | Moves 266 small helpers out of the files that caused the loops, imports 56 package names from their package, keeps one copy of each repeated error message (`shared/constants/errorMessages.ts`) |
| `09-name-shared-files` | Names the files step 08 made |
| `10-icon-props` | Real names for icons, elements and refs still called `_View...` or `WidthHeightView...` |

Two pairs of icons had the same name and different drawings. They are kept apart as `SmallWarningTriangleIcon` and `SmallStackedDocumentsIcon`; do not merge them with the shared icons of similar name.

### Checked on this tree

Digest `6ed5a9395695560036f62e30ae15ca399260e28ed464fafd661ade87a794ce65` (`tpm-rebuild-27.zip`). Run: `typecheck` (0 errors), `test-unit` (342 of 342), `audit-source` (2463 files, 0 issues), `orphans` (0), `check-architecture` (0), `check-calls` (34175, 0 lost), `check-props` (22965, 0 lost), `check-missing-props` (2368 components, 0 missing). Not run: `build` and the browser tests, those run on the owner's machine.

About `tpm-rebuild-26.zip`:

Merging the small files moved code only: all 6,329 top-level statements are the same before and after. The typing work after the merge changed no running code (2,689 files compared without their types, 0 different). The running code differs from `tpm-rebuild-25.zip` only in the three fixes listed in "Small files merged, and three fixes".

Older check: compared with `tpm-rebuild-22.zip`: of the 949 changed components with unchanged props, 776 were rendered to HTML with the same generated props before and after. 14879 renderings, 0 differences (the order of classes is ignored). The other 173 need a provider or a browser. Components whose props changed are not in that comparison.

### Not run on this tree

`build`, `npm test`, `test-send`, `test-models`, `test-messages`, `test-editors` with and without `--sweep`, `test-start`, `test-account`, `recover`, and a clean install. No test creates a passkey.

### Faster sweep and account test

`scripts/jobs.mjs` shares a list of work between workers. The sweep lists all 61 buttons first and then compares them in several browsers at once. A page that does not open closes only its own browser context. When up to 12 cases differ in the shared run, they are checked once more, one at a time, and count only when they differ again; every first difference is still printed. The account test runs its four runs at the same time. It still waits 3.6 seconds after each step for the background sync, because moving the clock forward instead could change which step a request belongs to.

Checked only with short starts, with the original on both sides: the list of 61 buttons, six sweep cases with two browsers and one forced failure to open, one forced repeat, and the first one or two screens of all four account runs. The owner later reported that both run a lot faster and pass. `source/` did not change.

### Button sweep, 2026-12-25

The owner ran `test-editors` before the last source change. The plugin editor matched (29 steps). The agent editor differed at the start, and the sweep had 20 differences in 61 cases.

| Cases | Cause | Fix |
|---|---|---|
| Agent editor and 11 sweep cases, all at the start | The welcome dialog was still closing, or the chat input had no focus. After the dialog closes the input gets the focus back or not by chance: 1 of 4 opens in the original, 3 of 4 in the rebuild. Its placeholder depends on it | The test waits for the dialog and focuses the input |
| `plugins-switch-disabled` | **A fault in the rebuild:** the orange dot in the provider list had lost its `block` class, so it had no size. The plugin list also put a stray `fill` attribute on the page | `StatusDot` takes `block`; the attribute is gone. `check-props` now finds this kind of fault |
| 8 settings cases, storage limit | The browser derives the limit from the free disk space | The test gives a fixed value |
| The same 8, used space | The key `TM_useChatUniqeTags`, 192 characters, saved in one app and not in the other | The test starts with the key saved |

The last one is a quirk of the original that the rebuild keeps. `refreshChats` in `useChatWorkspaceRecord.js` sets a flag inside a state updater and reads it straight after, so the tags of the sample chats are saved only when React runs the updater at once. With a slowed processor the original saved them in 3 of 4 starts and the rebuild in 2 of 4. When it goes wrong, tags can be missing from the sidebar filter. Fixing it would be a change in behaviour, so it is the owner's choice.

After the test changes, three short sweep cases that had differed match (`chat-header-temporary-chat-button`, `chat-folder-new-chat-button`, `settings-data-calculate-button`). They ran against a build from before the dot fix, and `plugins-switch-disabled` still differed there, as it should.

### Second button sweep, 2026-12-25

The owner ran both commands on `tpm-rebuild-14.zip`: the agent editor matched (10 steps), the plugin editor differed at the start, and the sweep had 8 differences in 61 cases. `plugins-switch-disabled` matched, so the dot fix is confirmed.

**Cause of all nine:** the welcome dialog had stayed open in one of the two apps. A click on "Try for free" while the dialog is still sliding in can close it for the app and leave it on the screen for good; a second click does nothing. In the owner's results this happened in both apps. In the sandbox it was reproduced once, in the rebuild; about 20 tries on the original did not hit it. The rebuild keeps this behaviour.

**Fix, in the tests only:** `welcomeReady` in [welcome.mjs](scripts/welcome.mjs) waits until the dialog has stopped moving. Every browser test that clicks the button uses it; new ones should too. `test-editors` also checks that the dialog has gone, opens the app again if not (up to 3 times), and reports `NOT COMPARED` instead of comparing a wrong screen.

**Eleven start screen cases tested nothing.** They ended with "1 not possible in either" because the chat sidebar starts closed. The sweep now opens it first, and ignores the random ids of new chats.

Tried in short runs, on a build from before the dot fix: 14 sweep cases match (among them `plugins-list-item`, the sidebar and chat folder buttons, `models-detail-delete`); `test-send` passed; the other changed tests were only started, to see that they get past the welcome dialog. The full runs are the owner's.

### Run on earlier states of this round

These results are from before the last edits (composer dialogs, `useModelSettings`, the import exceptions, the canvas files, the settings type). They do not vouch for the current tree.

| Check | Result |
|---|---|
| Unit tests, `test-send`, `test-start` | 341 of 341, passed, passed |
| `test-models` | Passed, 15 steps |
| `test-editors` | Plugin editor 29 steps and agent editor 10 steps match the original |
| `npm test` | Failed once (7 zero-size elements on the landing page, limit 4), then passed twice. Cause not proven |
| `test-messages` | Two failures. One while another browser test ran beside it, cause not proven. One because the hour changed during the test and the system prompt contains the time; the test now ignores date and hour. That edit has not been run in a browser |
| Signed-in screens, second account only | 12 screens, 6728 elements, 8 requests, 0 differences |
| Account security, `tpm-rebuild-11.zip` against the new code (not against the original) | 253 screens, 526 clicks, 0 differences |
| `test-editors -- --sweep`, stopped before the end | 27 match, 12 differ. Ten are on the start screen, at least three of them in the chat input. Its placeholder depends on focus, so timing is possible, not proven. One is the sale countdown plus a repeated class. One is probably an empty class |

The sweep now ignores the countdown and repeated or empty classes, and prints which attribute differs. The owner's run above came after that.

Owner's reports, 2026-12-25: on `tpm-rebuild-10.zip` "Signed-in screens match"; on `tpm-rebuild-11.zip` "everything builds and tests fine". Those checks did not open the agent editor, so they did not show the crash above.
