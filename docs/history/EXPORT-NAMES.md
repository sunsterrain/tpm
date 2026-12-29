# Export names (hand-reversed)

Progress log for the hand naming of generated export names (`Module_X` style).

## Status

| Item | Count |
|---|---|
| Exports hand-named from definitions and call sites (`scripts/export-names.json`) | 892 in 120 files |
| Icon components named by looking at the drawn shape (`scripts/icon-names.json`) | 84 in 27 files |
| Generated-looking bindings and export keys left in the tree (uncertain, internal constants, importer aliases) | 32 |

Translation ids (`<Trans id="Ank_43" />`) look like generated names but are catalogue keys. They are never renamed. The numbers above are counted from the tree by `scripts/export-names-doc.mjs`.

## Result of the last full regeneration (`s`, repeated as `t`)

- export-names pass: 1012 owners renamed (hand table, icon table and generated aliases together), 2423 importer references updated, 109 generated aliases cleaned, 13 importers kept as `import { New as Old }` because the new name was taken, 4 aliases skipped, 0 owners skipped, 0 unmatched table keys.
- Round 2 of hand naming (this regeneration) added 275 names for the minified short-key exports (`eO`, `tb`, `joinClassNames`-style helpers) that an earlier scan missed. The earlier "13 exported and 67 module-level remaining" figure was too low because it only counted `Module_X` style names.
- Still unnamed after round 2 (81 rows, listed below, counted from the tree): 62 short exports and 21 `export { local as key }` aliases whose key differs from the local, plus a few module-level generated bindings. They are left on purpose: 39 message descriptor constants whose `{id}` is a translation catalogue key (must not be renamed), definitions with no usable evidence (`ReactIconsStrokePack_O`, `UsageLimitUtilities_w`, `Toolbox_W`, `MemoryCommandRuntime_M/T/$`, `ChatUtilities_E`, ChatPage `h3`, `tO`, `hq`, `eR`), and aliases such as `ts` for `trackVercelEvent` where renaming the key would change a public export name. Minified locals inside functions are untouched.
- Names in round 2 are behavioural guesses from definitions and call sites. Least certain: `planIntervalLabels`, `planIntervalPerLabels`, `smallLabelClasses`, `footerBlogLinks`, `ChatUploadError`, `testimonialBadgeSources`, `wrapJsonInCodeFence`, `EMPTY_TAGS`, `EMPTY_USER_TAGS`, `applyManifestOverrides`, `resolveMetaBlobText`, `normalizeToolParametersSchema`, `documentMimeTypes`, `trustedBrandLogos`. 9 rows were not applied because the name was already used in the owner file as an import or binding (for example a local `joinClassNames` helper that duplicates the one already imported from `ChatUtilities.jsx`).
- Candidate digest `dddc5b91ccb17da973395acc29f8c91cdc729951d89e0870722f8f67527c9d41` in both runs, and the two `source/modules` trees and `source/recovery.json` were byte-identical (`diff -r`).
- Evidence of equivalence: 70 unit tests, `check-tree` 862 files 0 issues, `orphans --strict` 0, `next build`, parity, startup check in the candidate. These show the app builds and behaves the same on the browser checks; they do not prove every renamed binding is semantically identical beyond the scope-aware rename. The promoted tree was compared with the candidate by `diff -r` and re-checked with check-tree and orphans; it was not rebuilt separately.

## Local names

Variables and props are named by `scripts/give-names.mjs`: 6595 renamed. `scripts/hand-locals.mjs` then applies 2424 names chosen by reading and 1056 that follow from them; 10 stay generic on purpose. Names chosen by reading the code are in `scripts/hand-names.json` (104 files) and `scripts/hand-locals.json`. The tables below list export names from regeneration `s`; later passes moved or removed some of those files.

## Method

1. `scripts/_work.mjs` (scratch, not kept) listed every export whose name still matched the generated pattern, with its definition and one call.
2. Each row was named by hand from what the code does. Names are **behavioural names**, not the original author's names: the original source names are not in the shipped bundle. Treat every name as an informed guess about purpose.
3. Icons were rendered to a contact sheet and named by what they draw (`GitHubIcon`, `SpinnerIcon`).
4. `scripts/export-names.mjs` applies the table during regeneration. Key = export key, resolved through `export { local as key }`, falling back to a top-level binding. It renames the owner local and the exported name, and `imported` in every importer. Importer locals that still look generated are renamed when the new name is free, otherwise kept as `import { New as Old }`. Hand-written aliases are untouched. Collisions are skipped and reported.

## Deviations and uncertainty

- Naming is a scope-aware rename only. No behaviour change. Evidence: unit tests (`tests/export-names.test.mjs`), `check-tree`, `next build`, parity.
- Names marked uncertain were not applied. They are the unnamed list below.
- Minified single-letter locals inside functions, member uses of `Api`/`SectionN` objects, and `(0, obj.fn)()` indirect callees were not renamed.
- Generic numbered `...View<N>` exports: a recount found 0 matching exports in the trial tree, so there was nothing to do in that pass.

## Not named (32)

| File | Binding | Uses |
|---|---|---|
| Account.jsx | `export key ts (local trackVercelEvent)` | 0 |
| Agents.jsx | `short export sx` | 0 |
| agents/MemoryCommandRuntime.jsx | `export key c (local getMemoryTitleAndDescription)` | 0 |
| agents/MemoryCommandRuntime.jsx | `export key f (local filterMemoriesByScopes)` | 0 |
| agents/MemoryCommandRuntime.jsx | `MemoryCommandRuntime_$` | 1 |
| agents/MemoryCommandRuntime.jsx | `MemoryCommandRuntime_M` | 1 |
| agents/MemoryCommandRuntime.jsx | `MemoryCommandRuntime_T` | 1 |
| agents/SkillArchiveUtilities.jsx | `export key k (local SIGN_IN_REQUIRED_CODE)` | 0 |
| audio/SpeechPlayer.jsx | `export key u (local useClampedSpeechVolume)` | 0 |
| Canvas.jsx | `short export uc` | 0 |
| chat/ArtifactCardsAndSearchSources.jsx | `short export u` | 0 |
| chat/ContextWindowTruncation.jsx | `short export _` | 1 |
| ChatPage.jsx | `short export c$` | 0 |
| ChatPage.jsx | `short export p$` | 0 |
| ChatPage.jsx | `short export tW` | 0 |
| ChatUtilities.jsx | `export key _3 (local assertNoInfiniteLoop)` | 1 |
| ChatUtilities.jsx | `export key e3 (local SYNC_SECTIONS)` | 0 |
| ChatUtilities.jsx | `export key e7 (local roundTokenUsage)` | 0 |
| ChatUtilities.jsx | `export key rY (local countUserChats)` | 0 |
| ChatUtilities.jsx | `export key tk (local migrateUserProfileAPIKeys)` | 0 |
| i18n/AccountLocaleAndAuthIcons.jsx | `export key _ (local saveAccountLocale)` | 1 |
| icons/ReactIconsStrokePack.jsx | `ReactIconsStrokePack_O` | 3 |
| MessageContent.jsx | `export key eb (local isMessageIncomplete)` | 0 |
| plugins/OAuthClient.jsx | `export key f (local OAuthRefreshTokenError)` | 0 |
| ProviderCatalog.jsx | `export key R (local MODEL_CATALOG)` | 0 |
| providers/OpenAIChatCompletionsAdapter.jsx | `export key C (local mergeByName)` | 0 |
| providers/OpenAIChatCompletionsAdapter.jsx | `export key D (local resolveProviderTools)` | 0 |
| providers/OpenAIChatCompletionsAdapter.jsx | `export key g (local omitAnimatedGifImage)` | 0 |
| providers/OpenAIChatCompletionsAdapter.jsx | `short export _` | 1 |
| providers/UsageLimitUtilities.jsx | `UsageLimitUtilities_w` | 3 |
| Toolbox.jsx | `export key A (local isAnonymousCloudUser)` | 0 |
| Toolbox.jsx | `Toolbox_W` | 3 |

## Named exports

Key is the generated name or export key before naming. Names are behavioural guesses, see Deviations.

### Account.jsx

- `A` to `planIntervalPerLabels`
- `Account_$` to `XSocialIcon`
- `Account_e` to `CheckCircleIcon`
- `Account_i` to `KeyIcon`
- `e_` to `getSubscriptionItemProduct`
- `ea` to `defaultCloudFilesSection`
- `eA` to `getSubscriptionItemCurrency`
- `eC` to `messageFWsBTs4`
- `ef` to `messageWR9573`
- `eh` to `messageFWsBTs2`
- `ek` to `formatPaddleAmount`
- `eL` to `getSubscriptionItemAmount`
- `eM` to `syncOptionSections`
- `eO` to `formatStripeAmount`
- `ep` to `messageB5sUkO`
- `es` to `messageFWsBTs`
- `eS` to `getCloudStoragePlanName`
- `eT` to `messageFWsBTs5`
- `ew` to `messageFWsBTs3`
- `f` to `trackVercelEvent`
- `L` to `planIntervalLabels`
- `R` to `translateSubscriptionStatus`
- `S` to `billingIntervalLabels`
- `T` to `resolveI18nLocale`
- `ta` to `referralBonusHardCapGB`
- `tn` to `messageFWsBTs6`
- `to` to `messageFWsBTs7`

### Agents.jsx

- `e8` to `isRuleMissingUserTags`
- `e9` to `resetEmptyExcludeRule`
- `sh` to `messageFWsBTs3`
- `sx` to `joinClassNames`
- `t3` to `emptyCreateButtonOptions`
- `tE` to `messageFWsBTs2`
- `tL` to `messageX2knav`
- `tM` to `pickRandomAvatarUrl`
- `tN` to `limitTimeUnits`
- `tO` to `UsageLimitUtilitiesSectionAlias`
- `tR` to `emptyAgentDefaults`
- `tS` to `messageFWsBTs`
- `tT` to `ADD_NEW_LIMIT_GROUP_OPTION`
- `tw` to `limitRuleTypeOptions`

### AppProviders.jsx

- `el` to `isStorageQuotaError`
- `q` to `registerLocaleMessages`

### Canvas.jsx

- `u_` to `externalMarkdownValue`
- `u0` to `logEditorError`
- `uc` to `createImageNode`
- `uG` to `$createCustomBlockNode`
- `uK` to `toolbarCollapseClasses`
- `um` to `canvasMarkdownTransformers`
- `uu` to `convertMarkdownImage`
- `uV` to `emptyCustomBlockData`
- `uz` to `getBlockTypeOptions`
- `uZ` to `editorTheme`

### ChatPage.jsx

- `a_` to `genericErrorMessage`
- `a2` to `messageActionLabels`
- `aE` to `getLoginErrorMessage`
- `aF` to `CONNECTION_TRUST_DESTINATION_KEY`
- `ah` to `TRUST_CONNECTION_EXPIRED_ERRORS`
- `aJ` to `useShortcutRenderer`
- `ak` to `GOOGLE_LOGIN_ERROR_PARAM`
- `aP` to `requestLoginOptions`
- `ar` to `messageFWsBTs2`
- `aT` to `isUserCancelledError`
- `av` to `MFA_EXPIRED_ERRORS`
- `aV` to `keyCodeToKey`
- `ay` to `loginFailedMessage`
- `az` to `organizationLoginFailedMessage`
- `c_` to `joinClassNamesAlias`
- `c$` to `useChatUniqeTags`
- `c9` to `joinClassNames5`
- `cA` to `folderCollisionDetection`
- `cc` to `IMPORT_STEP_PREPARING`
- `cd` to `isEmptyImportData`
- `cg` to `INSTALL_SKILL_PARAM`
- `ch` to `IMPORT_STEP_ERROR`
- `cj` to `parseGithubSkillUrl`
- `cm` to `IMPORT_STEP_COMPLETED`
- `cN` to `useSavedSidebarOpen`
- `cP` to `normalizeFolderOrder`
- `cu` to `IMPORT_STEP_CONFIRM`
- `cv` to `PENDING_INSTALL_SKILL_URL_KEY`
- `cw` to `setPendingInstallSkillUrl`
- `dC` to `feedbackSupportItems`
- `dD` to `initialSyncProgress`
- `de` to `getAttachmentFiles`
- `dG` to `messageM9_tAq`
- `dj` to `skeletonBlockClasses`
- `dQ` to `messageFWsBTs4`
- `dR` to `visibleSyncPhases`
- `ds` to `composerActionButtonClasses`
- `dt` to `mergeIntoMessageField`
- `dU` to `syncPhaseOrder`
- `eA` to `testimonialBadgeSources`
- `eI` to `testimonialSourceLogos`
- `eO` to `messageFWsBTs`
- `eP` to `testimonialSourceColorClasses`
- `er` to `reviewRatings`
- `es` to `pricingLocaleMap`
- `h_` to `jsCookie`
- `h1` to `languageSwitcherToneClasses`
- `h2` to `dropdownAnchorClasses`
- `h3` to `iconEntries`
- `h8` to `footerToolLinks`
- `h9` to `footerBlogLinks`
- `hA` to `removeActivityListeners`
- `hE` to `exitIntentSettings`
- `hH` to `toPositiveNumber`
- `hI` to `addActivityListeners`
- `hK` to `chatControllers`
- `hL` to `isDesktopDevice`
- `hM` to `runContextualHandler`
- `hn` to `localeNativeNames`
- `hP` to `createDebouncedTrigger`
- `hq` to `spreadValues`
- `hS` to `isMobileDevice`
- `hw` to `workspaceTabTextOverrides`
- `iA` to `thinkingEffortOptions`
- `iK` to `hasRoomForSidePanel`
- `im` to `messageFWsBTs3`
- `iy` to `closestKatexElement`
- `l9` to `EMPTY_MODEL_IDS`
- `lJ` to `compactMessageActions`
- `lo` to `replaceFirstTextPart`
- `m8` to `getLocaleFlag`
- `md` to `splitRouteSegments`
- `mI` to `changelogLabelMessages`
- `ml` to `guidePagePatterns`
- `mM` to `changelogLabelClasses`
- `mn` to `messageFWsBTs5`
- `mo` to `DYNAMIC_ROUTE_SEGMENT_PATTERN`
- `mO` to `messageMLMCnb`
- `mP` to `changelogSkeletonRows`
- `mY` to `fetchChangelogFeed`
- `mz` to `CHANGELOG_URL`
- `mZ` to `LAST_VERSION_DATE_KEY`
- `ne` to `EMPTY_PINNED_MESSAGES`
- `np` to `joinClassNames3`
- `nr` to `conversationStartActions`
- `nR` to `formatTokenCount`
- `nt` to `emptyEstimatedCost`
- `nu` to `dynamicContextSourceLabels`
- `o$` to `useSideChatSettings`
- `o8` to `getTextOrContent`
- `ol` to `getEnabledPlugins`
- `or` to `getPresetPlugins`
- `ow` to `joinClassNames4`
- `oy` to `messageX2knav`
- `p$` to `useSidebarColorHue`
- `pd` to `messageFWsBTs7`
- `pf` to `landingBenefitMessages`
- `pl` to `hiddenToolCallStates`
- `pp` to `landingHeroGradient`
- `pw` to `messageUuSE9q`
- `py` to `sleep`
- `r5` to `ChatUploadError`
- `sE` to `joinClassNames2`
- `si` to `smallLabelClasses`
- `sr` to `iconButtonClasses`
- `tA` to `messageAskSmK`
- `tb` to `readStoredAbVariant`
- `tf` to `AB_LANDING_CTA_KEY`
- `tg` to `AB_PRICING_TIERS_KEY`
- `tj` to `getOrAssignAbVariant`
- `tM` to `paidLicensePlans`
- `tN` to `PRICING_TOOLTIP_ID`
- `tS` to `licenseComparisonRows`
- `tW` to `joinClassNames`
- `U` to `TipSlot`
- `uc` to `SORT_RECENT_FIRST`
- `uE` to `sortChatsBySelectedOption`
- `uf` to `chatFilterSectionHeaderClasses`
- `ug` to `chatFilterButtonClasses`
- `up` to `chatFilterRowClasses`
- `uT` to `getChatModelIds`
- `uV` to `joinClassNames6`
- `ux` to `chatSortOptions`
- `uX` to `revokeBlobUrls`
- `xa` to `socialLinks`
- `xG` to `PERCENT_ENCODED_BYTE_PATTERN`
- `xH` to `TEXT_MIME_PATTERN`
- `xi` to `footerLegalLinks`
- `xK` to `PERCENT_ENCODED_SPLIT_PATTERN`
- `xl` to `currentYear`
- `xn` to `footerCompanyLinks`
- `xP` to `landingCustomerLogos`
- `xs` to `footerCaseStudyLinks`
- `xW` to `DATA_URL_PATTERN`
- `xY` to `messageFWsBTs6`

### ChatStorage.jsx

- `A` to `getBlobAsFile`
- `ChatStorage_$` to `MAX_DELTA_UPLOADS_BEFORE_FULL`
- `ChatStorage_a` to `appendRandomHexSuffix`
- `ChatStorage_A` to `fetchPublicUrl`
- `ChatStorage_C` to `MAX_CHATS_PER_DELTA_UPLOAD`
- `ChatStorage_f6` to `EqualsIcon`
- `ChatStorage_f8` to `APP_VERSION`
- `ChatStorage_f9` to `getPluginFunctions`
- `ChatStorage_K` to `createMessageBlock`
- `ChatStorage_o` to `recordBlobUploadOnChat`
- `ChatStorage_P` to `MAX_PATCHES_PER_EPOCH`
- `ChatStorage_r` to `hashMessages`
- `ChatStorage_S` to `buildChatPatch`
- `ChatStorage_U` to `collectSyncedBlobs`
- `ChatStorage_Y` to `isRevisionDerivedFrom`
- `ChatStorage_Y2` to `resolveElevenModelID`
- `d` to `withChatLock`
- `E` to `getBlobObjectURL`
- `G` to `getAllBlobIDs`
- `I` to `deleteBlob`
- `k` to `createSearchRegex`
- `n` to `findSearchMatchInChat`
- `O` to `collectLocalBlobAttachments`
- `q` to `listMessageEntries`
- `T` to `chatStorage`
- `v` to `getBlobAsDataURL`
- `W` to `getBlob`
- `y` to `saveBlob`
- `z` to `BLOCK_SOURCE`

### ChatUtilities.jsx

- `$N` to `TRAINING_DATA_ACCESSIBILITY`
- `A$` to `createNewPlugin`
- `aF` to `nameToHexColor`
- `Al` to `isPluginAllowed`
- `aq` to `SIDEBAR_NAV_ITEMS`
- `B5` to `isHtmlOrMarkdownToolMessage`
- `C` to `readZipEntryAsString`
- `ca` to `isInIframe`
- `CE` to `DATA_TYPE_LABELS`
- `ChatUtilities_$` to `buildSkillCatalogueEntry`
- `ChatUtilities_A` to `filterSkillPlugins`
- `ChatUtilities_c` to `validateSkillFrontmatter`
- `ChatUtilities_d` to `SKILLS_PLUGIN`
- `ChatUtilities_i` to `MAX_SKILL_RESOURCE_FILES`
- `ChatUtilities_I` to `MAX_SKILL_RESOURCE_BYTES`
- `ChatUtilities_m` to `parseSkillFrontmatter`
- `ChatUtilities_O` to `buildSkillsPrompt`
- `ChatUtilities_P` to `isInvalidSkillPathSegment`
- `ChatUtilities_U` to `isValidSkillResourcePath`
- `ChatUtilities_v` to `buildSkillPluginFunctions`
- `eA` to `jose`
- `eN` to `validateUserSettings`
- `Ev` to `EXAMPLE_USER_SETTINGS`
- `eY` to `latestDate`
- `eZ` to `getLastMessageDate`
- `f7` to `getHueBackgroundColor`
- `FA` to `DEFAULT_QUEUE_DELAY_SECONDS`
- `ff` to `clearAllStorageEntries`
- `fi` to `polyfillFindLastIndex`
- `g0` to `migrateUserPromptsToIndexedDB`
- `h7` to `parseChatHash`
- `hc` to `estimatePromptCostUSD`
- `hq` to `registerPasskey`
- `hV` to `DEFAULT_HIDDEN_INPUT_ACTIONS`
- `iB` to `createNewFunction`
- `Ic` to `migrateInstalledPluginsToIndexedDB`
- `iE` to `mapServerPlugins`
- `iy` to `IS_TYPINGMIND_MAC_APP`
- `Jc` to `buildFolderTree`
- `jH` to `toPlainChatMessages`
- `ju` to `mcpConnectFetch`
- `JU` to `escapeJsonString`
- `JV` to `hasPlanFeature`
- `K` to `getMimeTypeForPath`
- `Lk` to `hasRequiredPluginSettings`
- `LT` to `REVIEW_SITE_BADGES`
- `Ms` to `removeLegacyTokenUsage`
- `mt` to `countUserChats`
- `nG` to `isTouchDevice`
- `O7` to `capitalize`
- `o8` to `encryptSecret`
- `ON` to `getToolCallsFromMessage`
- `ow` to `OPENAI_SPEECH_VOICES`
- `pC` to `pickOutputSettings`
- `pz` to `DEFAULT_FUNCTION_SPEC`
- `q$` to `formatMessagesAsTranscript`
- `q0` to `isAgentPinned`
- `Qg` to `filterByTitleSearch`
- `qk` to `migrateUserProfileAPIKeys`
- `QS` to `formatTokenCount`
- `r` to `PLUGIN_TYPE_SKILL`
- `r1` to `appendTextToMessage`
- `rC` to `assertNoInfiniteLoop`
- `rg` to `DEFAULT_SPEECH_SETTINGS`
- `rr` to `getPluginResponseData`
- `RW` to `isSafariBrowser`
- `rZ` to `DATA_TYPE_LABEL_MESSAGES`
- `s` to `SKILL_RUNTIME_ID`
- `s1` to `migrateUserCharactersToIndexedDB`
- `S1` to `pipeAsync`
- `sz` to `getOAuthCallbackURL`
- `T4` to `RESOURCE_TYPE_LABEL_MESSAGES`
- `t5` to `getOAuthClientMetadata`
- `T8` to `extractPluginInput`
- `tc` to `getOutputCustomInstructions`
- `tC` to `getDeviceInstanceName`
- `tf` to `migrateDarkThemeToThemeMode`
- `TP` to `accumulateTokenUsage`
- `u7` to `createSyncExecutor`
- `Uj` to `countOutputSettingsChars`
- `uN` to `getApiKeyButtonVisibility`
- `V` to `SYNC_SECTIONS`
- `VI` to `DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD`
- `w` to `loadExportArchive`
- `W` to `ATTACHMENT_FORMAT`
- `w0` to `roundTokenUsage`
- `wP` to `createImageThumbnail`
- `wq` to `uploadAttachment`
- `Xl` to `getTrainingDataQuery`
- `xP` to `uniqueTagsByName`
- `Xp` to `computeTokenExpiryDate`
- `XP` to `summarizeAttachmentSizes`
- `y` to `loadJSZip`
- `Y` to `getAttachmentFormatFromMime`
- `Z` to `isSkillPlugin`
- `zB` to `DEFAULT_SIDEBAR_COLOR_HUE`
- `ZI` to `haveChatsChanged`
- `ZL` to `filterByTitleOrDescription`

### Dialog.jsx

- `Dialog_C` to `MoreVerticalIcon`
- `Dialog_D` to `DownloadIcon`
- `Dialog_f` to `AppDialog`
- `Dialog_J` to `DevicesIcon`
- `Dialog_o` to `InstallDesktopIcon`
- `Dialog_u` to `FeedbackIcon`

### DocumentPreview.jsx

- `c` to `toPositivePageCount`
- `d` to `VIEWER_ERROR_EVENT`
- `h` to `postMessageToIframe`
- `i` to `VIEWER_LOADED_EVENT`
- `m` to `renderCountFormatCache`
- `n` to `VIEWER_READY_EVENT`
- `o` to `VIEWER_PAGE_EVENT`
- `u` to `COUNT_VALUE_PLACEHOLDER`

### LocaleCookie.jsx

- `LocaleCookie_D` to `resolveStoredLocale`
- `LocaleCookie_K` to `setLocaleCookies`
- `LocaleCookie_v` to `detectBrowserLocale`
- `t` to `setSharedLocaleCookie`
- `V` to `syncSiteLocaleCookie`

### Localization.jsx

- `f` to `resolveLocaleAlias`
- `Localization_K` to `getAttributionParams`
- `Localization_p` to `captureAttributionFromUrl`

### LocalState.jsx

- `f` to `useEventListener`

### Memories.jsx

- `C` to `MEMORY_SCOPE_GLOBAL`
- `D` to `MEMORY_SCOPE_AGENT`
- `I` to `memoryScopeStyles`
- `S` to `MEMORY_SCOPE_PROJECT`
- `T` to `getMemoryScopeLabel`

### MermaidView.jsx

- `MermaidView_f2` to `MermaidDiagram`

### MessageContent.jsx

- `eF` to `joinClassNames2`
- `eH` to `wrapJsonInCodeFence`
- `em` to `createPrefixedUrlKey`
- `es` to `joinClassNames`
- `ey` to `getTruncationReason`
- `ez` to `messageLkE00_`
- `F` to `hasTextContent`
- `I` to `hasVisibleContent`
- `j` to `hasReasoningContent`
- `k` to `getToolCalls`
- `K` to `isMessageIncomplete`
- `MessageContent_d` to `appendDeltaToDisplayPlan`
- `U` to `MessageItem`

### MessageRendering.jsx

- `a` to `REMARK_PLUGINS`
- `u` to `REHYPE_PLUGINS`
- `Z` to `MARKDOWN_COMPONENTS`

### Models.jsx

- `D` to `modelInputClasses`
- `E` to `modelSectionHeadingClasses`
- `eE` to `messageFWsBTs2`
- `ej` to `detailEditButtonClasses`
- `I` to `SAMPLE_PDF_DATA_URL`
- `L` to `mapOpenRouterModel`
- `O` to `messageFWsBTs`
- `P` to `formLabelClasses`
- `T` to `defaultApiEndpoints`
- `U` to `customParamTypeOptions`

### Plugins.jsx

- `A` to `MCP_CONFIG_EXAMPLE`
- `b` to `responseTransformOptions`
- `ec` to `authTypeOptions`
- `eD` to `skillCatalog`
- `eH` to `pluginCatalog`
- `eP` to `getPluginIconUrl`
- `eu` to `PluginValidationError`
- `f` to `httpMethodOptions`
- `H` to `oauthBodyFormatOptions`
- `j` to `requestBodyFormatOptions`
- `td` to `messageFWsBTs`
- `z` to `pluginFunctionTypeOptions`

### ProviderCatalog.jsx

- `b` to `splitProviderSettings`
- `ProviderCatalog_C` to `maskSecret`
- `ProviderCatalog_D` to `getProviderApiType`
- `ProviderCatalog_e` to `resolveProviderEndpoints`
- `ProviderCatalog_M` to `SETAPP_HOSTED_MODELS`
- `ProviderCatalog_N` to `getDefaultProviderSettings`
- `ProviderCatalog_P` to `findProviderInfo`
- `ProviderCatalog_R` to `SETAPP_PROVIDER`
- `ProviderCatalog_T` to `CUSTOM_PROVIDER`
- `ProviderCatalog_y` to `getProvidedRequiredSettings`
- `ProviderCatalog_Z` to `normalizeDraftSettings`
- `Q` to `MODEL_CATALOG`

### ProviderSettings.jsx

- `I` to `ROUTE_THROUGH_TYPINGMIND_PATTERN`
- `M` to `secretEditButtonClasses`
- `P` to `apiSettingTextMessages`
- `R` to `API_KEY_USED_FOR_PATTERN`
- `T` to `API_ENDPOINT_USED_FOR_PATTERN`
- `U` to `messageM_zVUp`

### Recording.jsx

- `A` to `messageFWsBTs2`
- `j` to `messageFWsBTs`
- `P` to `messageFWsBTs3`

### Session.jsx

- `f` to `useUserMemories`
- `N` to `getChatId`
- `q` to `getUnackedPatchChatIds`
- `Session_S` to `useSession`
- `Session_U` to `SessionProvider`

### Settings.jsx

- `et` to `promptLibraryEmptyActions`
- `H` to `getLocalePromptStore`
- `I` to `promptEditorExamples`
- `v` to `EMPTY_TAGS`
- `x` to `EMPTY_USER_TAGS`

### SettingsPanel.jsx

- `e3` to `DELETE_ALL_CONFIRM_TEXT`
- `e7` to `message_nDSZq`
- `eO` to `SettingsPanelIcon`
- `eQ` to `ZipBatchWriter`
- `eR` to `LinguiCoreAlias`
- `et` to `mcpServersConfigExample`
- `tE` to `adminTableHeaderClasses`
- `tj` to `exportSectionOptions`
- `tk` to `KEYBOARD_SHORTCUT_LETTERS`
- `tS` to `messageFWsBTs`
- `tv` to `exportSectionDataGroups`
- `ty` to `collectBlobEntries`

### Storage.jsx

- `a` to `isUsingLocalStorageFallback`
- `Storage_o` to `getLocalStorage`
- `Storage_T` to `getAppStorage`
- `y` to `isIndexedDbAvailable`

### Toolbox.jsx

- `c` to `truncateTextsToBudget`
- `f` to `TOOLBOX_BUILTIN_LIBRARIES`
- `H` to `TOOLBOX_RUN_PYTHON_SOURCE`
- `i` to `TOOLBOX_RUN_JS_SOURCE`
- `j` to `TOOLBOX_RUN_PYTHON_TOOL`
- `M` to `clampPercent`
- `Toolbox_H` to `getPasswordVariableNames`
- `Toolbox_M` to `resolveVariableDefaults`
- `Toolbox_r` to `getOverrideSyncEndpoint`
- `Toolbox_t` to `wrapToolboxSession`
- `Toolbox_w` to `describeToolboxSession`
- `U` to `readCloudUserFromCookie`
- `V` to `isAnonymousCloudUser`

### ToolboxPayloads.jsx

- `ToolboxPayloads_d` to `getMaxInlinePayloadLength`
- `ToolboxPayloads_K` to `estimateBase64Length`
- `ToolboxPayloads_Q` to `estimateExecutionPayloadLength`
- `ToolboxPayloads_Z` to `assertInlineContentFits`

### account/AccountSecuritySection.jsx

- `AccountSecuritySection_C` to `formatMfaRequirementDate`
- `AccountSecuritySection_H` to `getMfaBannerDismissedKey`
- `AccountSecuritySection_N` to `isMfaRequirementBannerState`

### account/CloudLoginForm.jsx

- `v` to `LOGIN_EVENT_TOKEN_CHANGED`
- `y` to `LOGIN_EVENT_REQUEST`

### account/HostedUserProvider.jsx

- `HostedUserProvider_U` to `HostedUserProvider`
- `HostedUserProvider_y` to `useHostedUser`

### account/LinkedDeviceManagement.jsx

- `u` to `messageFWsBTs`

### account/MfaRecoveryCodesPanel.jsx

- `MfaRecoveryCodesPanel_f2` to `MfaRecoveryCodesSetupPanel`

### account/MfaVerificationForm.jsx

- `L` to `authenticateWithPasskey`
- `MfaVerificationForm_b` to `setMfaVerificationState`
- `MfaVerificationForm_C` to `formatRecoveryCodesText`
- `MfaVerificationForm_f2` to `MfaCodeForm`
- `MfaVerificationForm_G` to `getMfaErrorMessage`
- `MfaVerificationForm_h` to `isPasskeySupported`
- `MfaVerificationForm_i` to `getPasskeyDomains`
- `MfaVerificationForm_I` to `MFA_STATUS_CHANGED_EVENT`
- `MfaVerificationForm_J` to `MFA_OPEN_SECURITY_SESSION_KEY`
- `MfaVerificationForm_p` to `LOW_RECOVERY_CODES_THRESHOLD`
- `MfaVerificationForm_q` to `detectBrowserName`
- `MfaVerificationForm_V` to `PASSKEY_NAME_MAX_LENGTH`
- `Y` to `getPasskeyErrorCode`

### account/WebCryptoUtilities.jsx

- `WebCryptoUtilities_F` to `lengthPrefixed`
- `WebCryptoUtilities_L` to `isCryptoKey`
- `WebCryptoUtilities_r` to `joinLabelAndBytes`
- `WebCryptoUtilities_U` to `encodeUint64BE`

### agents/BuiltInAgentRegistry.jsx

- `BuiltInAgentRegistry_d` to `UNCATEGORIZED_CATEGORY`
- `BuiltInAgentRegistry_D` to `filterAgentsBySearch`
- `BuiltInAgentRegistry_e` to `sortAgents`
- `BuiltInAgentRegistry_h` to `sortAgentCategories`
- `BuiltInAgentRegistry_K` to `getBuiltInAgents`
- `L` to `AGENT_CATEGORY_ORDER`

### agents/DynamicContextEndpointEditor.jsx

- `DynamicContextEndpointEditor_b` to `LinkIcon`
- `DynamicContextEndpointEditor_L` to `CodeBracketsIcon`
- `DynamicContextEndpointEditor_o` to `ChevronDownIcon`
- `DynamicContextEndpointEditor_t` to `ArrowRightIcon`
- `DynamicContextEndpointEditor_z` to `JsonFileIcon`
- `g` to `endpointMethodOptions`

### agents/MemoryCommandRuntime.jsx

- `$` to `filterMemoriesByScopes`
- `h` to `MEMORY_COMMAND_FUNCTION_ID`
- `i` to `getMemoryTitleAndDescription`
- `j` to `MEMORY_PLUGIN_UUID`
- `l` to `parseMemoryPage`
- `MemoryCommandRuntime_C` to `upsertMemory`
- `MemoryCommandRuntime_e` to `createMemoryPlugin`
- `MemoryCommandRuntime_g` to `getMemoryScopes`
- `MemoryCommandRuntime_l` to `DEFAULT_MEMORY_SETTINGS`
- `MemoryCommandRuntime_n` to `buildMemoryScopesPrompt`
- `MemoryCommandRuntime_N` to `MEMORY_PAGE_MAX_CHARS`
- `MemoryCommandRuntime_S` to `runMemoryCommand`
- `MemoryCommandRuntime_u` to `EMPTY_MEMORIES`
- `n` to `DEFAULT_MEMORY_QUERY_LIMIT`
- `N` to `MEMORY_PLUGIN`
- `p` to `matchesMemoryScope`
- `u` to `cloneMemoryList`
- `V` to `MEMORY_RUNTIME_ID`

### agents/SkillArchiveUploader.jsx

- `w` to `SOURCE_GITHUB`

### agents/SkillArchiveUtilities.jsx

- `f` to `indexResourcesFromZipBlob`
- `h` to `SIGN_IN_REQUIRED_CODE`
- `j` to `readResponseUserMessage`
- `m` to `readSkillManifest`
- `p` to `readSkillZip`
- `S` to `saveBlobAndGetID`
- `x` to `applyManifestOverrides`

### agents/SkillInstallationDialog.jsx

- `SkillInstallationDialog_f2` to `SkillUrlInput`
- `SkillInstallationDialog_f3` to `SkillPreview`
- `SkillInstallationDialog_f4` to `SkillPreviewList`

### attachments/AttachmentBlobUrlHook.jsx

- `f` to `useAttachmentBlobUrl`

### attachments/AttachmentCommandRuntime.jsx

- `AttachmentCommandRuntime_g` to `describeAttachmentCommand`
- `v` to `AttachmentCommandError`

### attachments/AttachmentContentBuilders.jsx

- `AttachmentContentBuilders_C` to `getMimeTypeFromExtension`
- `AttachmentContentBuilders_e` to `textToBase64`
- `AttachmentContentBuilders_F` to `dataUrlToFile`
- `AttachmentContentBuilders_l` to `arrayBufferToBase64`
- `D` to `filesToAttachments`
- `E` to `readFileContent`
- `i` to `fileToAttachment`
- `L` to `readFileAsDataURL`
- `U` to `getExtensionFromMimeType`

### attachments/AttachmentPromptFormatter.jsx

- `AttachmentPromptFormatter_Y` to `buildAttachmentsPrompt`
- `s` to `formatAttachmentDescription`

### attachments/AttachmentTextExtraction.jsx

- `x` to `parseAttachmentWithCache`

### attachments/DocumentUploadAndTextInput.jsx

- `f` to `DocumentUploadAndTextInput`

### attachments/FileFormatAndMimeUtilities.jsx

- `d` to `getFileFormat`
- `D` to `getFileExtension`
- `FileFormatAndMimeUtilities_E` to `isImageAttachment`
- `FileFormatAndMimeUtilities_F` to `getFileTypeLabel`
- `FileFormatAndMimeUtilities_o` to `classifyPreviewFormat`
- `FileFormatAndMimeUtilities_q` to `hasCodeExtension`
- `k` to `FILE_FORMAT`
- `M` to `DOCUMENT_FILE_FORMAT`
- `S` to `getFileFormatFromMimeType`
- `T` to `detectFileFormat`

### attachments/PdfTextExtraction.jsx

- `f` to `extractPdfText`

### attachments/PresignedResourceFetch.jsx

- `E` to `fetchPresignedText`
- `p` to `fetchPresignedBlob`
- `PresignedResourceFetch_D` to `fetchResourceBlob`
- `U` to `readCachedFileBlob`

### attachments/SyncBlobPresigning.jsx

- `f` to `getBlobPresignTokens`

### attachments/TextRangeExtractor.jsx

- `c` to `MAX_TEXT_RANGE_CHARACTERS`
- `D` to `MAX_TEXT_RANGE_LINES`
- `R` to `estimateTokenCount`
- `S` to `splitLines`
- `TextRangeExtractor_I` to `extractTextRange`
- `v` to `estimateTokenCountMemoized`

### attachments/TrainingDataFileUploader.jsx

- `f` to `TrainingDataFileUploader`

### audio/SpeechPlayer.jsx

- `f` to `SpeechPlayer`
- `i` to `speechRequestQueue`
- `SpeechPlayer_Z` to `DEFAULT_SPEECH_VOLUME`
- `U` to `useClampedSpeechVolume`
- `x` to `messageFWsBTs`

### chat/ArtifactCardsAndSearchSources.jsx

- `ArtifactCardsAndSearchSources_f2` to `ResponseTruncatedNotice`
- `ArtifactCardsAndSearchSources_f3` to `SearchSourcesPopover`
- `ArtifactCardsAndSearchSources_f4` to `ArtifactCards`
- `ArtifactCardsAndSearchSources_f5` to `ToolCodeBlock`
- `f` to `ArtifactErrorBoundary`
- `m` to `getHostname`
- `u` to `joinClassNames`

### chat/AttachmentAndImageViewer.jsx

- `AttachmentAndImageViewer_U` to `AttachmentViewerProvider`
- `AttachmentAndImageViewer_U2` to `ImageViewerDialog`
- `B` to `useAttachmentViewer`
- `f` to `useViewableImageProps`
- `H` to `VIEWER_BUTTON_CLASS`
- `Q` to `VIEWER_ICON_SIZE_CLASS`

### chat/AttachmentReferenceResolver.jsx

- `AttachmentReferenceResolver_L` to `toAttachmentReference`
- `AttachmentReferenceResolver_Y` to `replaceAttachmentReferences`
- `f` to `collectReferencedAttachmentIds`
- `U` to `ATTACHMENT_REF_TYPE`
- `X` to `extractAttachmentRefIds`

### chat/ChatFilesPanel.jsx

- `C` to `VIEW_LIST`
- `D` to `FILE_FILTER`
- `I` to `isMediaMimeType`
- `L` to `VIEW_GRID`
- `S` to `toTimestamp`
- `U` to `messageFWsBTs`

### chat/ChatGenerationEvents.jsx

- `ChatGenerationEvents_A` to `hasActiveGenerations`
- `ChatGenerationEvents_i` to `emitStaleVersionBanner`
- `ChatGenerationEvents_T` to `isStaleVersion`
- `ChatGenerationEvents_V` to `setChatGenerating`
- `ChatGenerationEvents_w` to `onStaleVersionBanner`

### chat/ChatRuntimeContext.jsx

- `ChatRuntimeContext_s` to `useChatRuntimeContext`
- `ChatRuntimeContext_U` to `ChatRuntimeContextProvider`

### chat/ContextWindowTruncation.jsx

- `b` to `CHAR_SYMBOL`
- `c` to `getTextParts`
- `ContextWindowTruncation_e` to `joinTextParts`
- `ContextWindowTruncation_N` to `mergeAdjacentTextParts`
- `ContextWindowTruncation_o` to `truncateMessagesToContext`
- `ContextWindowTruncation_x` to `reserveContextHeadroom`
- `s` to `isToolMessage`
- `S` to `CHAR_NEWLINE`
- `v` to `classifyCharCode`
- `w` to `CHAR_SPACE`
- `x` to `TOKEN_PER_CHARACTER`
- `y` to `CHAR_DIGIT`

### chat/ExamplesFolderLocalization.jsx

- `ExamplesFolderLocalization_b` to `localizeExamplesFolderTitle`
- `o` to `EXAMPLES_FOLDER_TITLE`

### chat/TableViewerDialog.jsx

- `d` to `useCopyTable`

### chat/WebSearchActionLabels.jsx

- `WebSearchActionLabels_e` to `FIND_IN_PAGE_PATTERN`
- `WebSearchActionLabels_G` to `SEARCH_ACTION_PATTERN`
- `WebSearchActionLabels_J` to `READ_PAGE_PATTERN`
- `WebSearchActionLabels_L` to `formatReadPageLabel`
- `WebSearchActionLabels_q` to `OPEN_ACTION_PATTERN`
- `WebSearchActionLabels_s` to `formatSearchLabel`
- `WebSearchActionLabels_w` to `formatOpenLabel`
- `WebSearchActionLabels_X` to `formatFindInPageLabel`

### i18n/AccountLocaleAndAuthIcons.jsx

- `d` to `saveAccountLocale`
- `e` to `setLocaleCookie`
- `n` to `changeLocale`

### i18n/MarketingRouteCatalog.jsx

- `MarketingRouteCatalog_A` to `getSaleBannerDismissedKey`
- `MarketingRouteCatalog_d` to `BUY_PATH`
- `MarketingRouteCatalog_Q` to `isMarketingRoute`

### i18n/RightToLeftLayoutUtilities.jsx

- `b` to `getTextDirection`
- `i` to `isRtlDocument`
- `RightToLeftLayoutUtilities_a` to `getDirectionalClientX`
- `RightToLeftLayoutUtilities_N` to `getAbsoluteScrollLeft`
- `RightToLeftLayoutUtilities_O` to `applyLocaleToDocument`

### i18n/SiteLocaleHook.jsx

- `SiteLocaleHook_f2` to `SpriteImage`

### icons/ClockSearchAndUtilityIcons.jsx

- `ClockSearchAndUtilityIcons_f2` to `ShareIcon`
- `ClockSearchAndUtilityIcons_f7` to `SearchIcon`

### icons/CloudOffAndGridIcons.jsx

- `CloudOffAndGridIcons_f2` to `WidgetsIcon`

### icons/NanoIdAndIcon.jsx

- `NanoIdAndIcon_f` to `nanoid`

### icons/ProhibitedAndGridIcons.jsx

- `ProhibitedAndGridIcons_f2` to `AppsIcon`

### icons/ReactIconsFiveGlyphPack.jsx

- `ReactIconsFiveGlyphPack_K` to `InfoCircleIcon`
- `ReactIconsFiveGlyphPack_l` to `SmallCloseIcon`
- `ReactIconsFiveGlyphPack_m` to `YouTubeIcon`
- `ReactIconsFiveGlyphPack_t` to `CloseIcon`
- `ReactIconsFiveGlyphPack_u` to `WarningTriangleIcon`

### icons/ReactIconsLargeSolidPack.jsx

- `ReactIconsLargeSolidPack_$` to `SaveIcon`
- `ReactIconsLargeSolidPack_a` to `CopyIcon`
- `ReactIconsLargeSolidPack_A` to `DatabaseIcon`
- `ReactIconsLargeSolidPack_B` to `PlusIcon`
- `ReactIconsLargeSolidPack_C` to `UserEditIcon`
- `ReactIconsLargeSolidPack_E` to `ArchiveIcon`
- `ReactIconsLargeSolidPack_F` to `MicrophoneIcon`
- `ReactIconsLargeSolidPack_G` to `UserIcon`
- `ReactIconsLargeSolidPack_h` to `CloudIcon`
- `ReactIconsLargeSolidPack_H` to `StarIcon`
- `ReactIconsLargeSolidPack_i` to `DocumentTextIcon`
- `ReactIconsLargeSolidPack_I` to `UnlockIcon`
- `ReactIconsLargeSolidPack_J` to `PauseIcon`
- `ReactIconsLargeSolidPack_k` to `FacebookIcon`
- `ReactIconsLargeSolidPack_l` to `ShieldHalfIcon`
- `ReactIconsLargeSolidPack_M` to `GitHubIcon`
- `ReactIconsLargeSolidPack_N` to `PowerIcon`
- `ReactIconsLargeSolidPack_O` to `AccountIcon`
- `ReactIconsLargeSolidPack_P` to `PdfFileIcon`
- `ReactIconsLargeSolidPack_q` to `TrashIcon`
- `ReactIconsLargeSolidPack_S` to `DownloadTrayIcon`
- `ReactIconsLargeSolidPack_u` to `LinkedInIcon`
- `ReactIconsLargeSolidPack_v` to `CloseBoldIcon`
- `ReactIconsLargeSolidPack_y` to `PlayIcon`
- `ReactIconsLargeSolidPack_Z` to `HelpCircleOutlineIcon`

### icons/ReactIconsMediumPack.jsx

- `ReactIconsMediumPack_b` to `CheckIcon`
- `ReactIconsMediumPack_c` to `CloseCircleIcon`
- `ReactIconsMediumPack_C` to `ImportIcon`
- `ReactIconsMediumPack_D` to `HelpCircleIcon`
- `ReactIconsMediumPack_i` to `CaretDownIcon`
- `ReactIconsMediumPack_I` to `WarningIcon`
- `ReactIconsMediumPack_n` to `ShareOutlineIcon`
- `ReactIconsMediumPack_N` to `SmileIcon`
- `ReactIconsMediumPack_P` to `OpenInNewIcon`
- `ReactIconsMediumPack_q` to `CloseThinIcon`
- `ReactIconsMediumPack_Q` to `EyeIcon`
- `ReactIconsMediumPack_R` to `ServerIcon`
- `ReactIconsMediumPack_v` to `GiftIcon`
- `ReactIconsMediumPack_y` to `FrownIcon`
- `ReactIconsMediumPack_Y` to `SaveDownloadIcon`

### icons/ReactIconsPair.jsx

- `ReactIconsPair_Y` to `SyncIcon`

### icons/ReactIconsSevenGlyphPack.jsx

- `ReactIconsSevenGlyphPack_a` to `SunIcon`
- `ReactIconsSevenGlyphPack_e` to `ChevronRightIcon`
- `ReactIconsSevenGlyphPack_G` to `DoubleChevronDownIcon`
- `ReactIconsSevenGlyphPack_H` to `MoonIcon`
- `ReactIconsSevenGlyphPack_N` to `DoubleChevronUpIcon`
- `ReactIconsSevenGlyphPack_O` to `RefreshIcon`
- `ReactIconsSevenGlyphPack_V` to `ExternalLinkIcon`

### icons/ReactIconsSingleGlyph.jsx

- `ReactIconsSingleGlyph_f2` to `RawContentPreview`

### icons/ReactIconsStrokePack.jsx

- `ReactIconsStrokePack_b` to `SignInIcon`
- `ReactIconsStrokePack_l` to `MessagePauseIcon`
- `ReactIconsStrokePack_m` to `MessageCheckIcon`
- `ReactIconsStrokePack_Q` to `SpinnerIcon`

### icons/ReactIconsThreeGlyphPack.jsx

- `ReactIconsThreeGlyphPack_b` to `KeyAngledIcon`
- `ReactIconsThreeGlyphPack_P` to `CodeSlashIcon`
- `ReactIconsThreeGlyphPack_W` to `AlertTriangleIcon`

### icons/VideoAndSpreadsheetIcons.jsx

- `VideoAndSpreadsheetIcons_f2` to `TableIcon`

### marketing/PromotionPricingRules.jsx

- `h` to `CYBER_MONDAY_PHASE_ID`
- `P` to `getPromotionEnd`
- `PromotionPricingRules_B` to `getNextWeeklyPromotionDate`
- `PromotionPricingRules_i` to `formatPrice`
- `PromotionPricingRules_L` to `getPromotionUpgradePrice`
- `PromotionPricingRules_t` to `getNextPromotionChangeTime`
- `Z` to `getActivePromotion`

### marketing/SaleCouponButton.jsx

- `SaleCouponButton_f2` to `CouponCodeCopyButton`

### marketing/TeamPromotionPanel.jsx

- `f` to `trustedBrandLogos`

### plugins/AttachmentParameterUtilities.jsx

- `AttachmentParameterUtilities_j` to `collectAttachmentParameterIDs`
- `AttachmentParameterUtilities_M` to `annotateAttachmentParameters`
- `AttachmentParameterUtilities_Z` to `resolveAttachmentParameters`
- `c` to `getAttachmentParameterNames`

### plugins/DynamicContextManager.jsx

- `DynamicContextManager_S` to `MAX_DYNAMIC_CONTEXT_ENDPOINTS`

### plugins/McpConnectorClient.jsx

- `f` to `McpConnectorFetchError`
- `G` to `McpConnectorUpgradeRequiredError`
- `McpConnectorClient_U` to `McpConnectorClient`

### plugins/McpConnectorProvider.jsx

- `G` to `McpConnectorClientNotInitializedError`
- `McpConnectorProvider_U` to `McpConnectorProvider`
- `McpConnectorProvider_x` to `useMcpConnector`

### plugins/McpConnectorSettings.jsx

- `McpConnectorSettings_f2` to `McpConnectorCredentialsForm`

### plugins/OAuthClient.jsx

- `b` to `pendingOAuthCalls`
- `G` to `OAuthClientRequiredError`
- `h` to `OAuthFlowClient`
- `k` to `OAuthClientRegistrationError`
- `OAuthClient_D` to `needsOAuthAuthorization`
- `v` to `OAuthRefreshTokenError`

### plugins/PluginDetailsAndSettings.jsx

- `PluginDetailsAndSettings_f2` to `PluginSkillInstructions`
- `PluginDetailsAndSettings_f3` to `PluginSkillOverview`

### plugins/PluginOAuthAuthentication.jsx

- `j` to `messageLkE00_`

### plugins/PluginOAuthCredentialsForm.jsx

- `b` to `documentFormatFeatures`
- `PluginOAuthCredentialsForm_f2` to `PluginOverview`

### plugins/PluginVariableInterpolation.jsx

- `o` to `interpolatePluginVariables`

### providers/ClaudeRequestAdapter.jsx

- `A` to `mergeTextContentsWithCitations`
- `ClaudeRequestAdapter_G` to `sortToolDefinitions`
- `ClaudeRequestAdapter_Y` to `parseGeminiCandidates`
- `E` to `transformAnthropicCodeExecution`
- `H` to `normalizeToolParametersSchema`
- `M` to `mediaMimePrefixes`
- `N` to `resolveMetaBlobText`
- `S` to `claudeNetworkErrorMessage`
- `U` to `documentMimeTypes`
- `v` to `buildAnthropicWebSearchCalls`
- `x` to `claudeParameterDefinitions`

### providers/EndpointReachabilityCheck.jsx

- `f` to `checkEndpointReachability`

### providers/GeminiRequestAdapter.jsx

- `B` to `filterResponsesContentParts`
- `en` to `reasoningEffortLevels`
- `er` to `reasoningEffortParamPaths`
- `et` to `corsProxyPath`
- `F` to `parseResponsesApiOutput`
- `G` to `geminiNetworkErrorMessage`
- `k` to `requestGeminiCompletion`
- `K` to `requestOpenAIResponsesCompletion`
- `L` to `getResponsesOutputItemId`
- `M` to `responsesItemAllowedFields`
- `N` to `responsesContentTypesByRole`
- `Q` to `signatureFieldNames`
- `U` to `responsesMessageAllowedFields`
- `X` to `reasoningFieldNames`
- `Z` to `omitKeysDeep`

### providers/ModelImageMimeSupport.jsx

- `ModelImageMimeSupport_U` to `isImageMimeTypeSupported`
- `u` to `isGemini3OrNewer`

### providers/OpenAIChatCompletionsAdapter.jsx

- `b` to `chatContentTypesByRole`
- `f` to `omitAnimatedGifImage`
- `m` to `getToolNames`
- `M` to `mergeImagesIntoContent`
- `O` to `openAIChatNetworkErrorMessage`
- `OpenAIChatCompletionsAdapter_$` to `pickAllowedParameters`
- `OpenAIChatCompletionsAdapter_J` to `hasProviderTools`
- `R` to `openAIChatParameterDefinitions`
- `U` to `formatProviderError`
- `v` to `resolveProviderTools`
- `w` to `chatContentPartFields`
- `W` to `mergeByName`

### providers/ProviderToolConstants.jsx

- `m` to `PROVIDER_TOOL_CALL_TYPE`
- `ProviderToolConstants_$` to `PROVIDER_TOOL_IDS`
- `ProviderToolConstants_e` to `PROVIDER_TOOL_CALL_RESULT_TYPE`
- `ProviderToolConstants_o` to `hasProviderToolCalls`

### providers/ProviderToolMessageConversion.jsx

- `C` to `sanitizeClaudeContentBlocks`
- `E` to `claudeMessageFields`
- `ProviderToolMessageConversion_Y` to `convertAnthropicCodeExecutionContent`
- `S` to `buildClaudeFileContentUrl`
- `w` to `getAnthropicCodeExecutionOriginalCall`

### providers/UsageLimitUtilities.jsx

- `Q` to `isNamedLimitGroup`
- `UsageLimitUtilities_$` to `UsageLimitReachedError`
- `UsageLimitUtilities_A` to `buildLimitGroupOptions`
- `UsageLimitUtilities_k` to `TWO_WEEKS_MS`
- `UsageLimitUtilities_k2` to `getNextRulesetName`
- `UsageLimitUtilities_m` to `roundToBillions`
- `UsageLimitUtilities_N` to `LIMIT_TIME_UNIT`
- `UsageLimitUtilities_o` to `LIMIT_CHECK_IN`
- `UsageLimitUtilities_p` to `LIMIT_BY`
- `UsageLimitUtilities_P` to `MAX_TIME_VALUE_BY_UNIT`
- `UsageLimitUtilities_s` to `normalizeRuleNumbers`
- `UsageLimitUtilities_V` to `REFERRAL_FRIENDS_PURCHASED_THRESHOLD`
- `UsageLimitUtilities_V2` to `createLimitRule`
- `UsageLimitUtilities_W` to `maskEmail`
- `W` to `LIMIT_RULE_TYPE`

### state/ApplicationConstants.jsx

- `ApplicationConstants_$` to `FOLLOW_APP_THEME`
- `ApplicationConstants_A` to `HORIZONTAL_RULE_SPLIT_REGEX`
- `ApplicationConstants_b` to `BRAND_HUE`
- `ApplicationConstants_B` to `TYPINGMIND_ATTACHMENT_TYPE`
- `ApplicationConstants_C` to `MENTION_REGEX`
- `ApplicationConstants_D` to `EXPLANATION_ARG_KEY`
- `ApplicationConstants_e` to `CLAUDE_STREAMING_REQUIRED_MAX_TOKENS`
- `ApplicationConstants_E` to `GEMINI_MIN_THINKING_BUDGET`
- `ApplicationConstants_g` to `TEMPLATE_VARIABLE_REGEX`
- `ApplicationConstants_h` to `FINALIZE_RESPONSES_PROMPT`
- `ApplicationConstants_I` to `COMPLIANCE_BADGES`
- `ApplicationConstants_j` to `DEFAULT_CONTENT_WIDTH`
- `ApplicationConstants_K` to `READ_KB_DOCUMENT_PLUGIN`
- `ApplicationConstants_l` to `REASONING_EFFORT_RATIOS`
- `ApplicationConstants_L` to `TM_ATTACHMENT_HASH_PREFIX`
- `ApplicationConstants_m` to `TM_PLUGIN_OUTPUT_TYPE`
- `ApplicationConstants_M` to `BRAND_COLOR`
- `ApplicationConstants_n` to `CLAUDE_MIN_THINKING_BUDGET`
- `ApplicationConstants_N` to `TM_ATTACHMENT_URL_PREFIX`
- `ApplicationConstants_o` to `SKILL_RESOURCE_TYPE`
- `ApplicationConstants_O` to `isKnownProviderApiUrl`
- `ApplicationConstants_Q` to `GEMINI_MAX_THINKING_BUDGET`
- `ApplicationConstants_r` to `DEFAULT_PROMPT_CATEGORIES`
- `ApplicationConstants_R` to `SYNC_FALLBACK_HEADER`
- `ApplicationConstants_s` to `CLOUD_STORAGE_1GB_PRODUCT_IDS`
- `ApplicationConstants_S` to `PLUGIN_PERMISSION_OPTIONS`
- `ApplicationConstants_t` to `PLUGIN_OUTPUT_TYPE`
- `ApplicationConstants_T` to `CLOUD_STORAGE_5GB_PRODUCT_IDS`
- `ApplicationConstants_U` to `SEARCH_KB_PLUGIN_ID`
- `ApplicationConstants_V` to `SEARCH_KB_PLUGIN`
- `ApplicationConstants_x` to `DEFAULT_FAVICON_URL`
- `ApplicationConstants_z` to `SYNC_CONTENT_ENCODING_HEADER`
- `d` to `READ_KB_DOCUMENT_PLUGIN_ID`
- `F` to `CLOUD_STORAGE_ADDON_OPTIONS`
- `H` to `ATTACHMENTS_PLUGIN`
- `J` to `CONTEXT_LIMIT_SUMMARY_PROMPT`
- `k` to `ATTACHMENT_COMMANDS`
- `p` to `SYNCABLE_BLOCK_TYPES`
- `P` to `ATTACHMENT_BLOCK_TYPES`
- `q` to `ATTACHMENT_FILE_TYPES`
- `w` to `ATTACHMENT_CMD_TYPE`
- `y` to `OPENAI_COMPLETION_ENDPOINTS`

### state/AsyncPriorityQueue.jsx

- `f` to `AsyncPriorityQueue`

### state/ClientCache.jsx

- `K` to `purgeExpiredClientCache`
- `m` to `getCachedValue`

### state/EventEmitterAdapter.jsx

- `f` to `EventEmitter`

### state/EventStreamParser.jsx

- `f` to `EventStreamParser`

### state/PopupStackContext.jsx

- `PopupStackContext_D` to `usePopupStack`
- `PopupStackContext_U` to `PopupStackProvider`

### state/PublicNetworkAddressValidation.jsx

- `PublicNetworkAddressValidation_A` to `BlockedAddressError`
- `PublicNetworkAddressValidation_C` to `fetchUrl`
- `PublicNetworkAddressValidation_V` to `publicAddressLookup`
- `Z` to `isPublicUrl`

### state/RuntimeEnvironment.jsx

- `C` to `isProduction`
- `H` to `getCloudUrl`
- `o` to `isDevelopment`
- `RuntimeEnvironment_l` to `getInstanceBaseHostname`
- `RuntimeEnvironment_m` to `isOwnAppUrl`
- `RuntimeEnvironment_o` to `getTrackingApiOrigin`
- `RuntimeEnvironment_u` to `getMcpConnectOrigin`
- `RuntimeEnvironment_v` to `getLicenseFallbackUrl`
- `RuntimeEnvironment_V` to `getBillingEnvironment`
- `RuntimeEnvironment_V2` to `getNormalizedIndividualAppUrl`
- `RuntimeEnvironment_x` to `getIndividualAppBaseUrl`
- `RuntimeEnvironment_Z` to `getCorsProxyPath`
- `T` to `getIndividualAppUrl`

### state/ServerHostConfigContext.jsx

- `ServerHostConfigContext_H` to `useServerHostConfig`
- `ServerHostConfigContext_U` to `ServerHostConfigProvider`

### state/SiteLocationContext.jsx

- `e` to `useSiteLocale`
- `SiteLocationContext_D` to `useLocalizedPath`
- `SiteLocationContext_G` to `buildLocalizedUrl`
- `SiteLocationContext_U` to `SiteLocationProvider`

### state/SyncResponseParser.jsx

- `b` to `SYNC_PHASE`
- `f` to `parseSyncResponse`
- `SyncResponseParser_a` to `appendProgressSample`
- `SyncResponseParser_D` to `createSyncProgressReporter`
- `SyncResponseParser_F` to `estimateSyncEta`

### state/UuidUtilities.jsx

- `UuidUtilities_f` to `isUuid`
- `UuidUtilities_f2` to `uuidv4`

### ui/AccountFormStyles.jsx

- `AccountFormStyles_a` to `DANGER_LINK_CLASS`
- `AccountFormStyles_A` to `DANGER_BUTTON_CLASS`
- `AccountFormStyles_E` to `WARNING_NOTICE_CLASS`
- `AccountFormStyles_g` to `INLINE_CODE_CLASS`
- `AccountFormStyles_k` to `MUTED_TEXT_CLASS`
- `AccountFormStyles_K` to `FIELD_TITLE_CLASS`
- `AccountFormStyles_P` to `FIELD_LABEL_CLASS`
- `AccountFormStyles_r` to `LINK_BUTTON_CLASS`
- `AccountFormStyles_T` to `NEUTRAL_BUTTON_CLASS`
- `AccountFormStyles_w` to `ERROR_NOTICE_CLASS`
- `AccountFormStyles_x` to `DISABLED_FIELDS_CLASS`
- `AccountFormStyles_y` to `CARD_BORDER_CLASS`
- `AccountFormStyles_Y` to `INLINE_LINK_CLASS`

### ui/InteractionHooks.jsx

- `InteractionHooks_k` to `useDebouncedValue`
- `InteractionHooks_l` to `useIsFirstRender`
- `InteractionHooks_m` to `useClickOutside`

### ui/IntersectionObserverUtilities.jsx

- `IntersectionObserverUtilities_E` to `useInView`
- `z` to `InView`

### ui/LazyRenderContainer.jsx

- `LazyRenderContainer_f` to `LazyInViewContainer`

### ui/ObjectPathPatcher.jsx

- `ObjectPathPatcher_f` to `patchObjectAtPath`

### ui/SidebarIconButton.jsx

- `SidebarIconButton_f2` to `SidebarThemedIconButton`

### ui/TabButtonStyles.jsx

- `TabButtonStyles_h` to `TAB_BUTTON_HOVER_CLASS`
- `TabButtonStyles_L` to `TAB_BUTTON_ACTIVE_CLASS`
- `TabButtonStyles_o` to `MENU_ITEM_CLASS`
- `TabButtonStyles_w` to `BUTTON_BASE_CLASS`

## Icon names

Named by rendering the shape. Key is the generated name before naming.

### Account.jsx

- `MirrorInRtlWidthView` to `DoubleChevronLeftIcon`
- `MirrorInRtlWidthView2` to `DoubleChevronRightIcon`
- `WidthHeightView` to `RobotChatIcon`
- `WidthHeightView2` to `StackedDocumentsIcon`
- `WidthHeightView3` to `ChatBubbleDotsIcon`
- `WidthHeightView4` to `BookmarkBookIcon`
- `WidthHeightView5` to `WarningTriangleIcon`
- `WidthHeightView6` to `SignOutIcon`
- `WidthHeightView7` to `RocketIcon`
- `WidthHeightView8` to `MailIcon`
- `WidthHeightView9` to `GiftIcon`

### Agents.jsx

- `WidthHeightView` to `FolderSearchIcon`
- `WidthHeightView2` to `LockFilledIcon`

### Canvas.jsx

- `CanvasView` to `BoldIcon`
- `CanvasView2` to `ItalicIcon`
- `CanvasView3` to `UnderlineIcon`
- `CanvasView4` to `StrikethroughIcon`
- `CanvasView5` to `NumberedListIcon`
- `CanvasView6` to `BlockQuoteIcon`
- `CanvasView7` to `CodeBlockIcon`

### ChatPage.jsx

- `WidthHeightView` to `HalfStarIcon`
- `WidthHeightView10` to `CommentAlertIcon`
- `WidthHeightView11` to `ChatVerifiedIcon`
- `WidthHeightView12` to `PinIcon`
- `WidthHeightView13` to `FolderOpenIcon`
- `WidthHeightView14` to `PencilFilledIcon`
- `WidthHeightView15` to `DocumentExportIcon`
- `WidthHeightView17` to `ChatSearchIcon`
- `WidthHeightView18` to `FolderPlusIcon`
- `WidthHeightView19` to `FolderMoveIcon`
- `WidthHeightView20` to `GemIcon`
- `WidthHeightView22` to `ProfileLeafIcon`
- `WidthHeightView23` to `ArrowUpRightIcon`
- `WidthHeightView24` to `NewspaperIcon`
- `WidthHeightView25` to `BlocksIcon`
- `WidthHeightView26` to `ProcessorChipIcon`
- `WidthHeightView27` to `UserGroupIcon`
- `WidthHeightView28` to `DatabaseKeyIcon`
- `WidthHeightView29` to `SparkleQuillIcon`
- `WidthHeightView30` to `DocumentBlockedIcon`
- `WidthHeightView31` to `PasswordFieldIcon`
- `WidthHeightView32` to `SparkleIcon`
- `WidthHeightView4` to `KeyIcon`
- `WidthHeightView6` to `SpeakerWavesIcon`
- `WidthHeightView7` to `ImageIcon`
- `WidthHeightView8` to `ExclamationIcon`
- `WidthHeightView9` to `InfoIcon`

### ChatStorage.jsx

- `ChatStorage_f` to `BookmarkBookIcon`
- `ChatStorage_f2` to `PaperclipIcon`
- `ChatStorage_f3` to `PencilLineIcon`
- `ChatStorage_f4` to `PlusIcon`
- `ChatStorage_f5` to `RefreshIcon`
- `ChatStorage_f7` to `MagicWandIcon`

### MermaidView.jsx

- `WidthHeightView` to `ExpandDiagonalIcon`

### Models.jsx

- `WidthHeightView` to `AddCircleDashedIcon`
- `WidthHeightView3` to `SortDescendingIcon`

### ProviderSettings.jsx

- `WidthHeightView` to `LockIcon`

### Settings.jsx

- `WidthHeightView` to `PencilSparkleIcon`
- `WidthHeightView2` to `HexagonCircleIcon`

### SettingsPanel.jsx

- `WidthHeightView` to `DocumentSpeakerIcon`

### agents/MemoryDetailDialog.jsx

- `WidthHeightView` to `FolderFilledIcon`

### agents/SkillInstallationDialog.jsx

- `SkillInstallationDialog_f5` to `ArchiveDownloadIcon`

### attachments/DocumentUploadAndTextInput.jsx

- `WidthHeightView` to `RepeatIcon`

### attachments/ImageUploader.jsx

- `WidthHeightView` to `UploadIcon`

### attachments/TrainingDataFileUploader.jsx

- `TrainingDataFileUploader_f` to `GearIcon`

### chat/AttachmentAndImageViewer.jsx

- `WidthHeightView` to `CollapseDiagonalIcon`

### chat/ChatFilesPanel.jsx

- `WidthHeightView` to `ChatBubbleIcon`

### i18n/AccountLocaleAndAuthIcons.jsx

- `AccountLocaleAndAuthIcons_f2` to `KeyVerticalIcon`

### icons/ClockSearchAndUtilityIcons.jsx

- `ClockSearchAndUtilityIcons_f3` to `EraserIcon`
- `ClockSearchAndUtilityIcons_f4` to `StackedCopyIcon`
- `ClockSearchAndUtilityIcons_f5` to `LightbulbIcon`
- `ClockSearchAndUtilityIcons_f6` to `ChecklistIcon`

### icons/CloudOffAndGridIcons.jsx

- `CloudOffAndGridIcons` to `CloudOffIcon`

### icons/EditChatAndExternalLinkIcons.jsx

- `EditChatAndExternalLinkIcons` to `ChatEditIcon`
- `EditChatAndExternalLinkIcons_f2` to `BranchSplitIcon`

### icons/NanoIdAndIcon.jsx

- `NanoIdAndIcon_f2` to `ReturnArrowIcon`

### icons/QuotationAndChatIcons.jsx

- `QuotationAndChatIcons_f2` to `ChatSparkleIcon`

### icons/ReactIconsLargeSolidPack.jsx

- `ReactIconsLargeSolidPack_t` to `CircleSolidIcon`
- `ReactIconsLargeSolidPack_T` to `SquareSolidIcon`
- `ReactIconsLargeSolidPack_W` to `StopSquareIcon`

### icons/VideoAndSpreadsheetIcons.jsx

- `VideoAndSpreadsheetIcons` to `VideoCameraIcon`

### providers/ModelCapabilityIndicators.jsx

- `WidthHeightView` to `EyeOffIcon`
- `WidthHeightView2` to `PuzzleOffIcon`

### state/ScreenWakeLockAndIcon.jsx

- `ScreenWakeLockAndIcon_f2` to `BroomIcon`
