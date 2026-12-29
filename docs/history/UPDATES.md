# Updates since the recovery

> A record of finished work. The scripts, tests and paths it names were right at the time; many no longer exist. For the current state see HANDOFF.md.

## From recovered source to maintainable application (2026-12-25)

The owner supplied a conversion plan (`convert.md`: "Architecture & Simplification Report") with eight phases and approved it. The rule throughout: what users see, what is stored and what is sent do not change.

| Phase | Status | Result |
|---|---|---|
| 0. Baseline | Done | Tag `recovery-baseline`, [docs/BASELINE.md](BASELINE.md). |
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

### Styles, texts and icons (updates 27 and 28)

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

**Fix, in the tests only:** `welcomeReady` in [welcome.mjs](../../scripts/welcome.mjs) waits until the dialog has stopped moving. Every browser test that clicks the button uses it; new ones should too. `test-editors` also checks that the dialog has gone, opens the app again if not (up to 3 times), and reports `NOT COMPARED` instead of comparing a wrong screen.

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
