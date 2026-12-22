import "./icons/DisconnectedPlugIcon.jsx";
import "./icons/DocumentIcon.jsx";
import "./icons/ScrollIcon.jsx";
import "./ui/SidebarIconButton.jsx";
import "./icons/UserOutlineIcon.jsx";
import "./icons/ShieldIcon.jsx";
import "./ui/SearchInput.jsx";
import "./ui/MountEffectHook.jsx";
import "./icons/ChevronUpIcon.jsx";
import "./icons/GridIcon.jsx";
import "./icons/ListLayoutIcon.jsx";
import "./ui/ThemedButton.jsx";
import "./icons/ReplyIcon.jsx";
import "./icons/ChevronDownIcon.jsx";
import "./icons/CheckIcon.jsx";
import "./icons/StarFilledIcon.jsx";
import "./icons/LoadingSpinner.jsx";
import "react/jsx-runtime";
import "./LocaleCookie.jsx";
import "./Localization.jsx";
import "@lingui/core";
import "@lingui/react";
import * as PaddlePaddleJsImport from "@paddle/paddle-js";
import "@sentry/browser";
import * as React from "react";
import "./Dialog.jsx";
import "./Account.jsx";
import "./Session.jsx";
import "./icons/ChevronLeftIcon.jsx";
import { createPersistedState } from "./LocalState.jsx";
import {
  messageActions,
  migrateDefaultModel,
  migrateUserCharacters,
  migrateUserPromptsToIndexedDB,
  migrateUserCharactersToIndexedDB,
  migrateInstalledPluginsToIndexedDB,
  migrateChatList,
  migrateFolderList,
  migrateAnthropicEndpoint,
  normalizeUserProfiles,
  migrateUserProfileHistory,
  migrateDarkThemeToThemeMode,
  migrateSearchKeyToPlugin,
  removeLegacyTokenUsage,
  migrateFolderChatIds,
  restoreBuiltInAgentTypes,
  migrateCustomModels,
  migrateBlobStorage,
  migrateChatAgentReferences,
  migrateDefaultModelParameters,
  migrateProviderSettings,
  migrateInstalledModelIds,
  migrateMessageAnnotations,
  removeUnusedOpenRouterImages,
} from "./ChatUtilities.jsx";
import "./state/SiteLocationContext.jsx";
import "./i18n/PublicSiteRouting.jsx";
import "./i18n/SiteLocaleHook.jsx";
import "./marketing/PromotionPricingRules.jsx";
import "./marketing/SaleCouponButton.jsx";
import "./marketing/ActivePromotionHook.jsx";
import "./icons/ArrowRightIcon.jsx";
import "./state/RuntimeEnvironment.jsx";
import "./i18n/ApiErrorTranslations.jsx";
import SharedEnvironment from "./state/SharedEnvironment.jsx";
import "react-tooltip";
import "./icons/AlertCircleIcon.jsx";
import "./icons/BookIcon.jsx";
import "./icons/ArchiveBoxIcon.jsx";
import "./icons/EditChatAndExternalLinkIcons.jsx";
import "./icons/CheckCircleFilledIcon.jsx";
import "./icons/ClockHistoryIcon.jsx";
import "./icons/CloudOutlineIcon.jsx";
import "./icons/CodeFileIcon.jsx";
import "./icons/CommandKeyIcon.jsx";
import "./icons/EyeIcon.jsx";
import "./icons/DownloadDocumentIcon.jsx";
import "./icons/FolderIcon.jsx";
import "./icons/SunIcon.jsx";
import "./icons/GlobeIcon.jsx";
import "./icons/SparkleHexagonIcon.jsx";
import "./icons/ImageIcon.jsx";
import "./icons/ImportIcon.jsx";
import "./icons/PlayIcon.jsx";
import "./icons/PaletteIcon.jsx";
import "./icons/PinOutlineIcon.jsx";
import "./icons/ShuffleIcon.jsx";
import "./icons/SlidersIcon.jsx";
import "./icons/TagIcon.jsx";
import "./icons/ShareIcon.jsx";
import "./icons/UserGroupIcon.jsx";
import "./ChatStorage.jsx";
import "./icons/SidebarLayoutIcon.jsx";
import "./chat/ChatRuntimeContext.jsx";
import "./agents/UserCharactersHook.jsx";
import "./ui/InteractionHooks.jsx";
import "./agents/MemoryCommandRuntime.jsx";
import "./plugins/PluginIcon.jsx";
import "./icons/HistoryRefreshIcon.jsx";
import "./providers/ModelAndProviderIcons.jsx";
import "./icons/PuzzlePieceIcon.jsx";
import "./icons/WarningTriangleIcon.jsx";
import "./i18n/RightToLeftLayoutUtilities.jsx";
import "./MessageContent.jsx";
import "./state/ApplicationConstants.jsx";
import "./Toolbox.jsx";
import "./ui/CopyContentButton.jsx";
import "./chat/ImageContentBlock.jsx";
import "./Highlight.jsx";
import "classnames";
import "./icons/UserFilledIcon.jsx";
import "./attachments/ResolvedImageAndCharacterAvatar.jsx";
import "./providers/InstalledModelsHook.jsx";
import "./icons/ChevronRightIcon.jsx";
import "./state/ServerHostConfigContext.jsx";
import "./icons/EditPencilIcon.jsx";
import "./ui/ConfirmationButton.jsx";
import "./icons/ReactIconsStrokePack.jsx";
import "./icons/InfoCircleIcon.jsx";
import "./icons/TrashIcon.jsx";
import "./attachments/DocumentUploadAndTextInput.jsx";
import "./data/BuiltInPluginCatalog.jsx";
import JsCookieJsCookie from "js-cookie";
import "./icons/CloseIcon.jsx";
import "./i18n/SnapshotErrorTranslations.jsx";
import "./ui/StyledTextInput.jsx";
import "./ui/AccountFormStyles.jsx";
import "./account/MfaVerificationForm.jsx";
import "@simplewebauthn/browser";
import "./ui/LabeledCheckbox.jsx";
import "./account/HostedUserProvider.jsx";
import "./icons/ReactIconsLargeSolidPack.jsx";
import "./icons/PinFilledIcon.jsx";
import "./chat/ContextUsageCalculator.jsx";
import "./ui/LazyRenderContainer.jsx";
import "./ui/DebouncedValueHook.jsx";
import "./chat/ChatTitleRegeneration.jsx";
import "@dnd-kit/sortable";
import "lodash/sortBy";
import "./Dragging.jsx";
import "./ui/SortableItem.jsx";
import "./MathRenderer.jsx";
import "./ui/LabeledToggleSwitch.jsx";
import "./icons/ReactIconsMediumPack.jsx";
import "./providers/ModelParametersEditor.jsx";
import "./ui/StyledTextarea.jsx";
import "./plugins/PluginOAuthAuthentication.jsx";
import "./agents/MemoryDetailDialog.jsx";
import "./chat/ExamplesFolderLocalization.jsx";
import "./account/OrganizationUsageMetricsHook.jsx";
import "./icons/EyeOffIcon.jsx";
import "./i18n/TextDirectionHook.jsx";
import "./chat/AttachmentReferenceResolver.jsx";
import "./attachments/AttachmentContentBuilders.jsx";
import "./account/FeatureUpgradeNotice.jsx";
import "./icons/LinkIcon.jsx";
import "./icons/CopyIcon.jsx";
import "./chat/EmbeddedChat.jsx";
import "react-hot-toast";
import "./icons/MoreVerticalIcon.jsx";
import "./icons/QuotationAndChatIcons.jsx";
import "./icons/RadialIndicatorIcon.jsx";
import "./ProviderSettings.jsx";
import "./ui/JoinClassNames.jsx";
import "./Recording.jsx";
import "./icons/MicrophoneIcon.jsx";
import "./chat/ArtifactCardsAndSearchSources.jsx";
import "./data/ExampleChatData.jsx";
import SupportedLocaleCatalog from "./data/SupportedLocaleCatalog.jsx";
import "./plugins/PluginIdentity.jsx";
import "./plugins/OAuthClient.jsx";
import "./providers/DefaultModelParametersHook.jsx";
import "./agents/SkillArchiveUtilities.jsx";
import "./providers/ProviderSettingsHook.jsx";
import "lodash";
import dynamic from "next/dynamic";
import "next/router";
import "prop-types";
import "./icons/ReactIconsSevenGlyphPack.jsx";
import "./icons/ReactIconsFiveGlyphPack.jsx";
import "react-textarea-autosize";
import "./icons/ChatbotIcon.jsx";
import "./ui/ConfigurableToggleSwitch.jsx";
import "./attachments/FileFormatAndMimeUtilities.jsx";
import "./attachments/PresignedResourceFetch.jsx";
import "./state/ClientCache.jsx";
import "./providers/UsageLimitUtilities.jsx";
import "./attachments/SyncBlobPresigning.jsx";
import "./attachments/TextRangeExtractor.jsx";
import "./MessageRendering.jsx";
import "./providers/OpenAIChatCompletionsAdapter.jsx";
import "./ProviderCatalog.jsx";
import "./providers/EndpointReachabilityCheck.jsx";
import "./icons/ClockSearchAndUtilityIcons.jsx";
import "react-dom";
import "./icons/ExternalLinkIcon.jsx";
import "./providers/ModelCapabilityIndicators.jsx";
import "./icons/SettingsGearIcon.jsx";
import "./icons/MinusIcon.jsx";
import "@heroicons/react/24/outline";
import "./icons/ConnectedSquaresIcon.jsx";
import "./icons/ModularGridIcon.jsx";
import "./plugins/InstalledPluginsHook.jsx";
import "./icons/ReactIconsThreeGlyphPack.jsx";
import "./account/CloudLoginForm.jsx";
import "./icons/LockIcon.jsx";
import "next/script";
import "./Storage.jsx";
import { SYNC_PHASE } from "./state/SyncResponseParser.jsx";
import "./ModelResponse.jsx";
import "./Theme.jsx";
import "./ui/ObjectPathPatcher.jsx";
import "./plugins/PluginImportDialog.jsx";
import "./agents/SkillArchiveUploader.jsx";
import "./account/LinkedDeviceManagement.jsx";
import "styled-jsx/style";
import "@dnd-kit/core";
import "./state/SidebarThemeHook.jsx";
import "./agents/SkillInstallationDialog.jsx";
import "./icons/OverlappingSquaresIcon.jsx";
import "./icons/StarOutlineIcon.jsx";
import "./i18n/DateTimeFormatting.jsx";
import "./agents/PromptTagsInput.jsx";
import "./MermaidView.jsx";
import "./chat/AttachmentAndImageViewer.jsx";
import "./icons/RadialSpinnerIcon.jsx";
import "./ui/TabBar.jsx";
import "react-icons";
import "@radix-ui/react-scroll-area";
import "./plugins/PluginDetailsAndSettings.jsx";
import "./plugins/PluginOAuthCredentialsForm.jsx";
import "./agents/SkillResourcesTree.jsx";
import "./providers/ModelSelector.jsx";
import "./chat/PublicShareLinkPanel.jsx";
import "./agents/DynamicContextEndpointEditor.jsx";
import "lodash/snakeCase";
import "next/head";
import "./i18n/SiteLocaleAndPathUtilities.jsx";
import "react-color";
import "./audio/SpeechVolumeSettings.jsx";
import "./attachments/ImageUploader.jsx";
import "./chat/ChatGenerationEvents.jsx";
import "./icons/ReactIconsPair.jsx";
import "./icons/CloudFilledIcon.jsx";
import "./i18n/AccountLocaleAndAuthIcons.jsx";
import "./icons/BookmarkRibbonIcon.jsx";
import "./attachments/TrainingDataFileUploader.jsx";
import "date-fns";
import "./state/ScreenWakeLockAndIcon.jsx";
import "./icons/ArrowUpIcon.jsx";
import "./icons/OpenBookIcon.jsx";
import "./marketing/TeamPromotionPanel.jsx";
import "./icons/CloudOffAndGridIcons.jsx";
import "./icons/WifiIcon.jsx";
import "./account/MfaMethodChooser.jsx";
import "./account/MfaProofForm.jsx";
import "./account/MfaRecoveryCodesPanel.jsx";
import "./account/AccountSecuritySection.jsx";
import "fast-json-stable-stringify";
import "lodash/pick";
import "lodash/omit";
import "./providers/ProviderToolConstants.jsx";
let map;
let promise;
const initializePaddle = PaddlePaddleJsImport.initializePaddle;
let useDontShowStorageLimitPopup = createPersistedState(
  "useDontShowStorageLimitPopup",
);
import "./ChatPageParts/CloudStorageLimitDialog.jsx";
import { createLocalizedLink } from "./ChatPageParts/LocalizedLink.jsx";
let LocalizedLink = createLocalizedLink();
import "./ChatPageParts/ReviewRatings.jsx";
import "./ChatPageParts/PromotionView.jsx";
import "./ChatPageParts/PricingSaleHeadlinePanelView.jsx";
import { createFrequentlyAskedQuestions } from "./ChatPageParts/frequentlyAskedQuestions.jsx";
let frequentlyAskedQuestions = createFrequentlyAskedQuestions();
import "./ChatPageParts/ShowTitleView.jsx";
let useLicenseKey = createPersistedState("useLicenseKey");
import "./ChatPageParts/UpgradeLicenseButtonView.jsx";
import { createReviewAvatarPositions } from "./ChatPageParts/reviewAvatarPositions.jsx";
let reviewAvatarPositions = createReviewAvatarPositions();
import "./ChatPageParts/TestimonialShowSourceView.jsx";
import { createCustomerReviews } from "./ChatPageParts/customerReviews.jsx";
let customerReviews = createCustomerReviews();
import "./ChatPageParts/CoinsIcon.jsx";
import "./ChatPageParts/ApiKeyIcon.jsx";
import "./ChatPageParts/ChatBubbleIcon.jsx";
let useLicenseKey2 = createPersistedState("useLicenseKey");
import { createLicensePlans } from "./ChatPageParts/licensePlans.jsx";
let licensePlans = createLicensePlans();
import { createPlanFeatures } from "./ChatPageParts/planFeatures.jsx";
let planFeatures = createPlanFeatures();
import { createPricingSections } from "./ChatPageParts/pricingSections.jsx";
let pricingSections = createPricingSections();
import "./ChatPageParts/LicensePricing.jsx";
import "./ChatPageParts/LicenseCostComparison.jsx";
import "./ChatPageParts/PlansRenderBuyButtonView.jsx";
let useNewBackgroundBadgeClosed = createPersistedState(
  "useNewBackgroundBadgeClosed",
);
import "./ChatPageParts/BackgroundModeButton.jsx";
import "./ChatPageParts/BingSearchIcon.jsx";
import "./ChatPageParts/AgentCombobox.jsx";
import "./ChatPageParts/AgentMemoriesPopoverView.jsx";
import "./ChatPageParts/CurrentCharacter.jsx";
let useChatRightPanelWidth = createPersistedState("useChatRightPanelWidth");
import "./ChatPageParts/ChatRightPanelView.jsx";
import "./ChatPageParts/InputLanguageView.jsx";
import "./ChatPageParts/ToolCallDetails.jsx";
import "./ChatPageParts/MessageUserAvatarButtonView.jsx";
import "./ChatPageParts/GroupExpandedView.jsx";
import "./ChatPageParts/ChatAvatarContainerView.jsx";
import "./ChatPageParts/ModelSearchInputView.jsx";
let useFinalizeResponseSettings = createPersistedState(
  "useFinalizeResponseSettings",
);
import "./ChatPageParts/FinalizeResponseResetPromptButtonView.jsx";
import "./ChatPageParts/LoadingIsAssistantTypingView.jsx";
import "./ChatPageParts/ResponseDeltaMessageView.jsx";
import "./ChatPageParts/ResponseItem.jsx";
let useContentWidth = createPersistedState("useContentWidth");
let useWidenMultiResponse = createPersistedState("useWidenMultiResponse");
import "./ChatPageParts/MultiResponseGroup.jsx";
import "./ChatPageParts/CharacterSummary.jsx";
import "./ChatPageParts/ChatSnapshotViewerDialogView.jsx";
import "./ChatPageParts/ContextLengthLimitButtonView.jsx";
import "./ChatPageParts/TrustConnection.jsx";
import "./ChatPageParts/MfaLogin.jsx";
import "./ChatPageParts/OrgLoginGoogleButtonView.jsx";
import "./ChatPageParts/OrgLoginSsoConnectionButtonView.jsx";
import { postPasskeyLogin } from "./ChatPageParts/handlePathBody2.jsx";
let promise2 = Promise.resolve();
function requestLoginOptions() {
  let list = promise2.then(() =>
    postPasskeyLogin({
      path: "/options",
      body: {},
    }),
  );
  promise2 = list.catch(() => null);
  return list;
}
import "./ChatPageParts/OrganizationLogin.jsx";
import "./ChatPageParts/LoginButtonView.jsx";
import "./ChatPageParts/AdminAccountMenuButtonView.jsx";
import "./ChatPageParts/HostConfigSmallView.jsx";
import "./ChatPageParts/useKeyboardShortcut.jsx";
let useKeyboardShortcuts = createPersistedState("useKeyboardShortcuts");
import "./ChatPageParts/ChatMinimap.jsx";
let useShowEstimatedCost = createPersistedState("useShowEstimatedCost");
let useShowContextLengthIndicator = createPersistedState(
  "useShowContextLengthIndicator",
);
let useKeyboardShortcuts2 = createPersistedState("useKeyboardShortcuts");
let useHiddenButtons = createPersistedState("useHiddenButtons");
let conversationStartActions = messageActions
  .filter((messageAction) => CHAT_TOOLBAR_ACTIONS.includes(messageAction.id))
  .concat({
    id: "chat-info",
    label: "About this chat",
    icon: CommentAlertIcon,
    dataElementID: "chat-info-button",
  });
import { createConversationStart } from "./ChatPageParts/ConversationStart.jsx";
let ConversationStart = createConversationStart();
import "./ChatPageParts/DynamicContextResultsExpandButtonView.jsx";
import "./ChatPageParts/ToggleKbButtonView.jsx";
let useCharacterSettings = createPersistedState("useCharacterSettings");
let usePinnedCharacterLayout = createPersistedState("usePinnedCharacterLayout");
let usePinnedCharacterOrder = createPersistedState("usePinnedCharacterOrder");
import "./ChatPageParts/PinnedCharacters.jsx";
import "./ChatPageParts/ModelSettingsDialog.jsx";
import "./ChatPageParts/ResponseStatsDialog.jsx";
import "./ChatPageParts/OutputCustomInstructionsSettingContainerView.jsx";
import "./ChatPageParts/OutputFormatSettings.jsx";
import "./ChatPageParts/OutputLanguageSettings.jsx";
import "./ChatPageParts/OutputToneSettingContainerView.jsx";
import "./ChatPageParts/OutputWritingSettingContainerView.jsx";
import "./ChatPageParts/OutputSettingsDialogView.jsx";
import "./ChatPageParts/ProjectInfo.jsx";
let useKeyboardShortcuts3 = createPersistedState("useKeyboardShortcuts");
let useCustomModels = createPersistedState("useCustomModels");
import "./ChatPageParts/filterAndHighlightResults.jsx";
import "./ChatPageParts/ChatSearch.jsx";
import "./ChatPageParts/BulkChatActions.jsx";
import "./ChatPageParts/ShareArtifact.jsx";
import "./ChatPageParts/SideChat.jsx";
let useFloatingToolbarPosition = createPersistedState(
  "useFloatingToolbarPosition",
);
let useEnableFloatingToolbar = createPersistedState("useEnableFloatingToolbar");
import "./ChatPageParts/SelectionPanel.jsx";
import "./ChatPageParts/EffortView.jsx";
import "./ChatPageParts/ThinkingEffortButton.jsx";
import "./ChatPageParts/DelayEnterView.jsx";
import "./ChatPageParts/VoiceInputButtonView.jsx";
import { useDropzone } from "react-dropzone";
class ChatUploadError extends Error {}
import { createChatUploads } from "./ChatPageParts/ChatUploads.jsx";
const ChatUploads = createChatUploads();
let useModelsSettings = createPersistedState("useModelsSettings");
import "./ChatPageParts/CorsErrorEnableProxyButtonView.jsx";
import "./ChatPageParts/ChatTitleMenuContainerView.jsx";
import "./ChatPageParts/ChatLimitsDialog.jsx";
import "./ChatPageParts/ForceRenderView.jsx";
let useFontSize = createPersistedState("useFontSize");
let useContentWidth2 = createPersistedState("useContentWidth");
let useCustomNumberMessagesToLoad = createPersistedState(
  "useCustomNumberMessagesToLoad",
);
import { createMessageHistory } from "./ChatPageParts/MessageHistory.jsx";
let MessageHistory = createMessageHistory();
let MemoizedMessageHistory = React.memo(MessageHistory);
import ConfettiExplosion from "react-confetti-explosion";
import "./ChatPageParts/ProviderFormField.jsx";
let useProviderSettings = createPersistedState("useProviderSettings");
import "./ChatPageParts/ApiKeyProviders.jsx";
import "./ChatPageParts/FallbackSearchIcon.jsx";
let useKeyboardShortcuts4 = createPersistedState("useKeyboardShortcuts");
let compactMessageActions = messageActions.filter((messageAction) =>
  ["regenerate", "new-chat", "list-more"].includes(messageAction.id),
);
import { createConversationActions } from "./ChatPageParts/ConversationActions.jsx";
let ConversationActions = createConversationActions();
let useShowNextMessageContentTokens = createPersistedState(
  "useShowNextMessageContentTokens",
);
import "./ChatPageParts/ModelSettingsPresetNameInputView.jsx";
let useDismissedNewModelIDs = createPersistedState("useDismissedNewModelIDs");
let useModelPresets = createPersistedState("useModelPresets");
import { createModelPicker } from "./ChatPageParts/ModelPicker.jsx";
let ModelPicker = createModelPicker();
import "./ChatPageParts/PluginPresetMenuItemView.jsx";
import "./ChatPageParts/PluginPresetDialog.jsx";
import "./ChatPageParts/PluginsNavPluginMenuItemView.jsx";
let usePluginPresets = createPersistedState("usePluginPresets");
let useEnabledPluginsMap = createPersistedState("useEnabledPluginsMap");
let useKeyboardShortcuts5 = createPersistedState("useKeyboardShortcuts");
import "./ChatPageParts/EnabledPlugins.jsx";
let usePromptSettings = createPersistedState("usePromptSettings");
import "./ChatPageParts/PromptCombobox.jsx";
let LazyCanvas = dynamic(
  () => import("./Canvas.jsx").then((result) => result.CanvasApi),
  {
    loading: DynamicImportReloadButtonView,
  },
);
let LazyDocumentPreview = dynamic(
  () =>
    import("./DocumentPreview.jsx").then((result) => result.DocumentPreviewApi),
  {
    loading: DynamicImportReloadButtonView,
  },
);
let LazyArtifactsPanel = dynamic(
  () =>
    import("./chat/ArtifactsPanel.jsx").then(
      (result) => result.ArtifactsPanelApi,
    ),
  {
    loading: DynamicImportReloadButtonView,
  },
);
let LazyChatFilesPanel = dynamic(
  () =>
    import("./chat/ChatFilesPanel.jsx").then(
      (result) => result.ChatFilesPanelApi,
    ),
  {
    loading: DynamicImportReloadButtonView,
  },
);
let useDefaultModel = createPersistedState("useDefaultModel");
let useDefaultSystemMessage = createPersistedState("useDefaultSystemMessage");
let useStreaming = createPersistedState("useStreaming");
let useUserProfiles = createPersistedState("useUserProfiles");
let useEnterToSend = createPersistedState("useEnterToSend");
let useSoundMode = createPersistedState("useSoundMode");
let useVoiceAutoSend = createPersistedState("useVoiceAutoSend");
let useDraftContent = createPersistedState("useDraftContent");
let useAutomaticTitle = createPersistedState("useAutomaticTitle");
let useSearchEngine = createPersistedState("useSearchEngine");
let useKeyboardShortcuts6 = createPersistedState("useKeyboardShortcuts");
let useShowPlayButton = createPersistedState("useShowPlayButton");
let useAutoSpeech = createPersistedState("useAutoSpeech");
let useCustomModels2 = createPersistedState("useCustomModels");
let useEnabledPluginsMap2 = createPersistedState("useEnabledPluginsMap");
let useActivatePlugins = createPersistedState("useActivatePlugins");
let useUserPluginSettings = createPersistedState("useUserPluginSettings");
let useFontSize2 = createPersistedState("useFontSize");
let useSyncSettingsEnabledMap = createPersistedState(
  "useSyncSettingsEnabledMap",
);
let useShowEstimatedCost2 = createPersistedState("useShowEstimatedCost");
let usePinArtifacts = createPersistedState("usePinArtifacts");
let usePluginOAuthTokens = createPersistedState("usePluginOAuthTokens");
let useModelsSettings2 = createPersistedState("useModelsSettings");
let useFolderList = createPersistedState("useFolderList");
let useTitleGenerationSettings = createPersistedState(
  "useTitleGenerationSettings",
);
let useSideChatSettings = createPersistedState("useSideChatSettings");
let useContextSummarySettings = createPersistedState(
  "useContextSummarySettings",
);
let useEnhancedRendering = createPersistedState("useEnhancedRendering");
let useFinalizeResponseSettings2 = createPersistedState(
  "useFinalizeResponseSettings",
);
let useThinkingOptions = createPersistedState("useThinkingOptions");
let useEnableBackgroundMode = createPersistedState("useEnableBackgroundMode");
let useEnableKB = createPersistedState("useEnableKB");
let useMemorySettings = createPersistedState("useMemorySettings");
let useContentWidth3 = createPersistedState("useContentWidth");
let useCustomNumberMessagesToLoad2 = createPersistedState(
  "useCustomNumberMessagesToLoad",
);
let useQueueDelaySeconds = createPersistedState("useQueueDelaySeconds");
let useHiddenInputActions = createPersistedState("useHiddenInputActions");
let useOpenEditorClicked = createPersistedState("useOpenEditorClicked");
let useEnableFloatingToolbar2 = createPersistedState(
  "useEnableFloatingToolbar",
);
let useCharacterSettings2 = createPersistedState("useCharacterSettings");
import "./ChatPageParts/ChatComposer.jsx";
import "./ChatPageParts/ChatIDUserDataStoreRefView.jsx";
let useLicenseKey3 = createPersistedState("useLicenseKey");
import "./ChatPageParts/CustomLicenseBuyDialogView.jsx";
import "./ChatPageParts/CustomLicenseReminderDialogView.jsx";
createPersistedState("useLicenseKey");
import { createDataModeSelectionIcon } from "./ChatPageParts/DataModeSelectionIcon.jsx";
let DataModeSelectionIcon = createDataModeSelectionIcon();
import "./ChatPageParts/DataModeSelection.jsx";
let useUserProfiles2 = createPersistedState("useUserProfiles");
import "./ChatPageParts/DecryptKeysDialog.jsx";
import { WorkspaceTabSkeletonView } from "./ChatPageParts/WorkspaceTabSkeletonView.jsx";
let NEXT_PUBLIC_NEWSLETTER_CLOUDFLARE_TURNSTILE_SITE_KEY =
  SharedEnvironment.sharedEnv
    .NEXT_PUBLIC_NEWSLETTER_CLOUDFLARE_TURNSTILE_SITE_KEY;
import "./ChatPageParts/OnVerifyRefreshKeyView.jsx";
import "./ChatPageParts/ExitIntentDialogView.jsx";
import "./ChatPageParts/FeedbackSupportItemView.jsx";
let usePluginsFilled = createPersistedState("usePluginsFilled");
let useUserPluginSettings2 = createPersistedState("useUserPluginSettings");
let useEnabledPluginsMap3 = createPersistedState("useEnabledPluginsMap");
import "./ChatPageParts/InitializeDefaultPlugins.jsx";
let useExampleFilled = createPersistedState("useExampleFilled");
let useFolderList2 = createPersistedState("useFolderList");
import "./ChatPageParts/OnLoadedView.jsx";
let initialSyncProgress = {
  phase: SYNC_PHASE.preparing,
  fraction: null,
  completedChats: 0,
  totalChats: null,
};
let syncPhaseOrder = [
  SYNC_PHASE.preparing,
  SYNC_PHASE.downloading,
  SYNC_PHASE.saving,
  SYNC_PHASE.finishing,
];
let visibleSyncPhases = [
  SYNC_PHASE.preparing,
  SYNC_PHASE.downloading,
  SYNC_PHASE.saving,
];
import "./ChatPageParts/InitialSync.jsx";
import "./ChatPageParts/FirstSyncDialogView.jsx";
import "./ChatPageParts/OauthCallbackDialogView.jsx";
import "./ChatPageParts/ImportAgentsDialog.jsx";
let useFolderList3 = createPersistedState("useFolderList");
let useKeyboardShortcuts7 = createPersistedState("useKeyboardShortcuts");
let useDefaultModel2 = createPersistedState("useDefaultModel");
let useDefaultSystemMessage2 = createPersistedState("useDefaultSystemMessage");
let useStreaming2 = createPersistedState("useStreaming");
let useAutomaticTitle2 = createPersistedState("useAutomaticTitle");
let useSuggestKeywords = createPersistedState("useSuggestKeywords");
let useSearchEngine2 = createPersistedState("useSearchEngine");
let useUserProfiles3 = createPersistedState("useUserProfiles");
let useCustomModels3 = createPersistedState("useCustomModels");
let useHiddenButtons2 = createPersistedState("useHiddenButtons");
let useActionButtonsLabel = createPersistedState("useActionButtonsLabel");
let useCustomSearchEngineID = createPersistedState("useCustomSearchEngineID");
let useCustomSearchAPIKey = createPersistedState("useCustomSearchAPIKey");
let useUserPluginSettings3 = createPersistedState("useUserPluginSettings");
let usePluginPresets2 = createPersistedState("usePluginPresets");
let useCharacterSettings3 = createPersistedState("useCharacterSettings");
let usePromptSettings2 = createPersistedState("usePromptSettings");
let useUserInstalledModelIDs = createPersistedState("useUserInstalledModelIDs");
import "./ChatPageParts/ImportDataDialog.jsx";
let useKeyboardShortcuts8 = createPersistedState("useKeyboardShortcuts");
let useSavedSidebarOpen = createPersistedState("usedSavedSidebarOpen");
let useSavedSidebarWidth = createPersistedState("useSavedSidebarWidth");
import "./ChatPageParts/Navigation.jsx";
import "./ChatPageParts/MacAppDialogView.jsx";
import "./ChatPageParts/ChatFolder.jsx";
import { createSidebarChatItem } from "./ChatPageParts/SidebarChatItem.jsx";
let SidebarChatItem = createSidebarChatItem();
import "./ChatPageParts/SetFolderOpenStateSetFolderListView.jsx";
import "./ChatPageParts/FolderRenderHeaderView.jsx";
let c$ = createPersistedState("useChatUniqeTags");
import "./ChatPageParts/ChatTagsDialogView.jsx";
let useUserProfiles4 = createPersistedState("useUserProfiles");
import "./ChatPageParts/UserProfileImageView.jsx";
import "./ChatPageParts/DataCustomHandlePositionView.jsx";
let useDismissedUpgradeOfferPromotionIDs = createPersistedState(
  "useDismissedUpgradeOfferPromotionIDs",
);
import "./ChatPageParts/UpgradeOfferBadgeView.jsx";
let useSentFirstMessage = createPersistedState("useSentFirstMessage");
let useDismissedOnboarding = createPersistedState("useDismissedOnboarding");
import "./ChatPageParts/OnboardingChecklist.jsx";
import "./ChatPageParts/ApiKeysUnlockButtonView.jsx";
import "./ChatPageParts/handleEnabled.jsx";
import "./ChatPageParts/IconIconPositionView.jsx";
let useChatUniqeTags = createPersistedState("useChatUniqeTags");
import "./ChatPageParts/ChatFilterSort.jsx";
import "./ChatPageParts/FolderDeleteDialogView.jsx";
import "./ChatPageParts/FolderSelectDialogView.jsx";
let useLastRemindedUnsyncedChats = createPersistedState(
  "useLastRemindedUnsyncedChats",
);
import "./ChatPageParts/RemindUnsyncedChatsReviewButtonView.jsx";
let useFolderList4 = createPersistedState("useFolderList");
let useSidebarColorHue = createPersistedState("useSidebarColorHue");
let useDeletedFolderIDs = createPersistedState("useDeletedFolderIDs");
let useCompactSidebarLine = createPersistedState("useCompactSidebarLine");
let useSelectedChatSortOption = createPersistedState(
  "useSelectedChatSortOption",
);
let useFolderCategoryExpanded = createPersistedState(
  "useFolderCategoryExpanded",
);
let useSavedFolderOpenState = createPersistedState("useSavedFolderOpenState");
import { createChatSidebar } from "./ChatPageParts/ChatSidebar.jsx";
let ChatSidebar = createChatSidebar();
import "./ChatPageParts/FirstSyncScreenView.jsx";
import "./ChatPageParts/AdminSessionExpiredDialogView.jsx";
import "./ChatPageParts/AdminAuthDialog.jsx";
let useEnabledPluginsMap4 = createPersistedState("useEnabledPluginsMap");
import "./ChatPageParts/PluginsDialogView.jsx";
import "./ChatPageParts/AgentSelector.jsx";
let useSyncSettingsEnabledMap2 = createPersistedState(
  "useSyncSettingsEnabledMap",
);
let useMemorySettings2 = createPersistedState("useMemorySettings");
import "./ChatPageParts/ProjectSettings.jsx";
let useFolderList5 = createPersistedState("useFolderList");
import "./ChatPageParts/ProjectSettingsDialogView.jsx";
let useReferralModalState = createPersistedState("useReferralModalState");
import "./ChatPageParts/ReferralDialog.jsx";
import "./ChatPageParts/CloudUserIDHasSentFirstMessageView.jsx";
let useRemindBackupDone = createPersistedState("useRemindBackupDone");
let useLastReminded = createPersistedState("useLastReminded");
import "./ChatPageParts/BackupReminder.jsx";
import "./ChatPageParts/LicenseReminderDialogView.jsx";
createPersistedState("useLicenseKey");
import "./ChatPageParts/ShareAgent.jsx";
import "./ChatPageParts/PageMetadata.jsx";
let useSidebarColorHue2 = createPersistedState("useSidebarColorHue");
import "./ChatPageParts/SidebarColorDialogView.jsx";
let useLastDismissedSyncErrorAt = createPersistedState(
  "useLastDismissedSyncErrorAt",
);
import "./ChatPageParts/SyncErrorDialogView.jsx";
let useInstallMobileTipDismissed = createPersistedState(
  "useInstallMobileTipDismissed",
);
import "./ChatPageParts/MobileAppTipDismissButtonView.jsx";
let useUserProfiles5 = createPersistedState("useUserProfiles");
import "./ChatPageParts/ProfileSettings.jsx";
import "./ChatPageParts/WorkspaceChangelogUpdateLinkView.jsx";
import "./ChatPageParts/VisibleView.jsx";
import "./ChatPageParts/WorkspaceUpdates.jsx";
let CHANGELOG_FEED_URL = `${CHANGELOG_URL}feed.json`;
let pendingFeeds = new Map();
import "./ChatPageParts/ChangelogButton.jsx";
import "./ChatPageParts/LicenseUserUpgradeButtonView.jsx";
import "./ChatPageParts/SystemThemeIcon.jsx";
import { createLocaleFlags } from "./ChatPageParts/localeFlags.jsx";
let localeFlags = createLocaleFlags();
function getLocaleFlag(value) {
  return localeFlags[value] || null;
}
import "./ChatPageParts/LanguageOptionView.jsx";
let localeNativeNames = Object.fromEntries(
  SupportedLocaleCatalog.map(({ locale, nativeName }) => [locale, nativeName]),
);
import "./ChatPageParts/LanguageButtonView.jsx";
import "./ChatPageParts/UserPanel.jsx";
import "./ChatPageParts/WorkspaceProfileButtonView.jsx";
import "./ChatPageParts/WorkspaceBar.jsx";
import { createChatController } from "./ChatPageParts/ChatController.jsx";
const ChatController = createChatController();
map = new Map();
promise = Promise.resolve();
let chatControllers = {
  has: (value) => map.has(value),
  addChats: async (items) => {
    for (let item of items)
      map.set(item.id, {
        ...item,
        chatID: item.id,
      });
  },
  getChatData: async (value) => map.get(value),
  getChatDataWithLock: (value, callback2) => {
    let list = promise.then(() => callback2(map.get(value)));
    promise = list.catch(() => {});
    return list;
  },
  bulkUpdateChatFields: (record) => {
    let list = promise.then(async () => {
      let result = {};
      for (let [value, callback2] of Object.entries(record)) {
        let value2 = map.get(value);
        if (!value2) continue;
        let callback2Result =
            typeof callback2 == "function"
              ? await callback2(value2)
              : callback2,
          options2 = {
            ...value2,
            ...callback2Result,
          };
        map.set(value, options2);
        result[value] = options2;
      }
      return result;
    });
    promise = list.catch(() => {});
    return list;
  },
  deleteChatsByIDs: async (items) => {
    for (let item of items) map.delete(item);
  },
};
let useLastRemindedUnsyncedChats2 = createPersistedState(
  "useLastRemindedUnsyncedChats",
);
import "./ChatPageParts/UnsyncedChatsDialog.jsx";
import "./ChatPageParts/ModelComparisonDemo.jsx";
import "./ChatPageParts/MarketingLanguageSwitcherView.jsx";
import { createTeamExamples } from "./ChatPageParts/teamExamples.jsx";
let teamExamples = createTeamExamples();
import { createIndustryExamples } from "./ChatPageParts/industryExamples.jsx";
let industryExamples = createIndustryExamples();
import { createGuideLinks } from "./ChatPageParts/guideLinks.jsx";
let guideLinks = createGuideLinks();
let currentYear = new Date().getFullYear();
import "./ChatPageParts/PageFooterLinkView.jsx";
import "./ChatPageParts/MarketingFooter.jsx";
import "./ChatPageParts/LandingStatusIcon.jsx";
import "./ChatPageParts/ReversePauseOnHoverView.jsx";
import "./ChatPageParts/IncludeDarkModeView.jsx";
import { createTestimonials } from "./ChatPageParts/testimonials.jsx";
let testimonials = createTestimonials();
import "./ChatPageParts/TestimonialsCarousel.jsx";
import "./ChatPageParts/DeepResearchDemo.jsx";
import "./ChatPageParts/AlternatingArrows.jsx";
import "./ChatPageParts/ConnectorSetupDemo.jsx";
import { createFeatureGroups } from "./ChatPageParts/featureGroups.jsx";
let featureGroups = createFeatureGroups();
import "./ChatPageParts/LandingSaleBannerButtonView.jsx";
import "./ChatPageParts/LandingPage.jsx";
import "./ChatPageParts/ReverseDurationView.jsx";
import "./ChatPageParts/WebSearchDemo.jsx";
import "./ChatPageParts/TextColorsView.jsx";
import "./ChatPageParts/InitialContextErrorDialogView.jsx";
import { createSharedLinkSortIcon } from "./ChatPageParts/SharedLinkSortIcon.jsx";
let SharedLinkSortIcon = createSharedLinkSortIcon();
import "./ChatPageParts/ManageSharedLinks.jsx";
import "./ChatPageParts/LoginPageBgView.jsx";
import "./ChatPageParts/MfaRequired.jsx";
import "./ChatPageParts/AccountDialogView.jsx";
import "./ChatPageParts/MfaRequiredBannerView.jsx";
let useReviewMetrics = createPersistedState("useReviewMetrics");
import "./ChatPageParts/ReviewWidget.jsx";
import "./ChatPageParts/ShareFineTuneCopyButtonView.jsx";
import "./ChatPageParts/TextShareCopyButtonView.jsx";
import "./ChatPageParts/handleMessagesIsHiddenToolCall.jsx";
import "./ChatPageParts/CloudShare.jsx";
let useUserProfiles6 = createPersistedState("useUserProfiles");
let LazyShareChatHtml = dynamic(
  () =>
    import("./chat/ShareChatHtml.jsx").then(
      (result) => result.ShareChatHtmlApi,
    ),
  {
    loading: DynamicImportReloadButtonView,
  },
);
import "./ChatPageParts/ShareChatLink.jsx";
import "./ChatPageParts/LandingHero.jsx";
import "./ChatPageParts/UnsupportedBrowserDialogView.jsx";
import "./ChatPageParts/PurchaseConfirmation.jsx";
let LazyAgents = dynamic(
  () => import("./Agents.jsx").then((result) => result.AgentsApi),
  {
    loading: (value) => <WorkspaceTabSkeletonView {...value} tab="agents" />,
  },
);
let LazyModels = dynamic(
  () => import("./Models.jsx").then((result) => result.ModelsApi),
  {
    loading: (value) => <WorkspaceTabSkeletonView {...value} tab="models" />,
  },
);
let LazyPlugins = dynamic(
  () => import("./Plugins.jsx").then((result) => result.PluginsApi),
  {
    loading: (value) => <WorkspaceTabSkeletonView {...value} tab="plugins" />,
  },
);
let LazyFiles = dynamic(
  () => import("./Files.jsx").then((result) => result.FilesApi),
  {
    loading: (value) => <WorkspaceTabSkeletonView {...value} tab="files" />,
  },
);
let LazyMemories = dynamic(
  () => import("./Memories.jsx").then((result) => result.MemoriesApi),
  {
    loading: (value) => <WorkspaceTabSkeletonView {...value} tab="memories" />,
  },
);
let LazyTeams = dynamic(
  () => import("./Teams.jsx").then((result) => result.TeamsApi),
  {
    loading: (value) => <WorkspaceTabSkeletonView {...value} tab="teams" />,
  },
);
let LazyTestPanel = dynamic(
  () => import("./TestPanel.jsx").then((result) => result.TestPanelApi),
  {
    loading: (value) => <WorkspaceTabSkeletonView {...value} tab="test" />,
  },
);
let LazySettingsPanel = dynamic(
  () => import("./SettingsPanel.jsx").then((result) => result.SettingsPanelApi),
  {
    loading: (value) => <WorkspaceTabSkeletonView {...value} tab="settings" />,
  },
);
let LazySettings = dynamic(
  () => import("./Settings.jsx").then((result) => result.SettingsApi),
  {
    loading: (value) => <WorkspaceTabSkeletonView {...value} tab="prompts" />,
  },
);
let useLicenseKey4 = createPersistedState("useLicenseKey");
let useDeletedChatIDs = createPersistedState("useDeletedChatIDs");
let useDeletedMemoryIDs = createPersistedState("useDeletedMemoryIDs");
let useLastVerifiedToken = createPersistedState("useLastVerifiedToken");
let useEnabledPluginsMap5 = createPersistedState("useEnabledPluginsMap");
let useActivatePlugins2 = createPersistedState("useActivatePlugins");
let useChatUniqeTags2 = createPersistedState("useChatUniqeTags");
let useLastOpenedChatID = createPersistedState("useLastOpenedChatID");
let useReopenPreviousChat = createPersistedState("useReopenPreviousChat");
let useExtensionURLs = createPersistedState("useExtensionURLs");
let useAutoArchiveOldChats = createPersistedState("useAutoArchiveOldChats");
let useAutoDeleteArchivedChats = createPersistedState(
  "useAutoDeleteArchivedChats",
);
let useRemindBackupDone2 = createPersistedState("useRemindBackupDone");
let useSyncInitiatedOnDevice = createPersistedState("useSyncInitiatedOnDevice");
let useSentFirstMessage2 = createPersistedState("useSentFirstMessage");
let p$ = createPersistedState("useSidebarColorHue");
let useResetOpenAIProxyAt = createPersistedState("useResetOpenAIProxyAt");
let useCurrentCompletionEndpoint = createPersistedState(
  "useCurrentCompletionEndpoint",
);
import { ChatWorkspace } from "./ChatPageParts/ChatWorkspace.jsx";
import { PublicChatGate } from "./ChatPageParts/PublicChatGate.jsx";
import "./components/ui/Stack.jsx";
import "./components/ui/Text.jsx";
import "./components/ui/Button.jsx";
import "./components/common/SpacedRule.jsx";
import "./components/common/CapitalizedText.jsx";
import "./components/ui/TextLink.jsx";
import "./components/common/SkeletonBar.jsx";
import "./components/common/SkeletonBarFaint.jsx";
import "./components/common/SkeletonBarHalf.jsx";
import "./components/ui/ContainerBox.jsx";
import "./components/ui/StrokePath.jsx";
import "./components/ui/SvgIcon.jsx";
import { CHAT_TOOLBAR_ACTIONS } from "./ChatPageParts/data/items2.jsx";
import { CommentAlertIcon } from "./ChatPageParts/views/CommentAlertIcon.jsx";
import { DynamicImportReloadButtonView } from "./ChatPageParts/views/DynamicImportReloadButtonView.jsx";
import "./ChatPageParts/helpers/sortChatsBySelectedOption.jsx";
import { CHANGELOG_URL } from "./ChatPageParts/helpers/helper.jsx";
import "./ChatPageParts/data/options3.jsx";
import "./ChatPageParts/data/options4.jsx";
import "./ChatPageParts/views/NewspaperIcon.jsx";
import { COOKIE_SAMESITE_MIGRATED_KEY } from "./ChatPageParts/data/text8.jsx";
import { AUTH_COOKIES } from "./ChatPageParts/data/items5.jsx";
import { HandleAltView } from "./ChatPageParts/views/HandleAltView.jsx";
import { useShortcutRenderer } from "./ChatPageParts/hooks/useShortcutRenderer.jsx";
import "./ChatPageParts/data/items3.jsx";
import { LayoutSwitcherOptionButtonView } from "./ChatPageParts/views/LayoutSwitcherOptionButtonView.jsx";
import { SearchShortcutButtonView } from "./ChatPageParts/views/SearchShortcutButtonView.jsx";
import { ContentModelView } from "./ChatPageParts/views/ContentModelView.jsx";
import { chatSortOptions } from "./ChatPageParts/data/chatSortOptions.jsx";
import "./ChatPageParts/helpers/callback7.jsx";
import "./ChatPageParts/helpers/callback8.jsx";
import { fetchChangelogFeed } from "./ChatPageParts/helpers/fetchChangelogFeed.jsx";
import { LocaleView } from "./ChatPageParts/views/LocaleView.jsx";
import { iconEntries } from "./ChatPageParts/data/iconEntries.jsx";
import { footerBlogLinks } from "./ChatPageParts/data/footerBlogLinks.jsx";
import { socialLinks } from "./ChatPageParts/data/socialLinks.jsx";
export * from "./ChatPageParts/ChatPageReExports.jsx";
if (typeof window !== "undefined") {
  (() => {
    try {
      if (!window.location.href.includes("debug=true")) return;
      window._orginalConsoleDebug ||
        (window._orginalConsoleDebug = window.console.debug);
      window.__DEBUG_LOGS = [];
      window.__DEBUG_WARN_SHOWN = false;
      window.console.debug = (...args) => {
        window.__DEBUG_LOGS.push(args);
        window.__DEBUG_LOGS = window.__DEBUG_LOGS.slice(-1e3);
      };
    } catch (error) {
      console.error("error setting up debug logger", error);
    }
  })();
  migrateDefaultModel();
  migrateUserCharacters();
  migrateUserPromptsToIndexedDB();
  migrateUserCharactersToIndexedDB();
  migrateInstalledPluginsToIndexedDB();
  migrateChatList();
  migrateFolderList();
  migrateAnthropicEndpoint();
  normalizeUserProfiles();
  migrateUserProfileHistory();
  migrateDarkThemeToThemeMode();
  migrateSearchKeyToPlugin();
  removeLegacyTokenUsage();
  migrateFolderChatIds();
  restoreBuiltInAgentTypes();
  migrateCustomModels();
  migrateBlobStorage();
  migrateChatAgentReferences();
  migrateDefaultModelParameters();
  migrateProviderSettings();
  migrateInstalledModelIds();
  migrateMessageAnnotations();
  (function () {
    try {
      if (localStorage.getItem(COOKIE_SAMESITE_MIGRATED_KEY)) return;
      for (let { name, expires } of AUTH_COOKIES) {
        let value = JsCookieJsCookie.get(name);
        value &&
          JsCookieJsCookie.set(name, value, {
            expires,
            sameSite: "lax",
            secure: true,
          });
      }
      localStorage.setItem(COOKIE_SAMESITE_MIGRATED_KEY, "1");
    } catch {}
  })();
  removeUnusedOpenRouterImages();
}
export { ChatWorkspace, PublicChatGate };
export {
  useDontShowStorageLimitPopup,
  frequentlyAskedQuestions,
  useLicenseKey,
  initializePaddle,
  HandleAltView,
  useLicenseKey2,
  licensePlans,
  LocalizedLink,
  customerReviews,
  pricingSections,
  planFeatures,
  useNewBackgroundBadgeClosed,
  useChatRightPanelWidth,
  useFinalizeResponseSettings,
  useWidenMultiResponse,
  useContentWidth,
  requestLoginOptions,
  useKeyboardShortcuts2,
  useHiddenButtons,
  useShowEstimatedCost,
  useShowContextLengthIndicator,
  useShortcutRenderer,
  conversationStartActions,
  useCharacterSettings,
  usePinnedCharacterLayout,
  usePinnedCharacterOrder,
  LayoutSwitcherOptionButtonView,
  useCustomModels,
  useFloatingToolbarPosition,
  useEnableFloatingToolbar,
  ChatUploadError,
  useModelsSettings,
  useFontSize,
  useContentWidth2,
  useCustomNumberMessagesToLoad,
  useProviderSettings,
  ConfettiExplosion,
  useKeyboardShortcuts4,
  compactMessageActions,
  useDismissedNewModelIDs,
  useModelPresets,
  useKeyboardShortcuts5,
  usePluginPresets,
  useEnabledPluginsMap,
  usePromptSettings,
  useDraftContent,
  useFolderList,
  useDefaultModel,
  useDefaultSystemMessage,
  useCustomModels2,
  useCharacterSettings2,
  useStreaming,
  useModelsSettings2,
  useThinkingOptions,
  useUserProfiles,
  useEnterToSend,
  useSoundMode,
  useVoiceAutoSend,
  useAutomaticTitle,
  useContextSummarySettings,
  useEnhancedRendering,
  useFinalizeResponseSettings2,
  useSearchEngine,
  useKeyboardShortcuts6,
  useShowPlayButton,
  useAutoSpeech,
  useEnabledPluginsMap2,
  useActivatePlugins,
  useUserPluginSettings,
  useFontSize2,
  useOpenEditorClicked,
  useSyncSettingsEnabledMap,
  useShowEstimatedCost2,
  usePinArtifacts,
  ChatUploads,
  usePluginOAuthTokens,
  useTitleGenerationSettings,
  useSideChatSettings,
  useEnableBackgroundMode,
  useEnableKB,
  useMemorySettings,
  useContentWidth3,
  useCustomNumberMessagesToLoad2,
  useQueueDelaySeconds,
  useHiddenInputActions,
  useEnableFloatingToolbar2,
  useDropzone,
  ConversationStart,
  MemoizedMessageHistory,
  ModelPicker,
  ConversationActions,
  SearchShortcutButtonView,
  ContentModelView,
  LazyCanvas,
  LazyDocumentPreview,
  LazyArtifactsPanel,
  LazyChatFilesPanel,
  useLicenseKey3,
  DataModeSelectionIcon,
  useUserProfiles2,
  NEXT_PUBLIC_NEWSLETTER_CLOUDFLARE_TURNSTILE_SITE_KEY,
  useEnabledPluginsMap3,
  usePluginsFilled,
  useUserPluginSettings2,
  useExampleFilled,
  useFolderList2,
  initialSyncProgress,
  syncPhaseOrder,
  visibleSyncPhases,
  useFolderList3,
  useKeyboardShortcuts7,
  useDefaultModel2,
  useDefaultSystemMessage2,
  useStreaming2,
  useAutomaticTitle2,
  useSuggestKeywords,
  useSearchEngine2,
  useUserProfiles3,
  useCustomModels3,
  useHiddenButtons2,
  useActionButtonsLabel,
  useCustomSearchEngineID,
  useCustomSearchAPIKey,
  useUserPluginSettings3,
  usePluginPresets2,
  useCharacterSettings3,
  usePromptSettings2,
  useUserInstalledModelIDs,
  useSavedSidebarOpen,
  useSavedSidebarWidth,
  useKeyboardShortcuts8,
  SidebarChatItem,
  c$,
  useUserProfiles4,
  useDismissedUpgradeOfferPromotionIDs,
  useSentFirstMessage,
  useDismissedOnboarding,
  useChatUniqeTags,
  chatSortOptions,
  useLastRemindedUnsyncedChats,
  useFolderCategoryExpanded,
  useFolderList4,
  useDeletedFolderIDs,
  useCompactSidebarLine,
  useSavedFolderOpenState,
  useSelectedChatSortOption,
  useSidebarColorHue,
  useEnabledPluginsMap4,
  useSyncSettingsEnabledMap2,
  useMemorySettings2,
  useFolderList5,
  useReferralModalState,
  useRemindBackupDone,
  useLastReminded,
  useSidebarColorHue2,
  useLastDismissedSyncErrorAt,
  useInstallMobileTipDismissed,
  useUserProfiles5,
  fetchChangelogFeed,
  LocaleView,
  localeNativeNames,
  getLocaleFlag,
  useLastRemindedUnsyncedChats2,
  socialLinks,
  iconEntries,
  footerBlogLinks,
  teamExamples,
  industryExamples,
  guideLinks,
  currentYear,
  testimonials,
  featureGroups,
  SharedLinkSortIcon,
  useReviewMetrics,
  useUserProfiles6,
  LazyShareChatHtml,
  chatControllers,
  useLastOpenedChatID,
  useReopenPreviousChat,
  useLicenseKey4,
  useDeletedChatIDs,
  useLastVerifiedToken,
  useDeletedMemoryIDs,
  useEnabledPluginsMap5,
  useActivatePlugins2,
  useChatUniqeTags2,
  useExtensionURLs,
  useAutoArchiveOldChats,
  useAutoDeleteArchivedChats,
  useRemindBackupDone2,
  useSyncInitiatedOnDevice,
  useSentFirstMessage2,
  p$,
  useResetOpenAIProxyAt,
  useCurrentCompletionEndpoint,
  ChatSidebar,
  ChatController,
  LazyAgents,
  LazyModels,
  LazyPlugins,
  LazyFiles,
  LazyMemories,
  LazyTeams,
  LazyTestPanel,
  LazySettingsPanel,
  LazySettings,
};
export {
  pendingFeeds,
  reviewAvatarPositions,
  CHANGELOG_FEED_URL,
  useKeyboardShortcuts,
  useKeyboardShortcuts3,
  useShowNextMessageContentTokens,
};
