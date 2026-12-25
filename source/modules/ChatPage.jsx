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
import "./LocaleCookie.jsx";
import "./Localization.jsx";
import "@lingui/core";
import "@lingui/react";
import * as PaddlePaddleJsImport from "@paddle/paddle-js";
import "@sentry/browser";
import { memo } from "react";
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
import Cookies from "js-cookie";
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
import "./CodeBlock.jsx";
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
const initializePaddle = PaddlePaddleJsImport.initializePaddle;
const useDontShowStorageLimitPopup = createPersistedState(
  "useDontShowStorageLimitPopup",
);
import "./ChatPageParts/CloudStorageLimitDialog.jsx";
import { createLocalizedLink } from "./ChatPageParts/LocalizedLink.jsx";
const LocalizedLink = createLocalizedLink();
import "./ChatPageParts/ReviewRatings.jsx";
import "./ChatPageParts/PromotionCountdown.jsx";
import "./ChatPageParts/PricingSaleHeadlinePanel.jsx";
import { createFrequentlyAskedQuestions } from "./ChatPageParts/frequentlyAskedQuestions.jsx";
const frequentlyAskedQuestions = createFrequentlyAskedQuestions();
import "./ChatPageParts/ShowTitleView.jsx";
const useLicenseKey = createPersistedState("useLicenseKey");
import "./ChatPageParts/UpgradeLicenseButton.jsx";
import { createReviewAvatarPositions } from "./ChatPageParts/reviewAvatarPositions.jsx";
const reviewAvatarPositions = createReviewAvatarPositions();
import "./ChatPageParts/TestimonialCard.jsx";
import { createCustomerReviews } from "./ChatPageParts/customerReviews.jsx";
const customerReviews = createCustomerReviews();
import "./ChatPageParts/CoinsIcon.jsx";
import "./ChatPageParts/ApiKeyIcon.jsx";
import "./ChatPageParts/ChatBubbleIcon.jsx";
const useLicenseKey2 = createPersistedState("useLicenseKey");
import { createLicensePlans } from "./ChatPageParts/licensePlans.jsx";
const licensePlans = createLicensePlans();
import { createPlanFeatures } from "./ChatPageParts/planFeatures.jsx";
const planFeatures = createPlanFeatures();
import { createPricingSections } from "./ChatPageParts/pricingSections.jsx";
const pricingSections = createPricingSections();
import "./ChatPageParts/LicensePricing.jsx";
import "./ChatPageParts/LicenseCostComparison.jsx";
import "./ChatPageParts/PlansRenderBuyButton.jsx";
const useNewBackgroundBadgeClosed = createPersistedState(
  "useNewBackgroundBadgeClosed",
);
import "./ChatPageParts/BackgroundModeButton.jsx";
import "./ChatPageParts/BingSearchIcon.jsx";
import "./ChatPageParts/AgentCombobox.jsx";
import "./ChatPageParts/AgentMemoriesPopover.jsx";
import "./ChatPageParts/CurrentCharacter.jsx";
const useChatRightPanelWidth = createPersistedState("useChatRightPanelWidth");
import "./ChatPageParts/ChatRightPanel.jsx";
import "./ChatPageParts/ToolboxCodeInput.jsx";
import "./ChatPageParts/ToolCallDetails.jsx";
import "./ChatPageParts/MessageUserAvatarButton.jsx";
import "./ChatPageParts/ActivityGroup.jsx";
import "./ChatPageParts/ChatAvatarContainer.jsx";
import "./ChatPageParts/ModelSearchInput.jsx";
const useFinalizeResponseSettings = createPersistedState(
  "useFinalizeResponseSettings",
);
import "./ChatPageParts/FinalizeResponseResetPromptButton.jsx";
import "./ChatPageParts/AssistantTypingIndicator.jsx";
import "./ChatPageParts/ResponseDeltaMessageView.jsx";
import "./ChatPageParts/ResponseItem.jsx";
const useContentWidth = createPersistedState("useContentWidth");
const useWidenMultiResponse = createPersistedState("useWidenMultiResponse");
import "./ChatPageParts/MultiResponseGroup.jsx";
import "./ChatPageParts/CharacterSummary.jsx";
import "./ChatPageParts/ChatSnapshotViewerDialog.jsx";
import "./ChatPageParts/ContextLengthLimitButton.jsx";
import "./ChatPageParts/TrustConnection.jsx";
import "./ChatPageParts/MfaLogin.jsx";
import "./ChatPageParts/OrgLoginGoogleButton.jsx";
import "./ChatPageParts/OrgLoginSsoConnectionButton.jsx";
import { postPasskeyLogin } from "./ChatPageParts/postPasskeyLogin.jsx";
let promise2 = Promise.resolve();
function requestLoginOptions() {
  const list = promise2.then(() =>
    postPasskeyLogin({
      path: "/options",
      body: {},
    }),
  );
  promise2 = list.catch(() => null);
  return list;
}
import "./ChatPageParts/OrganizationLogin.jsx";
import "./ChatPageParts/LoginButton.jsx";
import "./ChatPageParts/AdminAccountMenuButton.jsx";
import "./ChatPageParts/HostedUserMenu.jsx";
import "./ChatPageParts/useKeyboardShortcut.jsx";
const useKeyboardShortcuts = createPersistedState("useKeyboardShortcuts");
import "./ChatPageParts/ChatMinimap.jsx";
const useShowEstimatedCost = createPersistedState("useShowEstimatedCost");
const useShowContextLengthIndicator = createPersistedState(
  "useShowContextLengthIndicator",
);
const useKeyboardShortcuts2 = createPersistedState("useKeyboardShortcuts");
const useHiddenButtons = createPersistedState("useHiddenButtons");
const conversationStartActions = messageActions
  .filter((messageAction) => CHAT_TOOLBAR_ACTIONS.includes(messageAction.id))
  .concat({
    id: "chat-info",
    label: "About this chat",
    icon: CommentAlertIcon,
    dataElementID: "chat-info-button",
  });
import { createConversationStart } from "./ChatPageParts/ConversationStart.jsx";
const ConversationStart = createConversationStart();
import "./ChatPageParts/DynamicContextResultsExpandButton.jsx";
import "./ChatPageParts/ToggleKbButton.jsx";
const useCharacterSettings = createPersistedState("useCharacterSettings");
const usePinnedCharacterLayout = createPersistedState(
  "usePinnedCharacterLayout",
);
const usePinnedCharacterOrder = createPersistedState("usePinnedCharacterOrder");
import "./ChatPageParts/PinnedCharacters.jsx";
import "./ChatPageParts/ModelSettingsDialog.jsx";
import "./ChatPageParts/ResponseStatsDialog.jsx";
import "./ChatPageParts/OutputCustomInstructionsSettingContainer.jsx";
import "./ChatPageParts/OutputFormatSettings.jsx";
import "./ChatPageParts/OutputLanguageSettings.jsx";
import "./ChatPageParts/OutputToneSettingContainer.jsx";
import "./ChatPageParts/OutputWritingSettingContainer.jsx";
import "./ChatPageParts/OutputSettingsDialog.jsx";
import "./ChatPageParts/ProjectInfo.jsx";
const useKeyboardShortcuts3 = createPersistedState("useKeyboardShortcuts");
const useCustomModels = createPersistedState("useCustomModels");
import "./ChatPageParts/filterAndHighlightResults.jsx";
import "./ChatPageParts/ChatSearch.jsx";
import "./ChatPageParts/BulkChatActions.jsx";
import "./ChatPageParts/ShareArtifact.jsx";
import "./ChatPageParts/SideChat.jsx";
const useFloatingToolbarPosition = createPersistedState(
  "useFloatingToolbarPosition",
);
const useEnableFloatingToolbar = createPersistedState(
  "useEnableFloatingToolbar",
);
import "./ChatPageParts/SelectionPanel.jsx";
import "./ChatPageParts/ReasoningEffortBadge.jsx";
import "./ChatPageParts/ThinkingEffortButton.jsx";
import "./ChatPageParts/DelayedTransition.jsx";
import "./ChatPageParts/VoiceInputButton.jsx";
import { useDropzone } from "react-dropzone";
class ChatUploadError extends Error {}
import { createChatUploads } from "./ChatPageParts/ChatUploads.jsx";
const ChatUploads = createChatUploads();
const useModelsSettings = createPersistedState("useModelsSettings");
import "./ChatPageParts/CorsErrorEnableProxyButton.jsx";
import "./ChatPageParts/ChatTitleMenuContainer.jsx";
import "./ChatPageParts/ChatLimitsDialog.jsx";
import "./ChatPageParts/LazyRenderInView.jsx";
const useFontSize = createPersistedState("useFontSize");
const useContentWidth2 = createPersistedState("useContentWidth");
const useCustomNumberMessagesToLoad = createPersistedState(
  "useCustomNumberMessagesToLoad",
);
import { createMessageHistory } from "./ChatPageParts/MessageHistory.jsx";
const MessageHistory = createMessageHistory();
const MemoizedMessageHistory = memo(MessageHistory);
import ConfettiExplosion from "react-confetti-explosion";
import "./ChatPageParts/ProviderFormField.jsx";
const useProviderSettings = createPersistedState("useProviderSettings");
import "./ChatPageParts/ApiKeyProviders.jsx";
import "./ChatPageParts/FallbackSearchIcon.jsx";
const useKeyboardShortcuts4 = createPersistedState("useKeyboardShortcuts");
const compactMessageActions = messageActions.filter((messageAction) =>
  ["regenerate", "new-chat", "list-more"].includes(messageAction.id),
);
import { createConversationActions } from "./ChatPageParts/ConversationActions.jsx";
const ConversationActions = createConversationActions();
const useShowNextMessageContentTokens = createPersistedState(
  "useShowNextMessageContentTokens",
);
import "./ChatPageParts/ModelSettingsPresetNameInput.jsx";
const useDismissedNewModelIDs = createPersistedState("useDismissedNewModelIDs");
const useModelPresets = createPersistedState("useModelPresets");
import { createModelPicker } from "./ChatPageParts/ModelPicker.jsx";
const ModelPicker = createModelPicker();
import "./ChatPageParts/PluginPresetMenuItem.jsx";
import "./ChatPageParts/PluginPresetDialog.jsx";
import "./ChatPageParts/PluginsNavPluginMenuItem.jsx";
const usePluginPresets = createPersistedState("usePluginPresets");
const useEnabledPluginsMap = createPersistedState("useEnabledPluginsMap");
const useKeyboardShortcuts5 = createPersistedState("useKeyboardShortcuts");
import "./ChatPageParts/EnabledPlugins.jsx";
const usePromptSettings = createPersistedState("usePromptSettings");
import "./ChatPageParts/PromptCombobox.jsx";
const LazyCanvas = dynamic(
  () => import("./Canvas.jsx").then((result) => result.CanvasApi),
  {
    loading: DynamicImportReloadButton,
  },
);
const LazyDocumentPreview = dynamic(
  () =>
    import("./DocumentPreview.jsx").then((result) => result.DocumentPreviewApi),
  {
    loading: DynamicImportReloadButton,
  },
);
const LazyArtifactsPanel = dynamic(
  () =>
    import("./chat/ArtifactsPanel.jsx").then(
      (result) => result.ArtifactsPanelApi,
    ),
  {
    loading: DynamicImportReloadButton,
  },
);
const LazyChatFilesPanel = dynamic(
  () =>
    import("./chat/ChatFilesPanel.jsx").then(
      (result) => result.ChatFilesPanelApi,
    ),
  {
    loading: DynamicImportReloadButton,
  },
);
const useDefaultModel = createPersistedState("useDefaultModel");
const useDefaultSystemMessage = createPersistedState("useDefaultSystemMessage");
const useStreaming = createPersistedState("useStreaming");
const useUserProfiles = createPersistedState("useUserProfiles");
const useEnterToSend = createPersistedState("useEnterToSend");
const useSoundMode = createPersistedState("useSoundMode");
const useVoiceAutoSend = createPersistedState("useVoiceAutoSend");
const useDraftContent = createPersistedState("useDraftContent");
const useAutomaticTitle = createPersistedState("useAutomaticTitle");
const useSearchEngine = createPersistedState("useSearchEngine");
const useKeyboardShortcuts6 = createPersistedState("useKeyboardShortcuts");
const useShowPlayButton = createPersistedState("useShowPlayButton");
const useAutoSpeech = createPersistedState("useAutoSpeech");
const useCustomModels2 = createPersistedState("useCustomModels");
const useEnabledPluginsMap2 = createPersistedState("useEnabledPluginsMap");
const useActivatePlugins = createPersistedState("useActivatePlugins");
const useUserPluginSettings = createPersistedState("useUserPluginSettings");
const useFontSize2 = createPersistedState("useFontSize");
const useSyncSettingsEnabledMap = createPersistedState(
  "useSyncSettingsEnabledMap",
);
const useShowEstimatedCost2 = createPersistedState("useShowEstimatedCost");
const usePinArtifacts = createPersistedState("usePinArtifacts");
const usePluginOAuthTokens = createPersistedState("usePluginOAuthTokens");
const useModelsSettings2 = createPersistedState("useModelsSettings");
const useFolderList = createPersistedState("useFolderList");
const useTitleGenerationSettings = createPersistedState(
  "useTitleGenerationSettings",
);
const useSideChatSettings = createPersistedState("useSideChatSettings");
const useContextSummarySettings = createPersistedState(
  "useContextSummarySettings",
);
const useEnhancedRendering = createPersistedState("useEnhancedRendering");
const useFinalizeResponseSettings2 = createPersistedState(
  "useFinalizeResponseSettings",
);
const useThinkingOptions = createPersistedState("useThinkingOptions");
const useEnableBackgroundMode = createPersistedState("useEnableBackgroundMode");
const useEnableKB = createPersistedState("useEnableKB");
const useMemorySettings = createPersistedState("useMemorySettings");
const useContentWidth3 = createPersistedState("useContentWidth");
const useCustomNumberMessagesToLoad2 = createPersistedState(
  "useCustomNumberMessagesToLoad",
);
const useQueueDelaySeconds = createPersistedState("useQueueDelaySeconds");
const useHiddenInputActions = createPersistedState("useHiddenInputActions");
const useOpenEditorClicked = createPersistedState("useOpenEditorClicked");
const useEnableFloatingToolbar2 = createPersistedState(
  "useEnableFloatingToolbar",
);
const useCharacterSettings2 = createPersistedState("useCharacterSettings");
import "./ChatPageParts/ChatComposer.jsx";
import "./ChatPageParts/SharedChatMessages.jsx";
const useLicenseKey3 = createPersistedState("useLicenseKey");
import "./ChatPageParts/CustomLicenseBuyDialog.jsx";
import "./ChatPageParts/CustomLicenseReminderDialog.jsx";
createPersistedState("useLicenseKey");
import "./ChatPageParts/DataModeSelection.jsx";
const useUserProfiles2 = createPersistedState("useUserProfiles");
import "./ChatPageParts/DecryptKeysDialog.jsx";
import { WorkspaceTabSkeleton } from "./ChatPageParts/WorkspaceTabSkeleton.jsx";
const NEXT_PUBLIC_NEWSLETTER_CLOUDFLARE_TURNSTILE_SITE_KEY =
  SharedEnvironment.sharedEnv
    .NEXT_PUBLIC_NEWSLETTER_CLOUDFLARE_TURNSTILE_SITE_KEY;
import "./ChatPageParts/TurnstileWidget.jsx";
import "./ChatPageParts/ExitIntentDialog.jsx";
import "./ChatPageParts/FeedbackSupportItem.jsx";
const usePluginsFilled = createPersistedState("usePluginsFilled");
const useUserPluginSettings2 = createPersistedState("useUserPluginSettings");
const useEnabledPluginsMap3 = createPersistedState("useEnabledPluginsMap");
import "./ChatPageParts/InitializeDefaultPlugins.jsx";
const useExampleFilled = createPersistedState("useExampleFilled");
const useFolderList2 = createPersistedState("useFolderList");
import "./ChatPageParts/ExampleChatsLoader.jsx";
const initialSyncProgress = {
  phase: SYNC_PHASE.preparing,
  fraction: null,
  completedChats: 0,
  totalChats: null,
};
const syncPhaseOrder = [
  SYNC_PHASE.preparing,
  SYNC_PHASE.downloading,
  SYNC_PHASE.saving,
  SYNC_PHASE.finishing,
];
const visibleSyncPhases = [
  SYNC_PHASE.preparing,
  SYNC_PHASE.downloading,
  SYNC_PHASE.saving,
];
import "./ChatPageParts/InitialSync.jsx";
import "./ChatPageParts/FirstSyncDialog.jsx";
import "./ChatPageParts/OauthCallbackDialog.jsx";
import "./ChatPageParts/ImportAgentsDialog.jsx";
const useFolderList3 = createPersistedState("useFolderList");
const useKeyboardShortcuts7 = createPersistedState("useKeyboardShortcuts");
const useDefaultModel2 = createPersistedState("useDefaultModel");
const useDefaultSystemMessage2 = createPersistedState(
  "useDefaultSystemMessage",
);
const useStreaming2 = createPersistedState("useStreaming");
const useAutomaticTitle2 = createPersistedState("useAutomaticTitle");
const useSuggestKeywords = createPersistedState("useSuggestKeywords");
const useSearchEngine2 = createPersistedState("useSearchEngine");
const useUserProfiles3 = createPersistedState("useUserProfiles");
const useCustomModels3 = createPersistedState("useCustomModels");
const useHiddenButtons2 = createPersistedState("useHiddenButtons");
const useActionButtonsLabel = createPersistedState("useActionButtonsLabel");
const useCustomSearchEngineID = createPersistedState("useCustomSearchEngineID");
const useCustomSearchAPIKey = createPersistedState("useCustomSearchAPIKey");
const useUserPluginSettings3 = createPersistedState("useUserPluginSettings");
const usePluginPresets2 = createPersistedState("usePluginPresets");
const useCharacterSettings3 = createPersistedState("useCharacterSettings");
const usePromptSettings2 = createPersistedState("usePromptSettings");
const useUserInstalledModelIDs = createPersistedState(
  "useUserInstalledModelIDs",
);
import "./ChatPageParts/ImportDataDialog.jsx";
const useKeyboardShortcuts8 = createPersistedState("useKeyboardShortcuts");
const useSavedSidebarOpen = createPersistedState("usedSavedSidebarOpen");
const useSavedSidebarWidth = createPersistedState("useSavedSidebarWidth");
import "./ChatPageParts/Navigation.jsx";
import "./ChatPageParts/MacAppDialog.jsx";
import "./ChatPageParts/ChatFolder.jsx";
import { createSidebarChatItem } from "./ChatPageParts/SidebarChatItem.jsx";
const SidebarChatItem = createSidebarChatItem();
import "./ChatPageParts/SetFolderOpenStateSetFolderList.jsx";
import "./ChatPageParts/FolderRenderHeader.jsx";
const c$ = createPersistedState("useChatUniqeTags");
import "./ChatPageParts/ChatTagsDialog.jsx";
const useUserProfiles4 = createPersistedState("useUserProfiles");
import "./ChatPageParts/UserProfileImage.jsx";
import "./ChatPageParts/DraggableItem.jsx";
const useDismissedUpgradeOfferPromotionIDs = createPersistedState(
  "useDismissedUpgradeOfferPromotionIDs",
);
import "./ChatPageParts/UpgradeOfferBadge.jsx";
const useSentFirstMessage = createPersistedState("useSentFirstMessage");
const useDismissedOnboarding = createPersistedState("useDismissedOnboarding");
import "./ChatPageParts/OnboardingChecklist.jsx";
import "./ChatPageParts/ApiKeysUnlockButton.jsx";
import "./ChatPageParts/handleEnabled.jsx";
import "./ChatPageParts/IconTextButton.jsx";
const useChatUniqeTags = createPersistedState("useChatUniqeTags");
import "./ChatPageParts/ChatFilterSort.jsx";
import "./ChatPageParts/FolderDeleteDialog.jsx";
import "./ChatPageParts/FolderSelectDialog.jsx";
const useLastRemindedUnsyncedChats = createPersistedState(
  "useLastRemindedUnsyncedChats",
);
import "./ChatPageParts/RemindUnsyncedChatsReviewButton.jsx";
const useFolderList4 = createPersistedState("useFolderList");
const useSidebarColorHue = createPersistedState("useSidebarColorHue");
const useDeletedFolderIDs = createPersistedState("useDeletedFolderIDs");
const useCompactSidebarLine = createPersistedState("useCompactSidebarLine");
const useSelectedChatSortOption = createPersistedState(
  "useSelectedChatSortOption",
);
const useFolderCategoryExpanded = createPersistedState(
  "useFolderCategoryExpanded",
);
const useSavedFolderOpenState = createPersistedState("useSavedFolderOpenState");
import { createChatSidebar } from "./ChatPageParts/ChatSidebar.jsx";
const ChatSidebar = createChatSidebar();
import "./ChatPageParts/FirstSyncScreen.jsx";
import "./ChatPageParts/AdminSessionExpiredDialog.jsx";
import "./ChatPageParts/AdminAuthDialog.jsx";
const useEnabledPluginsMap4 = createPersistedState("useEnabledPluginsMap");
import "./ChatPageParts/PluginsDialog.jsx";
import "./ChatPageParts/AgentSelector.jsx";
const useSyncSettingsEnabledMap2 = createPersistedState(
  "useSyncSettingsEnabledMap",
);
const useMemorySettings2 = createPersistedState("useMemorySettings");
import "./ChatPageParts/ProjectSettings.jsx";
const useFolderList5 = createPersistedState("useFolderList");
import "./ChatPageParts/ProjectSettingsDialog.jsx";
const useReferralModalState = createPersistedState("useReferralModalState");
import "./ChatPageParts/ReferralDialog.jsx";
import "./ChatPageParts/CloudUserIDHasSentFirstMessageView.jsx";
const useRemindBackupDone = createPersistedState("useRemindBackupDone");
const useLastReminded = createPersistedState("useLastReminded");
import "./ChatPageParts/BackupReminder.jsx";
import "./ChatPageParts/LicenseReminderDialog.jsx";
createPersistedState("useLicenseKey");
import "./ChatPageParts/ShareAgent.jsx";
import "./ChatPageParts/PageMetadata.jsx";
const useSidebarColorHue2 = createPersistedState("useSidebarColorHue");
import "./ChatPageParts/SidebarColorDialog.jsx";
const useLastDismissedSyncErrorAt = createPersistedState(
  "useLastDismissedSyncErrorAt",
);
import "./ChatPageParts/SyncErrorDialog.jsx";
const useInstallMobileTipDismissed = createPersistedState(
  "useInstallMobileTipDismissed",
);
import "./ChatPageParts/MobileAppTipDismissButton.jsx";
const useUserProfiles5 = createPersistedState("useUserProfiles");
import "./ChatPageParts/ProfileSettings.jsx";
import "./ChatPageParts/WorkspaceChangelogUpdateLink.jsx";
import "./ChatPageParts/MessageSkeleton.jsx";
import "./ChatPageParts/WorkspaceUpdates.jsx";
const CHANGELOG_FEED_URL = `${CHANGELOG_URL}feed.json`;
const pendingFeeds = new Map();
import "./ChatPageParts/ChangelogButton.jsx";
import "./ChatPageParts/LicenseUserUpgradeButton.jsx";
import "./ChatPageParts/SystemThemeIcon.jsx";
import { createLocaleFlags } from "./ChatPageParts/localeFlags.jsx";
const localeFlags = createLocaleFlags();
function getLocaleFlag(locale) {
  return localeFlags[locale] || null;
}
import "./ChatPageParts/LanguageOption.jsx";
const localeNativeNames = Object.fromEntries(
  SupportedLocaleCatalog.map(({ locale, nativeName }) => [locale, nativeName]),
);
import "./ChatPageParts/LanguageButton.jsx";
import "./ChatPageParts/UserPanel.jsx";
import "./ChatPageParts/WorkspaceProfileButton.jsx";
import "./ChatPageParts/WorkspaceBar.jsx";
import { createChatController } from "./ChatPageParts/createChatController.jsx";
const ChatController = createChatController();
const map = new Map();
let promise = Promise.resolve();
const chatControllers = {
  has: (chatID) => map.has(chatID),
  addChats: async (items) => {
    for (const item of items)
      map.set(item.id, {
        ...item,
        chatID: item.id,
      });
  },
  getChatData: async (chatID) => map.get(chatID),
  getChatDataWithLock: (chatID, task) => {
    const list = promise.then(() => task(map.get(chatID)));
    promise = list.catch(() => {});
    return list;
  },
  bulkUpdateChatFields: (updates) => {
    const list = promise.then(async () => {
      const result = {};
      for (const [key, update] of Object.entries(updates)) {
        const chat = map.get(key);
        if (!chat) continue;
        const callback2Result =
          typeof update == "function" ? await update(chat) : update;
        const updatedChat = {
          ...chat,
          ...callback2Result,
        };
        map.set(key, updatedChat);
        result[key] = updatedChat;
      }
      return result;
    });
    promise = list.catch(() => {});
    return list;
  },
  deleteChatsByIDs: async (items) => {
    for (const item of items) map.delete(item);
  },
};
const useLastRemindedUnsyncedChats2 = createPersistedState(
  "useLastRemindedUnsyncedChats",
);
import "./ChatPageParts/UnsyncedChatsDialog.jsx";
import "./ChatPageParts/ModelComparisonDemo.jsx";
import "./ChatPageParts/MarketingLanguageSwitcher.jsx";
import { createTeamExamples } from "./ChatPageParts/teamExamples.jsx";
const teamExamples = createTeamExamples();
import { createIndustryExamples } from "./ChatPageParts/industryExamples.jsx";
const industryExamples = createIndustryExamples();
import { createGuideLinks } from "./ChatPageParts/guideLinks.jsx";
const guideLinks = createGuideLinks();
const currentYear = new Date().getFullYear();
import "./ChatPageParts/PageFooterLink.jsx";
import "./ChatPageParts/MarketingFooter.jsx";
import "./ChatPageParts/LandingStatusIcon.jsx";
import "./ChatPageParts/Marquee.jsx";
import "./ChatPageParts/ReviewSiteBadges.jsx";
import { createTestimonials } from "./ChatPageParts/testimonials.jsx";
const testimonials = createTestimonials();
import "./ChatPageParts/TestimonialsCarousel.jsx";
import "./ChatPageParts/DeepResearchDemo.jsx";
import "./ChatPageParts/AlternatingArrows.jsx";
import "./ChatPageParts/ConnectorSetupDemo.jsx";
import { createFeatureGroups } from "./ChatPageParts/featureGroups.jsx";
const featureGroups = createFeatureGroups();
import "./ChatPageParts/LandingSaleBannerButton.jsx";
import "./ChatPageParts/LandingPage.jsx";
import "./ChatPageParts/OrbitingCircles.jsx";
import "./ChatPageParts/WebSearchDemo.jsx";
import "./ChatPageParts/SparklesText.jsx";
import "./ChatPageParts/InitialContextErrorDialog.jsx";
import "./ChatPageParts/ManageSharedLinks.jsx";
import "./ChatPageParts/LoginPageLayout.jsx";
import "./ChatPageParts/MfaRequired.jsx";
import "./ChatPageParts/AccountDialog.jsx";
import "./ChatPageParts/MfaRequiredBanner.jsx";
const useReviewMetrics = createPersistedState("useReviewMetrics");
import "./ChatPageParts/ReviewWidget.jsx";
import "./ChatPageParts/ShareFineTuneCopyButton.jsx";
import "./ChatPageParts/TextShareCopyButton.jsx";
import "./ChatPageParts/handleMessagesIsHiddenToolCall.jsx";
import "./ChatPageParts/CloudShare.jsx";
const useUserProfiles6 = createPersistedState("useUserProfiles");
const LazyShareChatHtml = dynamic(
  () =>
    import("./chat/ShareChatHtml.jsx").then(
      (result) => result.ShareChatHtmlApi,
    ),
  {
    loading: DynamicImportReloadButton,
  },
);
import "./ChatPageParts/ShareChatLink.jsx";
import "./ChatPageParts/LandingHero.jsx";
import "./ChatPageParts/UnsupportedBrowserDialog.jsx";
import "./ChatPageParts/PurchaseConfirmation.jsx";
const LazyAgents = dynamic(
  () => import("./Agents.jsx").then((result) => result.AgentsApi),
  {
    loading: (loadingProps) => (
      <WorkspaceTabSkeleton {...loadingProps} tab="agents" />
    ),
  },
);
const LazyModels = dynamic(
  () => import("./Models.jsx").then((result) => result.ModelsApi),
  {
    loading: (loadingProps) => (
      <WorkspaceTabSkeleton {...loadingProps} tab="models" />
    ),
  },
);
const LazyPlugins = dynamic(
  () => import("./Plugins.jsx").then((result) => result.PluginsApi),
  {
    loading: (loadingProps) => (
      <WorkspaceTabSkeleton {...loadingProps} tab="plugins" />
    ),
  },
);
const LazyFiles = dynamic(
  () => import("./Files.jsx").then((result) => result.FilesApi),
  {
    loading: (loadingProps) => (
      <WorkspaceTabSkeleton {...loadingProps} tab="files" />
    ),
  },
);
const LazyMemories = dynamic(
  () => import("./Memories.jsx").then((result) => result.MemoriesApi),
  {
    loading: (loadingProps) => (
      <WorkspaceTabSkeleton {...loadingProps} tab="memories" />
    ),
  },
);
const LazyTeams = dynamic(
  () => import("./Teams.jsx").then((result) => result.TeamsApi),
  {
    loading: (loadingProps) => (
      <WorkspaceTabSkeleton {...loadingProps} tab="teams" />
    ),
  },
);
const LazyTestPanel = dynamic(
  () => import("./TestPanel.jsx").then((result) => result.TestPanelApi),
  {
    loading: (loadingProps) => (
      <WorkspaceTabSkeleton {...loadingProps} tab="test" />
    ),
  },
);
const LazySettingsPanel = dynamic(
  () => import("./SettingsPanel.jsx").then((result) => result.SettingsPanelApi),
  {
    loading: (loadingProps) => (
      <WorkspaceTabSkeleton {...loadingProps} tab="settings" />
    ),
  },
);
const LazySettings = dynamic(
  () => import("./Settings.jsx").then((result) => result.SettingsApi),
  {
    loading: (loadingProps) => (
      <WorkspaceTabSkeleton {...loadingProps} tab="prompts" />
    ),
  },
);
const useLicenseKey4 = createPersistedState("useLicenseKey");
const useDeletedChatIDs = createPersistedState("useDeletedChatIDs");
const useDeletedMemoryIDs = createPersistedState("useDeletedMemoryIDs");
const useLastVerifiedToken = createPersistedState("useLastVerifiedToken");
const useEnabledPluginsMap5 = createPersistedState("useEnabledPluginsMap");
const useActivatePlugins2 = createPersistedState("useActivatePlugins");
const useChatUniqeTags2 = createPersistedState("useChatUniqeTags");
const useLastOpenedChatID = createPersistedState("useLastOpenedChatID");
const useReopenPreviousChat = createPersistedState("useReopenPreviousChat");
const useExtensionURLs = createPersistedState("useExtensionURLs");
const useAutoArchiveOldChats = createPersistedState("useAutoArchiveOldChats");
const useAutoDeleteArchivedChats = createPersistedState(
  "useAutoDeleteArchivedChats",
);
const useRemindBackupDone2 = createPersistedState("useRemindBackupDone");
const useSyncInitiatedOnDevice = createPersistedState(
  "useSyncInitiatedOnDevice",
);
const useSentFirstMessage2 = createPersistedState("useSentFirstMessage");
const p$ = createPersistedState("useSidebarColorHue");
const useResetOpenAIProxyAt = createPersistedState("useResetOpenAIProxyAt");
const useCurrentCompletionEndpoint = createPersistedState(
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
import { CHAT_TOOLBAR_ACTIONS } from "./ChatPageParts/data/CHAT_TOOLBAR_ACTIONS.jsx";
import { CommentAlertIcon } from "./ChatPageParts/views/CommentAlertIcon.jsx";
import { DynamicImportReloadButton } from "./ChatPageParts/views/DynamicImportReloadButton.jsx";
import "./ChatPageParts/helpers/sortChatsBySelectedOption.jsx";
import { CHANGELOG_URL } from "./ChatPageParts/helpers/changelogFeed.jsx";
import "./ChatPageParts/data/FEED_LOCALE_ALIASES.jsx";
import "./ChatPageParts/data/LOCALE_FLAG_WIDTHS.jsx";
import "./ChatPageParts/views/NewspaperIcon.jsx";
import { COOKIE_SAMESITE_MIGRATED_KEY } from "./ChatPageParts/data/COOKIE_SAMESITE_MIGRATED_KEY.jsx";
import { AUTH_COOKIES } from "./ChatPageParts/data/AUTH_COOKIES.jsx";
import { TestimonialAvatar as HandleAltView } from "./ChatPageParts/views/TestimonialAvatar.jsx";
import { useShortcutRenderer } from "./ChatPageParts/hooks/useShortcutRenderer.jsx";
import "./ChatPageParts/data/CHAT_LAYOUT_OPTIONS.jsx";
import { LayoutSwitcherOptionButton as LayoutSwitcherOptionButtonView } from "./ChatPageParts/views/LayoutSwitcherOptionButton.jsx";
import { SearchShortcutButton as SearchShortcutButtonView } from "./ChatPageParts/views/SearchShortcutButton.jsx";
import { MessageCostEstimate as ContentModelView } from "./ChatPageParts/views/MessageCostEstimate.jsx";
import { chatSortOptions } from "./ChatPageParts/data/chatSortOptions.jsx";
import "./ChatPageParts/helpers/fetchFeedOnce.jsx";
import "./ChatPageParts/helpers/loadChangelogFeed.jsx";
import { fetchChangelogFeed } from "./ChatPageParts/helpers/fetchChangelogFeed.jsx";
import { LocaleFlag as LocaleView } from "./ChatPageParts/views/LocaleFlag.jsx";
import { iconEntries } from "./ChatPageParts/data/iconEntries.jsx";
import { footerBlogLinks } from "./ChatPageParts/data/footerBlogLinks.jsx";
import { socialLinks } from "./ChatPageParts/data/socialLinks.jsx";
export * from "./ChatPageParts/ChatPageReExports.jsx";
if (typeof window !== "undefined") {
  (() => {
    try {
      if (!window.location.href.includes("debug=true")) return;
      if (!window._orginalConsoleDebug) {
        window._orginalConsoleDebug = window.console.debug;
      }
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
      for (const { name, expires } of AUTH_COOKIES) {
        const cookieValue = Cookies.get(name);
        if (cookieValue) {
          Cookies.set(name, cookieValue, {
            expires,
            sameSite: "lax",
            secure: true,
          });
        }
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
