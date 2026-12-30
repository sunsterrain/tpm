# TypingMind web app: working notes

`source/` is a Next.js 16 app (Pages Router, static export) in TypeScript. It was recovered from the shipped build of TypingMind and is now maintained by hand. Names are inferred from the shipped code; the tests compare looks and behaviour with that build in `../src/`, which is needed for those tests only.

How it was recovered: [docs/history/RECOVERY.md](docs/history/RECOVERY.md). What changed after that: [docs/history/UPDATES.md](docs/history/UPDATES.md) and [worklogchat.md](worklogchat.md). Old and new names: [docs/RENAMES.md](docs/RENAMES.md).

Current tree: update 36, 2026-12-30. Fingerprint of `source/` (`node scripts/digest.mjs source`): `666780f791f2a0d0095a9c084ac30f5a4e0839196331779675927e7f83f679a0`.

## Run

Node 22, from this folder:

```sh
npm ci --legacy-peer-deps
npx playwright install chromium  # once, for the browser tests
npm run build
npm start
```

Open **http://localhost:3000**, not 127.0.0.1: the app refuses other host names without HTTPS. `npm start` builds only when `source/out/index.html` is missing, so rebuild after a change. `npm run dev` is for development.

## Checks

`npm run check` runs all checks that need no build. `npm run test-all` runs every test that opens the app.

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

## Code map

| Folder | Holds |
|---|---|
| `source/pages` | Routes. They choose which feature to show. |
| `source/application` | Providers, theme, host configuration, crash and stale-version screens. |
| `source/features/<name>` | One folder per part of the app: its components, state, constants and data. Styled pieces that only this feature uses are in its `ui/` folder. |
| `source/services` | `storage` (IndexedDB, localStorage, saved settings, migrations), `sync`, `api`, `browser`. |
| `source/shared` | `ui`, `icons`, `hooks`, `utils`, `constants`: used by several features. `types` describes the core data (chat, message, model, provider, agent, plugin, attachment, user settings). |
| `source/i18n`, `source/styles`, `source/public` | Translations, CSS, media, workers and opaque toolbox payloads. |

| Start here | For |
|---|---|
| [Home route](source/pages/index.jsx), [app](source/pages/_app.jsx), [providers](source/application/AppProviders.tsx) | Startup, suspended organization, public-chat gate, global providers. |
| [ChatWorkspace](source/features/workspace/ChatWorkspace.tsx), [WorkspaceLayout](source/features/workspace/WorkspaceLayout.tsx) | The app shell: sidebar, active chat, dialogs. |
| [ChatComposer](source/features/chat/composer/ChatComposer.tsx), [its hooks](source/features/chat/composer/hooks/), [its actions](source/features/chat/composer/actions/) | Writing and sending a message. State is shared through scoped contexts; each job has its own hook. `useComposerDialogs` holds which dialog is open. |
| [ModelResponseGenerator](source/features/chat/generation/ModelResponseGenerator.ts), [MCPClient](source/features/chat/generation/MCPClient.ts), [providers](source/features/providers/) | Streaming, tools, requests per provider (`openai`, `claude`, `gemini`). |
| [ModelPicker](source/features/models/picker/ModelPicker.tsx), [useModelSelection](source/features/models/useModelSelection.ts), [useModelSettings](source/features/models/useModelSettings.ts), [modelSelection](source/features/models/modelSelection.ts) | Choosing a model. The pattern to copy: logic in a tested module, state in a hook, small components. |
| [CustomModelEditor](source/features/models/CustomModelEditor.tsx), [AgentEditor](source/features/agents/AgentEditor.tsx), [PluginEditor](source/features/plugins/PluginEditor.tsx) | The large editors. |
| [Canvas](source/features/canvas/Canvas.tsx), [MarkdownEditor](source/features/canvas/MarkdownEditor.tsx), [EditorToolbar](source/features/canvas/EditorToolbar.tsx), [DraftSync](source/features/canvas/DraftSync.ts), [ImageNode](source/features/canvas/ImageNode.tsx), [CustomBlockNode](source/features/canvas/CustomBlockNode.ts) | Rich editor and Markdown switching. Preserve focus, refs, undo history and update tags. |
| [Storage](source/services/storage/Storage.ts), [ChatStorage](source/services/storage/ChatStorage.ts), [persistedState](source/services/storage/persistedState.ts), [migrations](source/services/storage/migrations/), [sync](source/services/sync/sync.ts) | Saved data. Never change stored keys, shapes or migration markers. |

File names: a file with one export is named after it. Icons from `react-icons` are listed in [libraryIcons.ts](source/shared/icons/libraryIcons.ts) under the names the app uses. Every other icon has its own file, `shared/icons/<Name>.jsx`; when two drawings would share a name, the name says what differs (`KeyIcon`, `KeyFilledIcon`). Old and new names since `tpm-rebuild-15.zip` are in [docs/RENAMES.md](docs/RENAMES.md). `*Elements.jsx` holds small styled pieces used by the component beside it, `*Helpers.js` plain functions, `*Constants.js` plain values.

Rules for new code: features do not import pages; `shared` does not import features, services or the application; services do not import components (these three are enforced by `npm run check-architecture`, without exceptions); a styled piece used by one feature goes in that feature's `ui/`, not `shared/ui`; a name is imported from the file that declares it; no new `*Parts`, `*Sections`, `*Members` or `*Functions` folders.

Headless UI's `Listbox`, `Menu` and `Transition` render no element of their own by default and hand their attributes to their child. A component placed directly inside one must pass the rest of its props on. `TransitionChild > Root` in `features/marketing/LandingPage.jsx` has not been checked for this.

## Conventions

- **Styling: write Tailwind classes in `className`.** The props that stood for classes (`gap="2"`, `layout="rowCenter"`) are gone. What is left is a small `variant` on `Button`, `Field` and panels (`buttonLooks.ts`, `fieldLooks.ts`, `panelLooks.ts`). A shared component that sets classes itself merges the caller's with `joinClassNames(own, className)`; `npm run check-props` fails when a caller's `className` would replace them.
- **Small shared pieces, use these before writing the classes again:** `shared/ui/Notice.tsx` (error, warning, info), `shared/ui/HelpText.tsx` (grey explaining text, `as` sets the tag), `shared/ui/ListMenuItem.tsx`, `StyledTextInput`, and `scale="rounded"` on `Field` for the model and plugin forms.
- **A component used once lives where it is used.** Do not make a file for a wrapper with one user.
- **Texts are their own id:** `<Trans id="Copy Content" />`. Ten texts with two meanings carry a suffix such as ` (tab)`. New text: write the English sentence as id and add it to the catalogs in `i18n/`.
- **Icons:** Most are made with `shared/icons/createIcon.tsx`.
- **Formatting:** `npm run format -- <files>` (prettier, 100 columns). The browser test scripts keep their own layout.
- **Saved data:** never rename a storage key, a field that is saved or synced, or a `data-element-id`, even a misspelled one (`trainingDataAcessibility`, `defaultEditting`).

## Shared state

Wide components take typed groups instead of long lists of inputs: `chat/sidebar/sidebarTypes.ts`, `chat/conversation/messageHistoryProps.ts`, `OrganizationSignIn` and `ChatItemActions`. A group handed to a memoised component has to stay the same object until something in it changes: build it with `shared/hooks/useStableObject.ts`. No component call has more than 30 inputs, and `check-architecture` keeps it that way: lower that limit when you can, never raise it.

## Styles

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

## Known faults, kept as in the original

- `public/sw.js` reads `url.pathname` from something that already is a pathname, so its offline cache never works. Fixing it changes behaviour.

Fixed, unlike the original: a menu clicked while it was still fading in could stay on the page, invisible and still catching clicks (Headless UI). Menus now pop in with an animation instead of a transition (`shared/ui/PopTransition.tsx`). The tests still wait with `menuReady` (`scripts/menu.mjs`), because the original has the fault. The scripts that compare the page line by line leave out its class, `animate-pop-in`.

- The code field on "trust this connection" (`TrustConnection.tsx`) has no styling, as in the original: its own attributes wiped out the shared field's classes there. `StyledTextInput` would fix it.

## Remaining work

Plan of 2026-12-30, one update per step or less: (1) render functions and stored markup become components: done in update 34; (2) one shared set of basics (notices, labelled rows, filter chips, menu items, text fields), and `className` merges instead of overwriting: done in update 35; (3) merge near copies (share panels, stores, tables, repeated forms): first part done in update 36, what is left is listed below; (4) fewer files (one-use files, `XxxApi` wrappers, wrong names); (5) split components and hooks over 150 lines; (6) clean up minified habits; (7) real types, chat first.

Left of step 3 (pairs that look alike; compare tags and attributes before joining):

- Account: `CloudFileRowActions`, `CloudFilesBulkActions`, `CloudFilesToolbar` and `SharedLinksSelectionBar` (confirm buttons); the two license reminder dialogs; `CustomLicenseBuyDialog`, `LinkedDeviceManagement`, `PurchasedLicensePanel`.
- Agents and prompts: `AgentVisibilityFields` and `PromptOrganizationFields` (visibility choice); `AgentMemoriesPopover`, `ProjectInfoSummary`, `MemoryResults`.
- Settings: `ContextSummarySettings` and `TitleGenerationSettings`; the file pickers in `EmbeddedChatInput`, `TrainingDataFileUploader`, `UploadDocumentButtonView`; `MfaSessionExpiredPanel` and `TrustConnection`.
- Logic: `applyResponsesStreamEvent`; `addModelResponse`, `combineResponses`, `replyToResponse`; `useComposerGuards` and `useMessageSubmission`; `getWorkspaceTabs`; `syncChanges`; `useDocumentPreview`.
- Marketing: `AlternatingArrows`, `DeepResearchDemo`, `WebSearchDemo`, `pricingSections`.
- For step 4: `SelectableTableRow`, `DividedTableBody`, `MutedTableCell`, `SemiboldHeaderCell`, `SortIndicator` in `account/ui/` are now used by the cloud files table only.

Looked at and left apart: the error readers of OpenAI, Responses and Claude (other order and texts), `AgentCombobox` and `PromptCombobox`, `EndpointCacheAndHeaderOptions` and `PluginHttpRequestFields`. Model lists, icon shapes and reviews are data.

| Step | State |
|---|---|
| 1 to 5. Leftovers, styles, single-use components, texts, shared state and types | Done |
| 6. Clean up files, setup and tests | Done |
| 7. Riskier library swaps and upgrades | Done: unused packages out, code highlighter upgraded (update 31), Markdown and formula packages upgraded (update 32) |
| Service worker (see above) | To do, on its own |

- **Fewer `any`.** About 3,800 uses are left. Type them from the root: one good type at the source fixes its users.
- **Functions over 250 lines.** About 20 are left. They mostly wire pieces together: `useChatComposerState`, `ChatMessage`, `ChatComposer`, `useWorkspaceSession`, `useAgentEditorState`.
- **Try by hand what no test covers:** passkeys, folders and swipe in the chat sidebar, custom model test and save, voice recording, the licence check at startup, the pricing table.
- **Not covered by any test:** live AI providers, real cloud sync, licence activation, payments, offline use.
