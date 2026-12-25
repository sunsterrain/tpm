// Conversion plan, phase 5: every file moves out of source/modules into the feature, shared folder or service it belongs to.
// Files move whole. Pass --list to see where each one would go without changing anything.
import fs from "node:fs";
import path from "node:path";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import { moveFiles } from "../refactor.mjs";
const traverse = traverseModule.default || traverseModule;

const words = (text) => text.trim().split(/\s+/);
const named = {}; // file name (without "Elements" and extension) -> folder
const put = (folder, text) => { for (const name of words(text)) { if (named[name]) throw Error(name + " is listed twice"); named[name] = folder; } };

// The former ChatPageParts, by what each file is about.
put("features/models", `ModelPicker ModelPickerSearchInput ModelSearchInput ModelSettingsDialog ModelSettingsPresetNameInput ReasoningEffortBadge ThinkingEffortButton BackgroundModeButton EMPTY_MODEL_IDS thinkingEffortOptions ReasoningEffortIcons PromptCachingPreview ContextLengthLimitButton`);
put("features/providers", `ApiKeyIcon ApiKeyProviders ApiKeysUnlockButton CorsErrorEnableProxyButton DecryptKeysDialog ProviderFormField couldNotConnectToApiFromMessage networkTroubleMessage`);
put("features/agents", `AgentCombobox AgentMemoriesPopover AgentSelector CharacterSummary CurrentCharacter ImportAgentsDialog PinnedCharacters ShareAgent InitialContextErrorDialog DynamicContextResultsExpandButton dynamicContextSourceLabels unableToImportAiAgentMessage INSTALL_SKILL_PARAM parseGithubSkillUrl setPendingInstallSkillUrl handleEnabledPluginsMapPluginIDs`);
put("features/plugins", `EnabledPlugins InitializeDefaultPlugins OauthCallbackDialog PluginPresetDialog PluginPresetMenuItem PluginsDialog PluginsNavPluginMenuItem PluginsNavMenuButton ToolboxCodeInput getEnabledPlugins getPresetPlugins BingSearchIcon FallbackSearchIcon BraveSearchIcon DuckDuckGoSearchIcon GoogleSearchIcon`);
put("features/chat/sidebar", `ChatFilterSort ChatFolder ChatSidebar SidebarBeginningPart SidebarMiddlePart SidebarChatItem ChatItemSelectPanel BulkChatActions FolderDeleteDialog FolderRenderHeader FolderSelectDialog SetFolderOpenStateSetFolderList ProjectInfo ProjectSettings ProjectSettingsDialog SelectionPanel chatFilterButtonClasses chatFilterRowClasses chatFilterSectionHeaderClasses chatSortOptions folderCollisionDetection normalizeFolderOrder sortChatsBySelectedOption FolderDepthLines FolderMoveIcon FolderOpenIcon FolderOptionIcon FolderPlusIcon DroppableArea DraggableItem ChatTagsDialog ExampleChatsLoader`);
put("features/chat/search", `ChatSearch SearchInput filterAndHighlightResults ChatSearchIcon SearchResultDetails SearchShortcutButton`);
put("features/chat/sharing", `CloudShare ManageSharedLinks ShareArtifact ShareChatLink ShareFineTuneCopyButton SharedChatMessages ShareChatDialog TextShareCopyButton PublicChatGate saveSharedChatCopy exportChats`);
put("features/chat/composer", `ChatComposer InputQueue ToggleKbButton VoiceInputButton ChatUploads KbWelcomeDialog composerActionButtonClasses CHAT_TOOLBAR_ACTIONS ChatLimitsDialog PromptCombobox OutputCustomInstructionsSettingContainer OutputFormatSettings OutputLanguageSettings OutputSettingsDialog OutputToneSettingContainer OutputWritingSettingContainer ClearOutputSettingsButton`);
put("features/chat/generation", `FinalizeResponseResetPromptButton FinalizeInstructionDetails createChatController handleMessagesMessageUUID handleMessagesIsHiddenToolCall mergeIntoMessageField replaceFirstTextPart getChatModelIds formatTokenCount emptyEstimatedCost hiddenToolCallStates`);
put("features/chat/conversation", `ActivityGroup AssistantTypingIndicator AssistantTypingIcon ChatAvatarContainer ChatMinimap ChatRightPanel ConversationActions ConversationStart MessageHistory MessageSkeleton MessageUserAvatarButton MultiResponseGroup MultiResponseReplyButton ResponseDeltaMessageView ResponseItem ResponseStatsDialog SideChat ToolCallDetails MessageCostEstimate WebSearchSourcesDialog TemporaryChatPreview EMPTY_PINNED_MESSAGES messageActionLabels CHAT_LAYOUT_OPTIONS LayoutSwitcherOptionButton hasRoomForSidePanel closestKatexElement ChatTitleMenuContainer NarrowResponseIcon WidenResponseIcon`);
put("features/chat/history", `ChatSnapshotViewerDialog restoreChatSnapshot forkChatAtMessage`);
put("features/chat", `useShortcutRenderer useKeyboardShortcut keyCodeToKey PlatformShortcut`);
put("features/backup", `BackupReminder CloudStorageLimitDialog DataModeSelection FirstSyncDialog FirstSyncScreen ImportDataDialog InitialSync RemindUnsyncedChatsReviewButton SyncErrorDialog UnsyncedChatsDialog BackupSyncDialog SyncStatusIndicator WorkspaceQuickSyncButton IMPORT_STEP_COMPLETED IMPORT_STEP_CONFIRM IMPORT_STEP_ERROR IMPORT_STEP_PREPARING isEmptyImportData`);
put("features/authentication", `AdminAuthDialog AdminSessionExpiredDialog HostedUserMenu LoginButton LoginPageLayout MfaLogin MfaRequired MfaRequiredBanner TrustConnection TurnstileWidget LoginOauthButton AUTH_COOKIES CONNECTION_TRUST_DESTINATION_KEY COOKIE_SAMESITE_MIGRATED_KEY GOOGLE_LOGIN_ERROR_PARAM MFA_EXPIRED_ERRORS TRUST_CONNECTION_EXPIRED_ERRORS loginFailedMessage getLoginErrorMessage handleEnabled postPasskeyLogin CloudLoginPrivacyLink PasswordFieldIcon`);
put("features/organization", `AdminAccountMenuButton OrgLoginGoogleButton OrgLoginSsoConnectionButton OrganizationLogin OrgLoginPanel organizationLoginFailedMessage AdminSupportButton CustomBrandSectionContainer SuspendedOrganization`);
put("features/account", `AccountDialog CustomLicenseBuyDialog CustomLicenseReminderDialog LicenseReminderDialog LicenseUserUpgradeButton ProfileSettings PurchaseConfirmation ReferralDialog CloudUserIDHasSentFirstMessageView UpgradeLicenseButton UpgradeOfferBadge UserPanel UserProfileImage UserSummary BuyLicenseDialog ThankYouLicenseNotFound NavSecuritySection verifyLicensePeriodically SetappReloadButton failedToLoadPaddleCheckoutMessage MacAppDialog MobileAppTipDismissButton`);
put("features/settings", `LanguageButton LanguageOption SidebarColorDialog SidebarThemeContainer SystemThemeIcon DarkModeButton SpeechSettingsDialog`);
put("features/marketing", `ConnectorSetupDemo DeepResearchDemo ExitIntentDialog LandingHero LandingPage LandingSaleBannerButton LandingStatusIcon LandingBuyLicenseButton LandingTrustpilotReviewLink LicenseCostComparison LicensePricing PricingPlanItem MarketingFooter MarketingLanguageSwitcher Marquee ModelComparisonDemo Navigation OrbitingCircles PageFooterLink PageMetadata buildPageMetadataCss PlansRenderBuyButton PricingSaleHeadlinePanel PromotionCountdown ReviewRatings ReviewSiteBadges ReviewWidget ShowTitleView SparklesText TestimonialCard TestimonialsCarousel WebSearchDemo AlternatingArrows customerReviews featureGroups frequentlyAskedQuestions guideLinks industryExamples licensePlans planFeatures pricingSections reviewAvatarPositions teamExamples testimonials AB_LANDING_CTA_KEY AB_PRICING_TIERS_KEY getOrAssignAbVariant readStoredAbVariant footerBlogLinks footerCaseStudyLinks footerCompanyLinks footerLegalLinks footerToolLinks guidePagePatterns landingBenefitMessages landingCustomerLogos landingHeroGradient languageSwitcherToneClasses licenseComparisonRows licensePrice paidLicensePlans pricingLocaleMap reviewRatings socialLinks testimonialBadgeSources testimonialSourceColorClasses testimonialSourceLogos discountPercentage AnimatedList AwardLeaf DiscountRibbon FeatureCard FeatureGrid GradientBackdrop LandingSectionSpacer LandingSpacer LicenseGuarantees PricingTooltip SalesDataChatPreview Sparkle StarRating TestimonialAvatar DYNAMIC_ROUTE_SEGMENT_PATTERN splitRouteSegments LocalizedLink`);
put("features/workspace", `ChatWorkspace ChangelogButton FeedbackSupportItem OnboardingChecklist UnsupportedBrowserDialog WorkspaceBar WorkspaceChangelogUpdateLink WorkspaceProfileButton WorkspaceTabSkeleton WorkspaceUpdates WorkspaceLayout NewVersionAlert SendFeedbackButton FEED_LOCALE_ALIASES LAST_VERSION_DATE_KEY changelogLabelClasses changelogLabelMessages changelogSkeletonRows feedbackSupportItems workspaceTabTextOverrides changelogFeed fetchChangelogFeed fetchFeedOnce loadChangelogFeed DynamicImportReloadButton ReloadAfterDelay iconEntries TipSlot`);
put("i18n", `localeFlags LOCALE_FLAG_WIDTHS LocaleFlag`);
put("shared/ui", `DelayedTransition IconTextButton LazyRenderInView AnimatedEllipsis BrandLogo TitleWithDescription TypingMindLogoHeading`);
put("shared/ui/styles", `dropdownAnchorClasses iconButtonClasses skeletonBlockClasses smallLabelClasses`);
put("shared/constants", `genericErrorMessage somethingWentWrongMessage sorrySomethingWentWrongMessage DATA_URL_PATTERN PERCENT_ENCODED_BYTE_PATTERN PERCENT_ENCODED_SPLIT_PATTERN TEXT_MIME_PATTERN`);
put("shared/utils", `isUserCancelledError joinClassNames5 sleep toPositiveNumber revokeBlobUrls`);
put("services/api", `handlePathBody`);
const chatPageIcon = /(Icon|CoinsIcon|NetworkNodesFilledIcon)$/;

// Files that stood directly in modules/.
put("features/account", `Account`); put("features/agents", `Agents Memories`); put("application", `AppProviders Theme SessionReload`);
put("features/canvas", `Canvas`); put("features/chat", `ChatPage`); put("services/storage", `ChatStorage Storage StorageDebug`);
put("shared/ui", `CodeBlock Dialog Highlight Dragging Font MathRenderer MathStyles UnderlinePlugin`);
put("features/attachments", `DocumentPreview Files PdfWorker PowerPoint`); put("i18n", `English LocaleCookie Localization`);
put("features/chat/conversation", `MessageContent MessageRendering`); put("features/chat/generation", `ModelResponse`);
put("features/models", `Models`); put("features/speech", `NotificationSound Recorder Recording`);
put("features/plugins", `Plugins Toolbox ToolboxPayloads TestPanel`); put("features/providers", `ProviderCatalog ProviderSettings`);
put("services/sync", `Session`); put("features/prompts", `Settings`); put("features/settings", `SettingsPanel`); put("features/organization", `Teams`);

// modules/state and modules/providers hold several subjects.
put("services/browser", `RuntimeEnvironment ScreenWakeLockAndIcon`);
put("services/api", `ClientCache EventStreamParser PendingCallDeduplication SharedEnvironment`);
put("services/sync", `SyncResponseParser`);
put("shared/utils", `IsHttpUrl PublicNetworkAddressValidation`);
put("shared/constants", `ApplicationConstants`);
put("application", `PopupStackContext ServerHostConfigContext SiteLocationContext StaleVersionReloadDialog`);
put("features/settings", `SidebarThemeHook`);
put("features/models", `DefaultModelParametersHook InstalledModelsHook ModelAndProviderIcons ModelCapabilityIndicators ModelImageMimeSupport ModelParametersEditor ModelSelector`);
put("shared/hooks", `DebouncedValueHook InteractionHooks MountEffectHook`);
put("shared/utils", `ObjectPathPatcher joinClassNames`);
put("features/plugins/catalog", `BuiltInPluginCatalog McpIntegrationCatalog`); put("features/prompts/catalog", `BuiltInPromptCatalog`);
put("features/chat/history", `ExampleChatData`); put("shared/icons", `SpriteSheetManifest`); put("i18n", `SupportedLocaleCatalog`);

// Whole folders: every file below it goes to the folder on the right. The longest match wins.
const folders = Object.entries({
  "ChatPageParts/ChatComposerHandlers": "features/chat/composer/actions", "ChatPageParts/ChatComposerHooks": "features/chat/composer/hooks",
  "ChatPageParts/ChatComposerSections": "features/chat/composer", "ChatPageParts/ChatComposerViews": "features/chat/composer",
  "ChatPageParts/ChatWorkspaceHandlers": "features/workspace/actions", "ChatPageParts/ChatWorkspaceHooks": "features/workspace/hooks",
  AccountParts: "features/account", account: "features/account", AgentsParts: "features/agents", "AgentsParts/AgentEditorHandlers": "features/agents/editor",
  "AgentsParts/AgentEditorHooks": "features/agents/editor", "AgentsParts/AgentEditorSections": "features/agents/editor", "AgentsParts/AgentEditorViews": "features/agents/editor",
  AppProvidersParts: "application", CanvasParts: "features/canvas", ChatStorageMembers: "services/storage", ChatStorageSections: "features/backup", DialogParts: "shared/ui",
  DocumentPreviewParts: "features/attachments/preview", DocumentPreviewViews: "features/attachments/preview", MemoriesParts: "features/agents/memories",
  MessageContentParts: "features/chat/conversation/blocks", MessageContentViews: "features/chat/conversation/blocks", MessageRenderingParts: "features/chat/conversation/markdown",
  ModelResponseParts: "features/chat/generation", "ModelResponseParts/ModelResponseGeneratorMembers": "features/chat/generation/tools",
  ModelsParts: "features/models", "ModelsParts/CustomModelEditorHandlers": "features/models/customModel", "ModelsParts/CustomModelEditorHooks": "features/models/customModel",
  "ModelsParts/CustomModelEditorSections": "features/models/customModel", "ModelsParts/CustomModelEditorViews": "features/models/customModel", ModelsViews: "features/models",
  PluginsParts: "features/plugins", "PluginsParts/PluginEditorViews": "features/plugins/editor", ProviderCatalogParts: "features/models", "ProviderCatalogParts/builtInModelsParts": "features/models/catalog",
  ProviderSettingsParts: "features/providers", RecordingParts: "features/speech", SessionHandlers: "services/sync", SessionParts: "services/sync",
  SettingsPanelParts: "features/settings", SettingsParts: "features/prompts", SettingsViews: "features/prompts", ToolboxParts: "features/plugins/toolbox",
  agents: "features/agents", attachments: "features/attachments", audio: "features/speech", chat: "features/chat/conversation", i18n: "i18n", locales: "i18n/messages",
  icons: "shared/icons", marketing: "features/marketing", migrations: "services/storage/migrations", models: "features/models/catalog", plugins: "features/plugins",
  presets: "features/agents/catalog", providers: "features/providers", ui: "shared/ui",
  "components/Attachments": "features/attachments", "components/Login": "features/authentication", "components/Models": "features/providers", "components/Plugins": "features/plugins/editor",
  "components/blocks": "shared/ui/blocks", "components/buttons": "shared/ui/buttons", "components/common": "shared/ui/common", "components/fields": "shared/ui/fields",
  "components/icons": "shared/ui/icons", "components/layout": "shared/ui/layout", "components/menus": "shared/ui/menus", "components/text": "shared/ui/text", "components/ui": "shared/ui",
}).sort((a, b) => b[0].length - a[0].length);

// The remaining files of modules/chat belong to more specific parts of the chat.
Object.assign(named, {
  ArtifactCardsAndSearchSources: "features/artifacts", ArtifactPreviewAndToolbar: "features/artifacts", ArtifactsPanel: "features/artifacts",
  AttachmentAndImageViewer: "features/attachments", AttachmentItem: "features/attachments", ImageViewerDialog: "features/attachments", AttachmentReferenceResolver: "features/attachments",
  ChatGenerationEvents: "features/chat/generation", ContextUsageCalculator: "features/chat/generation", ContextWindowTruncation: "features/chat/generation",
  handleMessageSlots: "features/chat/generation", handleTextStart: "features/chat/generation", handleUnitMessagesUnitTokens: "features/chat/generation", SystemInstructionBuilder: "features/chat/generation",
  ChatRuntimeContext: "features/chat", ChatTitleRegeneration: "features/chat/history", ExamplesFolderLocalization: "features/chat/history",
  EmbeddedChat: "features/chat/sharing", PublicShareLinkPanel: "features/chat/sharing", ShareChatHtml: "features/chat/sharing",
  UsageLimitUtilities: "features/account", CloudLoginForm: "features/authentication", CloudLoginCaptcha: "features/authentication", MfaMethodChooser: "features/authentication",
  MfaProofForm: "features/authentication", MfaVerificationForm: "features/authentication",
});
const catalogFolder = (name) => (/Translations$|^English$/.test(name) ? "i18n/messages" : /Models$/.test(name) ? "features/models/catalog" : /Agents$/.test(name) ? "features/agents/catalog" : named[name]);

// Files that get a new name as well, because two former folders used the same one or because the old
// name described something else (the "Gemini adapter" was the OpenAI Responses connection).
const G = "providers/GeminiRequestAdapterParts/", C = "providers/ClaudeRequestAdapterParts/", T = "providers/ProviderToolMessageConversionParts/", O = "providers/OpenAIChatCompletionsAdapterParts/";
const renamed = {
  Agents: "features/agents/AgentsPage", "ChatPageParts/ReviewSiteBadges": "features/marketing/ReviewSiteBadgeRow",
  "ProviderCatalogParts/modelPricing": "features/models/catalog/createModelPricing", "ui/SearchInput": "shared/ui/SearchInput",
  "ChatPageParts/ChatSearchViews/SearchInput": "features/chat/search/ChatSearchDialogContent",
  "ChatPageParts/ImportDataDialogViews/ImportDataDialog": "features/backup/ImportDataDialogContent",
  "ChatPageParts/data/reviewRatings": "features/marketing/reviewRatingValues",
  "ChatPageParts/views/ArrowUpRightIcon": "shared/icons/ArrowUpRightCurvedIcon", "ChatPageParts/views/ImageIcon": "shared/icons/ImageFilledIcon", "ChatPageParts/views/UserGroupIcon": "shared/icons/UserGroupFilledIcon",
  "account/AccountSecuritySectionViews/AccountSecuritySection": "features/account/AccountSecuritySectionContent",
  "account/MfaVerificationFormParts/handlePathBody": "features/authentication/requestMfaEndpoint",
  "ChatPageParts/helpers/handlePathBody": "features/authentication/requestConnectionTrust",
  "providers/ClaudeRequestAdapter": "features/providers/claude/ClaudeRequestAdapter", [C + "requestClaudeCompletion"]: "features/providers/claude/requestClaudeCompletion",
  "providers/ProviderToolMessageConversion": "features/providers/claude/ClaudeMessageConversion", [T + "handleMessagesCacheController"]: "features/providers/claude/buildClaudeMessages",
  [T + "handleBlockCacheController"]: "features/providers/claude/convertClaudeContentBlock", [T + "handleContentEndpoint"]: "features/providers/claude/downloadClaudeOutputFiles",
  [C + "handleMessagesFunctions"]: "features/providers/gemini/buildGeminiRequestBody", [C + "handleMessagesCacheController"]: "features/providers/gemini/buildGeminiContents",
  [G + "helpers/requestGeminiCompletion"]: "features/providers/gemini/requestGeminiCompletion", [G + "handleGroundingMetadataTextContent"]: "features/providers/gemini/addGroundingCitations",
  "providers/GeminiRequestAdapter": "features/providers/openai/OpenAIResponsesAdapter", [G + "handleDataBuffer"]: "features/providers/openai/applyResponsesStreamEvent",
  [G + "handleEndpointRequestID"]: "features/providers/openai/retrieveOpenAIResponse", [G + "handleContentEndpoint"]: "features/providers/openai/downloadResponsesOutputFiles",
  [G + "handleMessagesCacheController"]: "features/providers/openai/buildResponsesInput", [G + "helpers/filterResponsesContentParts"]: "features/providers/openai/filterResponsesContentParts",
  [G + "helpers/getResponsesOutputItemId"]: "features/providers/openai/getResponsesOutputItemId", [G + "data/responsesItemAllowedFields"]: "features/providers/openai/responsesItemAllowedFields",
  [G + "data/responsesMessageAllowedFields"]: "features/providers/openai/responsesMessageAllowedFields",
  "providers/OpenAIChatCompletionsAdapter": "features/providers/openai/OpenAIChatCompletionsAdapter", [O + "requestOpenAICompletion"]: "features/providers/openai/requestOpenAICompletion",
  [O + "handleMessagesCacheController"]: "features/providers/openai/buildChatCompletionsMessages", [O + "restoreReasoningDetails"]: "features/providers/openai/restoreReasoningDetails",
  [O + "handleBodyModelParameters"]: "features/providers/applyModelParameters", [G + "readOVERRIDEHOSTEDCOMPLETIONENDPOINT"]: "features/providers/requestModelCompletion",
  [G + "views/GeminiRequestAdapter"]: "features/providers/createProviderToolTimer",
};
const unused = new Set(Object.keys(renamed));

const hasMarkup = (file) => {
  let found = false;
  traverse(parse(fs.readFileSync(file, "utf8"), { sourceType: "module", plugins: ["jsx"] }), { "JSXElement|JSXFragment"(p) { found = true; p.stop(); } });
  return found;
};
const table = new Map(), undecided = [];
for (const file of fs.readdirSync("source/modules", { recursive: true }).filter((f) => /\.(jsx?|json)$/.test(f))) {
  const ending = path.extname(file), name = path.basename(file, ending), base = name.replace(/Elements$/, ""), parent = path.dirname(file);
  const own = file.slice(0, -ending.length), owner = own.replace(/Elements$/, "");
  const target = renamed[own] ?? (renamed[owner] && renamed[owner] + "Elements");
  const composer = /^ChatPageParts\/Chat(Composer|Workspace)(Hooks|Handlers|Sections|Views)$/.test(parent);
  // `Name` + `NameParts/` keep their own folder when the parts have generic names.
  if (target) {
    unused.delete(own);
    table.set("modules/" + file, target + (ending === ".jsx" && !hasMarkup("source/modules/" + file) ? ".js" : ending));
    continue;
  }
  let folder = parent === "catalogs" ? catalogFolder(name) : (!composer || !folders.some(([f]) => f === parent)) && !/^components/.test(parent) ? (named[name] ?? named[base]) : undefined;
  if (!folder && /^ChatPageParts/.test(parent) && !composer) folder = chatPageIcon.test(name) ? "shared/icons" : undefined;
  if (!folder && !(/^ChatPageParts/.test(parent) && !composer)) folder = folders.find(([f]) => parent === f || parent.startsWith(f + "/"))?.[1];
  if (!folder) { undecided.push(file); continue; }
  table.set("modules/" + file, `${folder}/${name}${ending === ".jsx" && !hasMarkup("source/modules/" + file) ? ".js" : ending}`);
}
// Same name in two former folders: the second keeps the name of its owner in front.
const taken = new Map(fs.readdirSync("source", { recursive: true }).filter((f) => !f.startsWith("modules/")).map((f) => [f.toLowerCase().replace(/\.jsx?$/, ""), f]));
const clashes = [];
for (const [from, to] of table) { const key = to.toLowerCase().replace(/\.jsx?$/, ""); if (taken.has(key)) clashes.push(`${from} and ${taken.get(key)} -> ${to}`); else taken.set(key, from); }
if (unused.size) throw Error("Not found: " + [...unused].join(", "));
if (undecided.length || clashes.length || process.argv.includes("--list")) {
  const counts = {};
  for (const to of table.values()) counts[path.dirname(to)] = (counts[path.dirname(to)] ?? 0) + 1;
  console.log(counts, "\nundecided:", undecided.join(" "), "\nclashes:\n" + clashes.join("\n"));
} else console.log(await moveFiles("source", table));
