import { DisconnectedPlugIcon } from "./icons/DisconnectedPlugIcon.jsx";
import { DocumentIcon } from "./icons/DocumentIcon.jsx";
import { ScrollIcon } from "./icons/ScrollIcon.jsx";
import "./ui/SidebarIconButton.jsx";
import { UserOutlineIcon } from "./icons/UserOutlineIcon.jsx";
import "./icons/ShieldIcon.jsx";
import "./ui/SearchInput.jsx";
import "./ui/MountEffectHook.jsx";
import "./icons/ChevronUpIcon.jsx";
import { GridIcon } from "./icons/GridIcon.jsx";
import { ListLayoutIcon } from "./icons/ListLayoutIcon.jsx";
import "./ui/ThemedButton.jsx";
import "./icons/ReplyIcon.jsx";
import "./icons/ChevronDownIcon.jsx";
import "./icons/CheckIcon.jsx";
import "./icons/StarFilledIcon.jsx";
import "./icons/LoadingSpinner.jsx";
import "react/jsx-runtime";
import "./LocaleCookie.jsx";
import { LocalizationApi as LocalizationApiImport } from "./Localization.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import * as PaddlePaddleJsImport from "@paddle/paddle-js";
import "@sentry/browser";
import * as React from "react";
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "./icons/LoadingSpinner.jsx";
import "./Dialog.jsx";
import "./Account.jsx";
import "./Session.jsx";
import "./icons/ChevronLeftIcon.jsx";
import { LocalState } from "./LocalState.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "./ChatUtilities.jsx";
import {
  joinClassNames,
  keyboardShortcuts as ChatUtilities_keyboardShortcuts,
  isMacOS,
  messageActions,
  estimatePromptCostUSD,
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
import { SharedEnvironmentApi as SharedEnvironmentApiImport } from "./state/SharedEnvironment.jsx";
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
import { MagicWandIcon } from "./ChatStorage.jsx";
import "./icons/SidebarLayoutIcon.jsx";
import "./Account.jsx";
import { ChatRuntimeContextApi as ChatRuntimeContextApiImport } from "./chat/ChatRuntimeContext.jsx";
import "./chat/ChatRuntimeContext.jsx";
import "./agents/UserCharactersHook.jsx";
import { useDebouncedValue } from "./ui/InteractionHooks.jsx";
import { MemoryCommandRuntimeApi as MemoryCommandRuntimeApiImport } from "./agents/MemoryCommandRuntime.jsx";
import "./plugins/PluginIcon.jsx";
import "./icons/HistoryRefreshIcon.jsx";
import { ChipIcon } from "./providers/ModelAndProviderIcons.jsx";
import "./icons/PuzzlePieceIcon.jsx";
import "./icons/WarningTriangleIcon.jsx";
import "./i18n/RightToLeftLayoutUtilities.jsx";
import "./MessageContent.jsx";
import "./state/ApplicationConstants.jsx";
import { ToolboxSection6 as ToolboxSection6Import } from "./Toolbox.jsx";
import "./ui/CopyContentButton.jsx";
import "./chat/ImageContentBlock.jsx";
import * as HighlightPackage from "./Highlight.jsx";
const HighlightImport = {
  U: HighlightPackage["Highlight"],
  g: HighlightPackage["languages"],
};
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
import { BuiltInPluginCatalogApi as BuiltInPluginCatalogApiImport } from "./data/BuiltInPluginCatalog.jsx";
import JsCookieJsCookie from "js-cookie";
import "./ChatStorage.jsx";
import "./icons/CloseIcon.jsx";
import "./i18n/SnapshotErrorTranslations.jsx";
import { ToolboxSection3 as ToolboxSection3Import } from "./Toolbox.jsx";
import "./ui/StyledTextInput.jsx";
import "./ui/AccountFormStyles.jsx";
import "./account/MfaVerificationForm.jsx";
import * as SimplewebauthnBrowserImport from "@simplewebauthn/browser";
import "./ui/LabeledCheckbox.jsx";
import "./account/HostedUserProvider.jsx";
import { MailIcon as Account_WidthHeightView8 } from "./Account.jsx";
import {
  LinkedInIcon,
  FacebookIcon,
} from "./icons/ReactIconsLargeSolidPack.jsx";
import "./Dialog.jsx";
import "./icons/PinFilledIcon.jsx";
import "./chat/ContextUsageCalculator.jsx";
import "./ui/LazyRenderContainer.jsx";
import "./ui/DebouncedValueHook.jsx";
import "./chat/ChatTitleRegeneration.jsx";
import "@dnd-kit/sortable";
import "lodash/sortBy";
import * as DraggingPackage from "./Dragging.jsx";
const DraggingImport = {
  f: DraggingPackage["Handle"],
};
import * as DraggingPackage2 from "./Dragging.jsx";
const DraggingImport2 = {
  f: DraggingPackage2["Dragging"],
};
import "./ui/SortableItem.jsx";
import "./MathRenderer.jsx";
import { LabeledToggleSwitchApi as LabeledToggleSwitchApiImport } from "./ui/LabeledToggleSwitch.jsx";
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
import { ChatStorageSection8 as ChatStorageSection8Import } from "./ChatStorage.jsx";
import { AttachmentContentBuildersApi as AttachmentContentBuildersApiImport } from "./attachments/AttachmentContentBuilders.jsx";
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
import { SupportedLocaleCatalogApi as SupportedLocaleCatalogApiImport } from "./data/SupportedLocaleCatalog.jsx";
import SupportedLocaleCatalog from "./data/SupportedLocaleCatalog.jsx";
import "./plugins/PluginIdentity.jsx";
import "./plugins/OAuthClient.jsx";
import "./providers/DefaultModelParametersHook.jsx";
import "./agents/SkillArchiveUtilities.jsx";
import "./providers/ProviderSettingsHook.jsx";
import "lodash";
import * as NextDynamic from "next/dynamic";
import "next/router";
import "prop-types";
import "./attachments/FileAcceptMatcher.jsx";
import "./icons/ReactIconsSevenGlyphPack.jsx";
import { YouTubeIcon } from "./icons/ReactIconsFiveGlyphPack.jsx";
import "react-textarea-autosize";
import "./icons/ChatbotIcon.jsx";
import "./ui/ConfigurableToggleSwitch.jsx";
import "./attachments/FileFormatAndMimeUtilities.jsx";
import "./state/AsyncPriorityQueue.jsx";
import { PresignedResourceFetchApi as PresignedResourceFetchApiImport } from "./attachments/PresignedResourceFetch.jsx";
import "./state/ClientCache.jsx";
import { UsageLimitUtilitiesSection1 as UsageLimitUtilitiesSection1Import } from "./providers/UsageLimitUtilities.jsx";
import "./attachments/SyncBlobPresigning.jsx";
import { estimateTokenCountMemoized } from "./attachments/TextRangeExtractor.jsx";
import "./MessageRendering.jsx";
import "./providers/OpenAIChatCompletionsAdapter.jsx";
import { ProviderCatalogApi as ProviderCatalogApiImport } from "./ProviderCatalog.jsx";
import { ChatUtilitiesSection1 as ChatUtilitiesSection1Import } from "./ChatUtilities.jsx";
import { UuidUtilitiesApi as UuidUtilitiesApiImport } from "./state/UuidUtilities.jsx";
import "./providers/EndpointReachabilityCheck.jsx";
import "./icons/ClockSearchAndUtilityIcons.jsx";
import "./ui/IntersectionObserverUtilities.jsx";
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
import { ChatStorageSection2 as ChatStorageSection2Import } from "./ChatStorage.jsx";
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
import { XSocialIcon } from "./Account.jsx";
import "./chat/PublicShareLinkPanel.jsx";
import "./agents/DynamicContextEndpointEditor.jsx";
import "lodash/snakeCase";
import "next/head";
import { SiteLocaleAndPathUtilitiesApi as SiteLocaleAndPathUtilitiesApiImport } from "./i18n/SiteLocaleAndPathUtilities.jsx";
import SiteLocaleAndPathUtilities from "./i18n/SiteLocaleAndPathUtilities.jsx";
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
import { EventEmitterAdapterApi as EventEmitterAdapterApiImport } from "./state/EventEmitterAdapter.jsx";
import { ToolboxSection4 as ToolboxSection4Import } from "./Toolbox.jsx";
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
var LocalizationApi = LocalizationApiImport;
const initializePaddle = PaddlePaddleJsImport.initializePaddle;
var LoadingSpinnerApi = LoadingSpinnerApiImport;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
let useDontShowStorageLimitPopup = LocalState("useDontShowStorageLimitPopup");
import "./ChatPageParts/CloudStorageLimitDialog.jsx";
import { createLocalizedLink } from "./ChatPageParts/LocalizedLink.jsx";
let LocalizedLink = createLocalizedLink();
import "./ChatPageParts/ReviewRatings.jsx";
import "./ChatPageParts/PromotionView.jsx";
import "./ChatPageParts/PricingSaleHeadlinePanelView.jsx";
import { createFrequentlyAskedQuestions } from "./ChatPageParts/frequentlyAskedQuestions.jsx";
let frequentlyAskedQuestions = createFrequentlyAskedQuestions();
import "./ChatPageParts/ShowTitleView.jsx";
var SharedEnvironmentApi = SharedEnvironmentApiImport;
let useLicenseKey = LocalState("useLicenseKey");
import "./ChatPageParts/UpgradeLicenseButtonView.jsx";
import { createReviewAvatarPositions } from "./ChatPageParts/reviewAvatarPositions.jsx";
let reviewAvatarPositions = createReviewAvatarPositions();
function HandleAltView({ handle, alt, className }) {
  let [value, value2] =
    reviewAvatarPositions[handle] || reviewAvatarPositions.default;
  return (
    <span
      role="img"
      aria-label={alt}
      className={className}
      style={{
        backgroundImage: "url(/assets/sprites/testimonial-avatars.webp)",
        backgroundSize: "900% 900%",
        backgroundPosition: `${(100 * value) / 8}% ${(100 * value2) / 8}%`,
        backgroundRepeat: "no-repeat",
      }}
    />
  );
}
import "./ChatPageParts/TestimonialShowSourceView.jsx";
import { createCustomerReviews } from "./ChatPageParts/customerReviews.jsx";
let customerReviews = createCustomerReviews();
import "./ChatPageParts/CoinsIcon.jsx";
import "./ChatPageParts/ApiKeyIcon.jsx";
import "./ChatPageParts/ChatBubbleIcon.jsx";
let useLicenseKey2 = LocalState("useLicenseKey");
import { createLicensePlans } from "./ChatPageParts/licensePlans.jsx";
let licensePlans = createLicensePlans();
import { createPlanFeatures } from "./ChatPageParts/planFeatures.jsx";
let planFeatures = createPlanFeatures();
import { createPricingSections } from "./ChatPageParts/pricingSections.jsx";
let pricingSections = createPricingSections();
import "./ChatPageParts/LicensePricing.jsx";
import "./ChatPageParts/LicenseCostComparison.jsx";
import "./ChatPageParts/PlansRenderBuyButtonView.jsx";
let useNewBackgroundBadgeClosed = LocalState("useNewBackgroundBadgeClosed");
import "./ChatPageParts/BackgroundModeButton.jsx";
import "./ChatPageParts/BingSearchIcon.jsx";
var ChatRuntimeContextApi = ChatRuntimeContextApiImport;
import "./ChatPageParts/AgentCombobox.jsx";
MemoryCommandRuntimeApiImport;
import "./ChatPageParts/AgentMemoriesPopoverView.jsx";
import "./ChatPageParts/CurrentCharacter.jsx";
let useChatRightPanelWidth = LocalState("useChatRightPanelWidth");
import "./ChatPageParts/ChatRightPanelView.jsx";
var ToolboxSection6 = ToolboxSection6Import;
var Highlight = HighlightImport;
import "./ChatPageParts/InputLanguageView.jsx";
import "./ChatPageParts/ToolCallDetails.jsx";
import "./ChatPageParts/MessageUserAvatarButtonView.jsx";
import "./ChatPageParts/GroupExpandedView.jsx";
import "./ChatPageParts/ChatAvatarContainerView.jsx";
import "./ChatPageParts/ModelSearchInputView.jsx";
let useFinalizeResponseSettings = LocalState("useFinalizeResponseSettings");
import "./ChatPageParts/FinalizeResponseResetPromptButtonView.jsx";
import "./ChatPageParts/LoadingIsAssistantTypingView.jsx";
import "./ChatPageParts/ResponseDeltaMessageView.jsx";
import "./ChatPageParts/ResponseItem.jsx";
let useContentWidth = LocalState("useContentWidth");
let useWidenMultiResponse = LocalState("useWidenMultiResponse");
import "./ChatPageParts/MultiResponseGroup.jsx";
var BuiltInPluginCatalogApi = BuiltInPluginCatalogApiImport;
import "./ChatPageParts/CharacterSummary.jsx";
var ToolboxSection3 = ToolboxSection3Import;
import "./ChatPageParts/ChatSnapshotViewerDialogView.jsx";
import "./ChatPageParts/ContextLengthLimitButtonView.jsx";
import "./ChatPageParts/TrustConnection.jsx";
SimplewebauthnBrowserImport;
import "./ChatPageParts/MfaLogin.jsx";
import "./ChatPageParts/OrgLoginGoogleButtonView.jsx";
import "./ChatPageParts/OrgLoginSsoConnectionButtonView.jsx";
import { handlePathBody2 } from "./ChatPageParts/handlePathBody2.jsx";
let promise2 = Promise.resolve();
function requestLoginOptions() {
  let list = promise2.then(() =>
    handlePathBody2({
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
import { useKeyboardShortcut } from "./ChatPageParts/useKeyboardShortcut.jsx";
let useKeyboardShortcuts = LocalState("useKeyboardShortcuts");
function useShortcutRenderer() {
  let [keyboardShortcuts] = useKeyboardShortcuts(
      ChatUtilities_keyboardShortcuts,
    ),
    options2 = {
      ...ChatUtilities_keyboardShortcuts,
      ...keyboardShortcuts,
    };
  return {
    renderShortcut: (value) => {
      let text = "mod";
      ["search", "sidebar"].includes(value) || (text += "+alt");
      return (text += `+${options2[value]}`)
        .replace("mod", isMacOS() ? "⌘" : "Ctrl")
        .replace("alt", isMacOS() ? "⌥" : "Alt")
        .replace("shift", isMacOS() ? "⇧" : "Shift")
        .replace("cmd", isMacOS() ? "⌘" : "Ctrl")
        .replace("option", isMacOS() ? "⌥" : "Alt")
        .replaceAll("+", "");
    },
  };
}
import "./ChatPageParts/ChatMinimap.jsx";
let useShowEstimatedCost = LocalState("useShowEstimatedCost");
let useShowContextLengthIndicator = LocalState("useShowContextLengthIndicator");
let useKeyboardShortcuts2 = LocalState("useKeyboardShortcuts");
let useHiddenButtons = LocalState("useHiddenButtons");
let conversationStartActions = messageActions
  .filter((messageAction) => items2.includes(messageAction.id))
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
var Dragging = DraggingImport;
var Dragging2 = DraggingImport2;
let items3 = [
  {
    id: "list",
    icon: ListLayoutIcon,
  },
  {
    id: "grid",
    icon: GridIcon,
  },
];
function LayoutSwitcherOptionButtonView({
  onLayoutChange,
  defaultLayout = "list",
  className,
}) {
  let [state, setState] = React.useState(defaultLayout);
  return (
    <div
      className={joinClassNames(
        className,
        "flex sm:justify-center gap-1 transition-colors w-fit",
      )}
    >
      {items3.map((item) => (
        <button
          data-element-id="layout-switcher-option-button"
          data-element-key={item.id}
          onClick={() => {
            var id;
            setState((id = item.id));
            onLayoutChange?.(id);
          }}
          className={joinClassNames(
            state === item.id
              ? "bg-slate-900/25 dark:bg-white/25 text-slate-900 dark:text-white"
              : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white",
            "p-1 rounded-md aspect-square transition-colors",
          )}
          key={item.id}
        >
          <item.icon className="h-4 w-4 shrink-0" />
        </button>
      ))}
    </div>
  );
}
let useCharacterSettings = LocalState("useCharacterSettings");
let usePinnedCharacterLayout = LocalState("usePinnedCharacterLayout");
let usePinnedCharacterOrder = LocalState("usePinnedCharacterOrder");
import "./ChatPageParts/PinnedCharacters.jsx";
var LabeledToggleSwitchApi = LabeledToggleSwitchApiImport;
import "./ChatPageParts/ModelSettingsDialog.jsx";
import "./ChatPageParts/ResponseStatsDialog.jsx";
import "./ChatPageParts/OutputCustomInstructionsSettingContainerView.jsx";
import "./ChatPageParts/OutputFormatSettings.jsx";
import "./ChatPageParts/OutputLanguageSettings.jsx";
import "./ChatPageParts/OutputToneSettingContainerView.jsx";
import "./ChatPageParts/OutputWritingSettingContainerView.jsx";
import "./ChatPageParts/OutputSettingsDialogView.jsx";
import "./ChatPageParts/ProjectInfo.jsx";
let useKeyboardShortcuts3 = LocalState("useKeyboardShortcuts");
function SearchShortcutButtonView({ children, className, setOpen }) {
  let [keyboardShortcuts3] = useKeyboardShortcuts3(
    ChatUtilities_keyboardShortcuts,
  );
  useKeyboardShortcut(
    `mod+${keyboardShortcuts3.search}`,
    () => {
      setOpen(true);
    },
    {
      enabled: !!keyboardShortcuts3.search,
      enableOnFormTags: true,
      preventDefault: true,
    },
  );
  return (
    <button
      data-element-id="search-shortcut-button"
      aria-label={i18n._({
        id: "BLJI-6",
      })}
      className={className}
      onClick={() => setOpen(true)}
      data-tooltip-id="global"
      data-tooltip-content={i18n._({
        id: "AMCFfq",
      })}
    >
      {children}
    </button>
  );
}
let useCustomModels = LocalState("useCustomModels");
import "./ChatPageParts/filterAndHighlightResults.jsx";
import "./ChatPageParts/ChatSearch.jsx";
import "./ChatPageParts/BulkChatActions.jsx";
var ChatStorageSection8 = ChatStorageSection8Import;
var AttachmentContentBuildersApi = AttachmentContentBuildersApiImport;
import "./ChatPageParts/ShareArtifact.jsx";
import "./ChatPageParts/SideChat.jsx";
let useFloatingToolbarPosition = LocalState("useFloatingToolbarPosition");
let useEnableFloatingToolbar = LocalState("useEnableFloatingToolbar");
import "./ChatPageParts/SelectionPanel.jsx";
import "./ChatPageParts/EffortView.jsx";
import "./ChatPageParts/ThinkingEffortButton.jsx";
import "./ChatPageParts/DelayEnterView.jsx";
import "./ChatPageParts/VoiceInputButtonView.jsx";
var SupportedLocaleCatalogApi = SupportedLocaleCatalogApiImport;
import { useDropzone } from "react-dropzone";
var PresignedResourceFetchApi = PresignedResourceFetchApiImport;
class ChatUploadError extends Error {}
import { createChatUploads } from "./ChatPageParts/ChatUploads.jsx";
const ChatUploads = createChatUploads();
var UsageLimitUtilitiesSection1 = UsageLimitUtilitiesSection1Import;
var ProviderCatalogApi = ProviderCatalogApiImport;
var ChatUtilitiesSection1 = ChatUtilitiesSection1Import;
var UuidUtilitiesApi = UuidUtilitiesApiImport;
let useModelsSettings = LocalState("useModelsSettings");
import "./ChatPageParts/CorsErrorEnableProxyButtonView.jsx";
import "./ChatPageParts/ChatTitleMenuContainerView.jsx";
import "./ChatPageParts/ChatLimitsDialog.jsx";
import "./ChatPageParts/ForceRenderView.jsx";
let useFontSize = LocalState("useFontSize");
let useContentWidth2 = LocalState("useContentWidth");
let useCustomNumberMessagesToLoad = LocalState("useCustomNumberMessagesToLoad");
import { createMessageHistory } from "./ChatPageParts/MessageHistory.jsx";
let MessageHistory = createMessageHistory();
let MemoizedMessageHistory = React.memo(MessageHistory);
import ConfettiExplosion from "react-confetti-explosion";
import "./ChatPageParts/ProviderFormField.jsx";
let useProviderSettings = LocalState("useProviderSettings");
import "./ChatPageParts/ApiKeyProviders.jsx";
import "./ChatPageParts/FallbackSearchIcon.jsx";
let useKeyboardShortcuts4 = LocalState("useKeyboardShortcuts");
let compactMessageActions = messageActions.filter((messageAction) =>
  ["regenerate", "new-chat", "list-more"].includes(messageAction.id),
);
import { createConversationActions } from "./ChatPageParts/ConversationActions.jsx";
let ConversationActions = createConversationActions();
let useShowNextMessageContentTokens = LocalState(
  "useShowNextMessageContentTokens",
);
let ContentModelView = ({
  content,
  className,
  model,
  showEstimatedCost,
  modelInfo,
}) => {
  let [showNextMessageContentTokens, setShowNextMessageContentTokens] =
      useShowNextMessageContentTokens(false),
    debouncedValue = useDebouncedValue(content, 300),
    value = React.useMemo(
      () =>
        showNextMessageContentTokens
          ? estimateTokenCountMemoized(debouncedValue)
          : 0,
      [debouncedValue, showNextMessageContentTokens],
    ),
    value2 = React.useMemo(
      () =>
        value && model && showEstimatedCost
          ? estimatePromptCostUSD(value, model, modelInfo)
          : 0,
      [value, model, showEstimatedCost, modelInfo],
    );
  return showNextMessageContentTokens ? (
    <p className={joinClassNames("text-xs text-gray-500", className)}>
      <Trans
        id="lo2Y4Y"
        values={{
          estimatedTokens: value,
        }}
      />{" "}
      {value2 ? <span>(${value2})</span> : null}
    </p>
  ) : null;
};
import "./ChatPageParts/ModelSettingsPresetNameInputView.jsx";
let useDismissedNewModelIDs = LocalState("useDismissedNewModelIDs");
let useModelPresets = LocalState("useModelPresets");
import { createModelPicker } from "./ChatPageParts/ModelPicker.jsx";
let ModelPicker = createModelPicker();
import "./ChatPageParts/PluginPresetMenuItemView.jsx";
import "./ChatPageParts/PluginPresetDialog.jsx";
import "./ChatPageParts/PluginsNavPluginMenuItemView.jsx";
let usePluginPresets = LocalState("usePluginPresets");
let useEnabledPluginsMap = LocalState("useEnabledPluginsMap");
let useKeyboardShortcuts5 = LocalState("useKeyboardShortcuts");
import "./ChatPageParts/EnabledPlugins.jsx";
let usePromptSettings = LocalState("usePromptSettings");
import "./ChatPageParts/PromptCombobox.jsx";
let LazyCanvas = (0, NextDynamic.default)(
  () => import("./Canvas.jsx").then((result) => result.CanvasApi),
  {
    loadableGenerated: {
      modules: [797994],
    },
    loading: DynamicImportReloadButtonView,
  },
);
let LazyDocumentPreview = (0, NextDynamic.default)(
  () =>
    import("./DocumentPreview.jsx").then((result) => result.DocumentPreviewApi),
  {
    loadableGenerated: {
      modules: [666826],
    },
    loading: DynamicImportReloadButtonView,
  },
);
let LazyArtifactsPanel = (0, NextDynamic.default)(
  () =>
    import("./chat/ArtifactsPanel.jsx").then(
      (result) => result.ArtifactsPanelApi,
    ),
  {
    loadableGenerated: {
      modules: [56665],
    },
    loading: DynamicImportReloadButtonView,
  },
);
let LazyChatFilesPanel = (0, NextDynamic.default)(
  () =>
    import("./chat/ChatFilesPanel.jsx").then(
      (result) => result.ChatFilesPanelApi,
    ),
  {
    loadableGenerated: {
      modules: [842934],
    },
    loading: DynamicImportReloadButtonView,
  },
);
let useDefaultModel = LocalState("useDefaultModel");
let useDefaultSystemMessage = LocalState("useDefaultSystemMessage");
let useStreaming = LocalState("useStreaming");
let useUserProfiles = LocalState("useUserProfiles");
let useEnterToSend = LocalState("useEnterToSend");
let useSoundMode = LocalState("useSoundMode");
let useVoiceAutoSend = LocalState("useVoiceAutoSend");
let useDraftContent = LocalState("useDraftContent");
let useAutomaticTitle = LocalState("useAutomaticTitle");
let useSearchEngine = LocalState("useSearchEngine");
let useKeyboardShortcuts6 = LocalState("useKeyboardShortcuts");
let useShowPlayButton = LocalState("useShowPlayButton");
let useAutoSpeech = LocalState("useAutoSpeech");
let useCustomModels2 = LocalState("useCustomModels");
let useEnabledPluginsMap2 = LocalState("useEnabledPluginsMap");
let useActivatePlugins = LocalState("useActivatePlugins");
let useUserPluginSettings = LocalState("useUserPluginSettings");
let useFontSize2 = LocalState("useFontSize");
let useSyncSettingsEnabledMap = LocalState("useSyncSettingsEnabledMap");
let useShowEstimatedCost2 = LocalState("useShowEstimatedCost");
let usePinArtifacts = LocalState("usePinArtifacts");
let usePluginOAuthTokens = LocalState("usePluginOAuthTokens");
let useModelsSettings2 = LocalState("useModelsSettings");
let useFolderList = LocalState("useFolderList");
let useTitleGenerationSettings = LocalState("useTitleGenerationSettings");
let useSideChatSettings = LocalState("useSideChatSettings");
let useContextSummarySettings = LocalState("useContextSummarySettings");
let useEnhancedRendering = LocalState("useEnhancedRendering");
let useFinalizeResponseSettings2 = LocalState("useFinalizeResponseSettings");
let useThinkingOptions = LocalState("useThinkingOptions");
let useEnableBackgroundMode = LocalState("useEnableBackgroundMode");
let useEnableKB = LocalState("useEnableKB");
let useMemorySettings = LocalState("useMemorySettings");
let useContentWidth3 = LocalState("useContentWidth");
let useCustomNumberMessagesToLoad2 = LocalState(
  "useCustomNumberMessagesToLoad",
);
let useQueueDelaySeconds = LocalState("useQueueDelaySeconds");
let useHiddenInputActions = LocalState("useHiddenInputActions");
let useOpenEditorClicked = LocalState("useOpenEditorClicked");
let useEnableFloatingToolbar2 = LocalState("useEnableFloatingToolbar");
let useCharacterSettings2 = LocalState("useCharacterSettings");
import "./ChatPageParts/ChatComposer.jsx";
import "./ChatPageParts/ChatIDUserDataStoreRefView.jsx";
let useLicenseKey3 = LocalState("useLicenseKey");
import "./ChatPageParts/CustomLicenseBuyDialogView.jsx";
import "./ChatPageParts/CustomLicenseReminderDialogView.jsx";
LocalState("useLicenseKey");
import { createDataModeSelectionIcon } from "./ChatPageParts/DataModeSelectionIcon.jsx";
let DataModeSelectionIcon = createDataModeSelectionIcon();
import "./ChatPageParts/DataModeSelection.jsx";
let useUserProfiles2 = LocalState("useUserProfiles");
import "./ChatPageParts/DecryptKeysDialog.jsx";
import { WorkspaceTabSkeletonView } from "./ChatPageParts/WorkspaceTabSkeletonView.jsx";
let NEXT_PUBLIC_NEWSLETTER_CLOUDFLARE_TURNSTILE_SITE_KEY =
  SharedEnvironment.sharedEnv
    .NEXT_PUBLIC_NEWSLETTER_CLOUDFLARE_TURNSTILE_SITE_KEY;
import "./ChatPageParts/OnVerifyRefreshKeyView.jsx";
import "./ChatPageParts/ExitIntentDialogView.jsx";
import "./ChatPageParts/FeedbackSupportItemView.jsx";
let usePluginsFilled = LocalState("usePluginsFilled");
let useUserPluginSettings2 = LocalState("useUserPluginSettings");
let useEnabledPluginsMap3 = LocalState("useEnabledPluginsMap");
import "./ChatPageParts/InitializeDefaultPlugins.jsx";
let useExampleFilled = LocalState("useExampleFilled");
let useFolderList2 = LocalState("useFolderList");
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
let useFolderList3 = LocalState("useFolderList");
let useKeyboardShortcuts7 = LocalState("useKeyboardShortcuts");
let useDefaultModel2 = LocalState("useDefaultModel");
let useDefaultSystemMessage2 = LocalState("useDefaultSystemMessage");
let useStreaming2 = LocalState("useStreaming");
let useAutomaticTitle2 = LocalState("useAutomaticTitle");
let useSuggestKeywords = LocalState("useSuggestKeywords");
let useSearchEngine2 = LocalState("useSearchEngine");
let useUserProfiles3 = LocalState("useUserProfiles");
let useCustomModels3 = LocalState("useCustomModels");
let useHiddenButtons2 = LocalState("useHiddenButtons");
let useActionButtonsLabel = LocalState("useActionButtonsLabel");
let useCustomSearchEngineID = LocalState("useCustomSearchEngineID");
let useCustomSearchAPIKey = LocalState("useCustomSearchAPIKey");
let useUserPluginSettings3 = LocalState("useUserPluginSettings");
let usePluginPresets2 = LocalState("usePluginPresets");
let useCharacterSettings3 = LocalState("useCharacterSettings");
let usePromptSettings2 = LocalState("usePromptSettings");
let useUserInstalledModelIDs = LocalState("useUserInstalledModelIDs");
import "./ChatPageParts/ImportDataDialog.jsx";
let useKeyboardShortcuts8 = LocalState("useKeyboardShortcuts");
let useSavedSidebarOpen = LocalState("usedSavedSidebarOpen");
let useSavedSidebarWidth = LocalState("useSavedSidebarWidth");
import "./ChatPageParts/Navigation.jsx";
import "./ChatPageParts/MacAppDialogView.jsx";
import "./ChatPageParts/ChatFolder.jsx";
import { createSidebarChatItem } from "./ChatPageParts/SidebarChatItem.jsx";
let SidebarChatItem = createSidebarChatItem();
import "./ChatPageParts/SetFolderOpenStateSetFolderListView.jsx";
import "./ChatPageParts/FolderRenderHeaderView.jsx";
let c$ = LocalState("useChatUniqeTags");
import "./ChatPageParts/ChatTagsDialogView.jsx";
let useUserProfiles4 = LocalState("useUserProfiles");
import "./ChatPageParts/UserProfileImageView.jsx";
import "./ChatPageParts/DataCustomHandlePositionView.jsx";
var ChatStorageSection2 = ChatStorageSection2Import;
let useDismissedUpgradeOfferPromotionIDs = LocalState(
  "useDismissedUpgradeOfferPromotionIDs",
);
import "./ChatPageParts/UpgradeOfferBadgeView.jsx";
let useSentFirstMessage = LocalState("useSentFirstMessage");
let useDismissedOnboarding = LocalState("useDismissedOnboarding");
import "./ChatPageParts/OnboardingChecklist.jsx";
import "./ChatPageParts/ApiKeysUnlockButtonView.jsx";
import "./ChatPageParts/handleEnabled.jsx";
import "./ChatPageParts/IconIconPositionView.jsx";
let useChatUniqeTags = LocalState("useChatUniqeTags");
let chatSortOptions = [
  {
    id: SORT_RECENT_FIRST,
    name: {
      id: "XjIdIw",
    },
  },
  {
    id: text3,
    name: {
      id: "RDPWcT",
    },
  },
  {
    id: text4,
    name: {
      id: "mZ8cE_",
    },
  },
  {
    id: text5,
    name: {
      id: "MUnptd",
    },
  },
];
import "./ChatPageParts/ChatFilterSort.jsx";
import "./ChatPageParts/FolderDeleteDialogView.jsx";
import "./ChatPageParts/FolderSelectDialogView.jsx";
let useLastRemindedUnsyncedChats = LocalState("useLastRemindedUnsyncedChats");
import "./ChatPageParts/RemindUnsyncedChatsReviewButtonView.jsx";
let useFolderList4 = LocalState("useFolderList");
let useSidebarColorHue = LocalState("useSidebarColorHue");
let useDeletedFolderIDs = LocalState("useDeletedFolderIDs");
let useCompactSidebarLine = LocalState("useCompactSidebarLine");
let useSelectedChatSortOption = LocalState("useSelectedChatSortOption");
let useFolderCategoryExpanded = LocalState("useFolderCategoryExpanded");
let useSavedFolderOpenState = LocalState("useSavedFolderOpenState");
import { createChatSidebar } from "./ChatPageParts/ChatSidebar.jsx";
let ChatSidebar = createChatSidebar();
import "./ChatPageParts/FirstSyncScreenView.jsx";
import "./ChatPageParts/AdminSessionExpiredDialogView.jsx";
import "./ChatPageParts/AdminAuthDialog.jsx";
let useEnabledPluginsMap4 = LocalState("useEnabledPluginsMap");
import "./ChatPageParts/PluginsDialogView.jsx";
import "./ChatPageParts/AgentSelector.jsx";
let useSyncSettingsEnabledMap2 = LocalState("useSyncSettingsEnabledMap");
let useMemorySettings2 = LocalState("useMemorySettings");
import "./ChatPageParts/ProjectSettings.jsx";
let useFolderList5 = LocalState("useFolderList");
import "./ChatPageParts/ProjectSettingsDialogView.jsx";
let useReferralModalState = LocalState("useReferralModalState");
import "./ChatPageParts/ReferralDialog.jsx";
import "./ChatPageParts/CloudUserIDHasSentFirstMessageView.jsx";
let useRemindBackupDone = LocalState("useRemindBackupDone");
let useLastReminded = LocalState("useLastReminded");
import "./ChatPageParts/BackupReminder.jsx";
import "./ChatPageParts/LicenseReminderDialogView.jsx";
LocalState("useLicenseKey");
import "./ChatPageParts/ShareAgent.jsx";
var SiteLocaleAndPathUtilitiesApi = SiteLocaleAndPathUtilitiesApiImport;
import "./ChatPageParts/PageMetadata.jsx";
let useSidebarColorHue2 = LocalState("useSidebarColorHue");
import "./ChatPageParts/SidebarColorDialogView.jsx";
let useLastDismissedSyncErrorAt = LocalState("useLastDismissedSyncErrorAt");
import "./ChatPageParts/SyncErrorDialogView.jsx";
let useInstallMobileTipDismissed = LocalState("useInstallMobileTipDismissed");
import "./ChatPageParts/MobileAppTipDismissButtonView.jsx";
let useUserProfiles5 = LocalState("useUserProfiles");
import "./ChatPageParts/ProfileSettings.jsx";
import "./ChatPageParts/WorkspaceChangelogUpdateLinkView.jsx";
import "./ChatPageParts/VisibleView.jsx";
import "./ChatPageParts/WorkspaceUpdates.jsx";
let text6 = `${CHANGELOG_URL}feed.json`;
let map2 = new Map();
let callback7 = ({ feedURL, fetchFeed }) => {
  if (!map2.has(feedURL)) {
    let value = fetchFeed(feedURL).catch((error) => {
      map2.get(feedURL) === value && map2.delete(feedURL);
      throw error;
    });
    map2.set(feedURL, value);
  }
  return map2.get(feedURL);
};
let callback8 = async () => ({
  ...(await callback7({
    feedURL: text6,
    fetchFeed: callback6,
  })),
  isFallback: false,
});
let fetchChangelogFeed = async ({ locale } = {}) => {
  let options3Entry,
    value =
      ((options3Entry = options3[locale] || locale),
      SiteLocaleAndPathUtilities.PREFIXED_SITE_LOCALES.includes(options3Entry)
        ? options3Entry
        : null);
  if (!value) return callback8();
  try {
    return {
      ...(await callback7({
        feedURL: `${CHANGELOG_URL}feed.${value}.json`,
        fetchFeed: helper,
      })),
      isFallback: false,
    };
  } catch {
    return {
      ...(await callback8()),
      isFallback: true,
    };
  }
};
import "./ChatPageParts/ChangelogButton.jsx";
import "./ChatPageParts/LicenseUserUpgradeButtonView.jsx";
import "./ChatPageParts/SystemThemeIcon.jsx";
import { createLocaleFlags } from "./ChatPageParts/localeFlags.jsx";
let localeFlags = createLocaleFlags();
function getLocaleFlag(value) {
  return localeFlags[value] || null;
}
function LocaleView({ locale, size = "medium", className }) {
  let _Viewa4 = getLocaleFlag(locale);
  return _Viewa4 ? (
    <_Viewa4
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMidYMid slice"
      className={joinClassNames(
        "block aspect-[3/2] h-auto shrink-0 rounded-sm outline outline-1 -outline-offset-1 outline-black/15",
        options4[size],
        className,
      )}
    />
  ) : null;
}
import "./ChatPageParts/LanguageOptionView.jsx";
let localeNativeNames = Object.fromEntries(
  SupportedLocaleCatalog.map(({ locale, nativeName }) => [locale, nativeName]),
);
import "./ChatPageParts/LanguageButtonView.jsx";
import "./ChatPageParts/UserPanel.jsx";
import "./ChatPageParts/WorkspaceProfileButtonView.jsx";
import "./ChatPageParts/WorkspaceBar.jsx";
var jsCookie = (function e(record, record2) {
  function callback10(text, value, value2) {
    if (!(typeof document > "u")) {
      "number" == typeof (value2 = callback9({}, record2, value2)).expires &&
        (value2.expires = new Date(Date.now() + 864e5 * value2.expires));
      value2.expires && (value2.expires = value2.expires.toUTCString());
      text = encodeURIComponent(text)
        .replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent)
        .replace(/[()]/g, escape);
      var text7 = "";
      for (var key in value2)
        if (value2[key]) {
          text7 += "; " + key;
          true !== value2[key] && (text7 += "=" + value2[key].split(";")[0]);
        }
      return (document.cookie = text + "=" + record.write(value, text) + text7);
    }
  }
  return Object.create(
    {
      set: callback10,
      get: function (value) {
        if (!(typeof document > "u" || (arguments.length && !value))) {
          for (
            var index = document.cookie ? document.cookie.split("; ") : [],
              index2 = {},
              index3 = 0;
            index3 < index.length;
            index3++
          ) {
            var parts = index[index3].split("="),
              joined = parts.slice(1).join("=");
            try {
              var decodeURIComponentResult = decodeURIComponent(parts[0]);
              index2[decodeURIComponentResult] = record.read(
                joined,
                decodeURIComponentResult,
              );
              if (value === decodeURIComponentResult) break;
            } catch {}
          }
          return value ? index2[value] : index2;
        }
      },
      remove: function (text, value) {
        callback10(
          text,
          "",
          callback9({}, value, {
            expires: -1,
          }),
        );
      },
      withAttributes: function (value) {
        return e(this.converter, callback9({}, this.attributes, value));
      },
      withConverter: function (value) {
        return e(callback9({}, this.converter, value), this.attributes);
      },
    },
    {
      attributes: {
        value: Object.freeze(record2),
      },
      converter: {
        value: Object.freeze(record),
      },
    },
  );
})(
  {
    read: function (text) {
      '"' === text[0] && (text = text.slice(1, -1));
      return text.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
    },
    write: function (text) {
      return encodeURIComponent(text).replace(
        /%(2[346BF]|3[AC-F]|40|5[BDE]|60|7[BCD])/g,
        decodeURIComponent,
      );
    },
  },
  {
    path: "/",
  },
);
var defineProperty = Object.defineProperty;
var defineProperties = Object.defineProperties;
var getOwnPropertyDescriptors = Object.getOwnPropertyDescriptors;
var getOwnPropertySymbols = Object.getOwnPropertySymbols;
var hasOwnProperty = Object.prototype.hasOwnProperty;
var propertyIsEnumerable = Object.prototype.propertyIsEnumerable;
var callback12 = (value, value2, value3) =>
  value2 in value
    ? defineProperty(value, value2, {
        enumerable: true,
        configurable: true,
        writable: true,
        value: value3,
      })
    : (value[value2] = value3);
var spreadValues = (value, value2) => {
  for (var key in value2 || (value2 = {}))
    hasOwnProperty.call(value2, key) && callback12(value, key, value2[key]);
  if (getOwnPropertySymbols)
    for (var key of getOwnPropertySymbols(value2))
      propertyIsEnumerable.call(value2, key) &&
        callback12(value, key, value2[key]);
  return value;
};
var EventEmitterAdapterApi = EventEmitterAdapterApiImport;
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
            "function" == typeof callback2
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
var ToolboxSection4 = ToolboxSection4Import;
let useLastRemindedUnsyncedChats2 = LocalState("useLastRemindedUnsyncedChats");
import "./ChatPageParts/UnsyncedChatsDialog.jsx";
import "./ChatPageParts/ModelComparisonDemo.jsx";
import "./ChatPageParts/MarketingLanguageSwitcherView.jsx";
let iconEntries = [
  {
    icon: function ({
      className = "",
      width = "18px",
      height = "18px",
      ...rest
    }) {
      return (
        <svg
          className={className}
          width={width}
          height={height}
          viewBox="0 0 18 18"
          xmlns="http://www.w3.org/2000/svg"
          {...rest}
        >
          <g
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
            stroke="currentColor"
          >
            <path d="M3.145,6.2l5.25-3.99c.358-.272,.853-.272,1.21,0l5.25,3.99c.249,.189,.395,.484,.395,.796v7.254c0,1.105-.895,2-2,2H4.75c-1.105,0-2-.895-2-2V6.996c0-.313,.146-.607,.395-.796Z" />
            <line x1="5.75" y1="13.25" x2="12.25" y2="13.25" />
          </g>
        </svg>
      );
    },
    name: "TypingMind for Teams",
    nameMsg: {
      id: "qKkQ0P",
    },
    link: "https://custom.typingmind.com",
  },
  {
    icon: UserOutlineIcon,
    name: "TypingMind for Individuals",
    nameMsg: {
      id: "4N0C0J",
    },
    link: "/",
  },
];
import { createTeamExamples } from "./ChatPageParts/teamExamples.jsx";
let teamExamples = createTeamExamples();
import { createIndustryExamples } from "./ChatPageParts/industryExamples.jsx";
let industryExamples = createIndustryExamples();
Account_WidthHeightView8;
let footerBlogLinks = [
  {
    name: "Blog",
    nameMsg: {
      id: "astDB-",
    },
    link: "/blog",
    icon: NewspaperIcon,
  },
  {
    name: "Changelog",
    nameMsg: {
      id: "CWe7wB",
    },
    link: "https://typingmind.com/changelog",
    newTab: true,
    icon: ScrollIcon,
  },
  {
    name: "Documents",
    nameMsg: {
      id: "E_muDO",
    },
    link: "https://docs.typingmind.com/",
    icon: DocumentIcon,
  },
  {
    name: "MCP Directory",
    nameMsg: {
      id: "9ipU48",
    },
    link: "/mcp",
    icon: DisconnectedPlugIcon,
  },
  {
    name: "Skills Directory",
    nameMsg: {
      id: "8RFK9d",
    },
    link: "/skills",
    icon: MagicWandIcon,
  },
  {
    name: "Self-Hosted AI Models",
    nameMsg: {
      id: "WGghZo",
    },
    link: "/self-hosted-ai",
    icon: ChipIcon,
  },
];
import { createGuideLinks } from "./ChatPageParts/guideLinks.jsx";
let guideLinks = createGuideLinks();
let socialLinks = [
  {
    name: "Twitter",
    link: "https://twitter.com/TypingMindApp",
    icon: XSocialIcon,
  },
  {
    name: "LinkedIn",
    link: "https://www.linkedin.com/company/typingmind",
    icon: LinkedInIcon,
  },
  {
    name: "YouTube",
    link: "https://www.youtube.com/@TypingMind",
    icon: YouTubeIcon,
  },
  {
    name: "Facebook",
    link: "https://www.facebook.com/typingmind",
    icon: FacebookIcon,
  },
];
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
let useReviewMetrics = LocalState("useReviewMetrics");
import "./ChatPageParts/ReviewWidget.jsx";
import "./ChatPageParts/ShareFineTuneCopyButtonView.jsx";
import "./ChatPageParts/TextShareCopyButtonView.jsx";
import "./ChatPageParts/handleMessagesIsHiddenToolCall.jsx";
import "./ChatPageParts/CloudShare.jsx";
let useUserProfiles6 = LocalState("useUserProfiles");
let LazyShareChatHtml = (0, NextDynamic.default)(
  () =>
    import("./chat/ShareChatHtml.jsx").then(
      (result) => result.ShareChatHtmlApi,
    ),
  {
    loadableGenerated: {
      modules: [383293],
    },
    loading: DynamicImportReloadButtonView,
  },
);
import "./ChatPageParts/ShareChatLink.jsx";
import "./ChatPageParts/LandingHero.jsx";
import "./ChatPageParts/UnsupportedBrowserDialogView.jsx";
import "./ChatPageParts/PurchaseConfirmation.jsx";
let LazyAgents = (0, NextDynamic.default)(
  () => import("./Agents.jsx").then((result) => result.AgentsApi),
  {
    loadableGenerated: {
      modules: [843853],
    },
    loading: (value) => <WorkspaceTabSkeletonView {...value} tab="agents" />,
  },
);
let LazyModels = (0, NextDynamic.default)(
  () => import("./Models.jsx").then((result) => result.ModelsApi),
  {
    loadableGenerated: {
      modules: [160591],
    },
    loading: (value) => <WorkspaceTabSkeletonView {...value} tab="models" />,
  },
);
let LazyPlugins = (0, NextDynamic.default)(
  () => import("./Plugins.jsx").then((result) => result.PluginsApi),
  {
    loadableGenerated: {
      modules: [729081],
    },
    loading: (value) => <WorkspaceTabSkeletonView {...value} tab="plugins" />,
  },
);
let LazyFiles = (0, NextDynamic.default)(
  () => import("./Files.jsx").then((result) => result.FilesApi),
  {
    loadableGenerated: {
      modules: [532953],
    },
    loading: (value) => <WorkspaceTabSkeletonView {...value} tab="files" />,
  },
);
let LazyMemories = (0, NextDynamic.default)(
  () => import("./Memories.jsx").then((result) => result.MemoriesApi),
  {
    loadableGenerated: {
      modules: [891765],
    },
    loading: (value) => <WorkspaceTabSkeletonView {...value} tab="memories" />,
  },
);
let LazyTeams = (0, NextDynamic.default)(
  () => import("./Teams.jsx").then((result) => result.TeamsApi),
  {
    loadableGenerated: {
      modules: [103047],
    },
    loading: (value) => <WorkspaceTabSkeletonView {...value} tab="teams" />,
  },
);
let LazyTestPanel = (0, NextDynamic.default)(
  () => import("./TestPanel.jsx").then((result) => result.TestPanelApi),
  {
    loadableGenerated: {
      modules: [269022],
    },
    loading: (value) => <WorkspaceTabSkeletonView {...value} tab="test" />,
  },
);
let LazySettingsPanel = (0, NextDynamic.default)(
  () => import("./SettingsPanel.jsx").then((result) => result.SettingsPanelApi),
  {
    loadableGenerated: {
      modules: [147615],
    },
    loading: (value) => <WorkspaceTabSkeletonView {...value} tab="settings" />,
  },
);
let LazySettings = (0, NextDynamic.default)(
  () => import("./Settings.jsx").then((result) => result.SettingsApi),
  {
    loadableGenerated: {
      modules: [642877],
    },
    loading: (value) => <WorkspaceTabSkeletonView {...value} tab="prompts" />,
  },
);
let useLicenseKey4 = LocalState("useLicenseKey");
let useDeletedChatIDs = LocalState("useDeletedChatIDs");
let useDeletedMemoryIDs = LocalState("useDeletedMemoryIDs");
let useLastVerifiedToken = LocalState("useLastVerifiedToken");
let useEnabledPluginsMap5 = LocalState("useEnabledPluginsMap");
let useActivatePlugins2 = LocalState("useActivatePlugins");
let useChatUniqeTags2 = LocalState("useChatUniqeTags");
let useLastOpenedChatID = LocalState("useLastOpenedChatID");
let useReopenPreviousChat = LocalState("useReopenPreviousChat");
let useExtensionURLs = LocalState("useExtensionURLs");
let useAutoArchiveOldChats = LocalState("useAutoArchiveOldChats");
let useAutoDeleteArchivedChats = LocalState("useAutoDeleteArchivedChats");
let useRemindBackupDone2 = LocalState("useRemindBackupDone");
let useSyncInitiatedOnDevice = LocalState("useSyncInitiatedOnDevice");
let useSentFirstMessage2 = LocalState("useSentFirstMessage");
let p$ = LocalState("useSidebarColorHue");
let useResetOpenAIProxyAt = LocalState("useResetOpenAIProxyAt");
let useCurrentCompletionEndpoint = LocalState("useCurrentCompletionEndpoint");
import { ChatWorkspace } from "./ChatPageParts/ChatWorkspace.jsx";
import { PublicChatGate } from "./ChatPageParts/PublicChatGate.jsx";
import "./components/layout/Row.jsx";
import "./components/buttons/MultiResponseReplyButton.jsx";
import "./components/buttons/DynamicImportReloadButton.jsx";
import "./components/buttons/ClearOutputSettingsButton.jsx";
import "./components/media/BrandBanner.jsx";
import "./components/media/BrandIcon.jsx";
import "./components/layout/BrandName.jsx";
import "./components/layout/BrandTagline.jsx";
import "./components/layout/NavSecuritySection.jsx";
import "./components/text/Headings.jsx";
import "./components/buttons/PrimaryButtons.jsx";
import "./components/layout/NewVersionAlert.jsx";
import "./components/text/Text.jsx";
import "./components/buttons/DarkModeButton.jsx";
import "./components/buttons/MenuButtons.jsx";
import "./components/links/FeedbackLink.jsx";
import "./components/buttons/WorkspaceQuickSyncButton.jsx";
import "./components/buttons/ShareChatCloseButton.jsx";
import { items2 } from "./ChatPageParts/data/items2.jsx";
import { CommentAlertIcon } from "./ChatPageParts/icons/CommentAlertIcon.jsx";
import { DynamicImportReloadButtonView } from "./ChatPageParts/views/DynamicImportReloadButtonView.jsx";
import {
  SORT_RECENT_FIRST,
  text3,
  text4,
  text5,
} from "./ChatPageParts/helpers/sortChatsBySelectedOption.jsx";
import {
  CHANGELOG_URL,
  callback6,
  helper,
} from "./ChatPageParts/helpers/helper.jsx";
import { options3 } from "./ChatPageParts/data/options3.jsx";
import { options4 } from "./ChatPageParts/data/options4.jsx";
import { callback9 } from "./ChatPageParts/helpers/callback9.jsx";
import { NewspaperIcon } from "./ChatPageParts/icons/NewspaperIcon.jsx";
import { text8 } from "./ChatPageParts/data/text8.jsx";
import { items5 } from "./ChatPageParts/data/items5.jsx";
export { ReloadAfterDelay } from "./ChatPageParts/views/ReloadAfterDelay.jsx";
export { TipSlot } from "./ChatPageParts/views/TipSlot.jsx";
export { BackupSyncDialogView } from "./ChatPageParts/views/BackupSyncDialogView.jsx";
export { pricingLocaleMap } from "./ChatPageParts/data/pricingLocaleMap.jsx";
export { RatingView } from "./ChatPageParts/views/RatingView.jsx";
export { reviewRatings } from "./ChatPageParts/data/reviewRatings.jsx";
export { MirroredView } from "./ChatPageParts/views/MirroredView.jsx";
export { PercentView } from "./ChatPageParts/views/PercentView.jsx";
export { NameAltView } from "./ChatPageParts/views/NameAltView.jsx";
export { messageFWsBTs } from "./ChatPageParts/data/messageFWsBTs.jsx";
export { testimonialSourceLogos } from "./ChatPageParts/data/testimonialSourceLogos.jsx";
export { testimonialBadgeSources } from "./ChatPageParts/data/testimonialBadgeSources.jsx";
export { testimonialSourceColorClasses } from "./ChatPageParts/data/testimonialSourceColorClasses.jsx";
export { WidthHeightView2 } from "./ChatPageParts/icons/WidthHeightView2.jsx";
export { WidthHeightView3 } from "./ChatPageParts/icons/WidthHeightView3.jsx";
export { KeyIcon } from "./ChatPageParts/icons/KeyIcon.jsx";
export { FillSecondaryfillView } from "./ChatPageParts/icons/FillSecondaryfillView.jsx";
export { AB_LANDING_CTA_KEY } from "./ChatPageParts/data/AB_LANDING_CTA_KEY.jsx";
export { AB_PRICING_TIERS_KEY } from "./ChatPageParts/data/AB_PRICING_TIERS_KEY.jsx";
export { readStoredAbVariant } from "./ChatPageParts/helpers/readStoredAbVariant.jsx";
export { getOrAssignAbVariant } from "./ChatPageParts/helpers/getOrAssignAbVariant.jsx";
export {
  PRICING_TOOLTIP_ID,
  PricingTooltip,
  renderFeatureDescription,
} from "./ChatPageParts/views/PricingTooltip.jsx";
export { licensePrice } from "./ChatPageParts/data/licensePrice.jsx";
export { discountPercentage } from "./ChatPageParts/helpers/discountPercentage.jsx";
export { licenseComparisonRows } from "./ChatPageParts/data/licenseComparisonRows.jsx";
export { paidLicensePlans } from "./ChatPageParts/data/paidLicensePlans.jsx";
export { messageAskSmK } from "./ChatPageParts/data/messageAskSmK.jsx";
export { LicenseGuarantees } from "./ChatPageParts/views/LicenseGuarantees.jsx";
export {
  BuyLicenseDialogView,
  DescriptionIntroView,
} from "./ChatPageParts/views/DescriptionIntroView.jsx";
export { tW } from "./ChatPageParts/helpers/tW.jsx";
export { BraveSearchIcon } from "./ChatPageParts/icons/BraveSearchIcon.jsx";
export { WidthHeightView5 } from "./ChatPageParts/icons/WidthHeightView5.jsx";
export { FillSecondaryfillView2 } from "./ChatPageParts/icons/FillSecondaryfillView2.jsx";
export { SpeakerWavesIcon } from "./ChatPageParts/icons/SpeakerWavesIcon.jsx";
export { smallLabelClasses } from "./ChatPageParts/data/smallLabelClasses.jsx";
export { iconButtonClasses } from "./ChatPageParts/data/iconButtonClasses.jsx";
export { ImageIcon } from "./ChatPageParts/icons/ImageIcon.jsx";
export { joinClassNames2 } from "./ChatPageParts/helpers/joinClassNames2.jsx";
export { InputQueueView } from "./ChatPageParts/views/InputQueueView.jsx";
export { AnimatedEllipsis } from "./ChatPageParts/views/AnimatedEllipsis.jsx";
export { AssistantTypingIcon } from "./ChatPageParts/icons/AssistantTypingIcon.jsx";
export { FillSecondaryfillView3 } from "./ChatPageParts/icons/FillSecondaryfillView3.jsx";
export { NarrowResponseIcon } from "./ChatPageParts/icons/NarrowResponseIcon.jsx";
export { WidenResponseIcon } from "./ChatPageParts/icons/WidenResponseIcon.jsx";
export { PromptView } from "./ChatPageParts/views/PromptView.jsx";
export { MultiResponseReplyButtonView } from "./ChatPageParts/views/MultiResponseReplyButtonView.jsx";
export { messageFWsBTs2 } from "./ChatPageParts/data/messageFWsBTs2.jsx";
export { LoginOauthButtonView } from "./ChatPageParts/views/LoginOauthButtonView.jsx";
export { TRUST_CONNECTION_EXPIRED_ERRORS } from "./ChatPageParts/data/TRUST_CONNECTION_EXPIRED_ERRORS.jsx";
export { handlePathBody } from "./ChatPageParts/helpers/handlePathBody.jsx";
export { MFA_EXPIRED_ERRORS } from "./ChatPageParts/data/MFA_EXPIRED_ERRORS.jsx";
export { loginFailedMessage } from "./ChatPageParts/data/loginFailedMessage.jsx";
export { GOOGLE_LOGIN_ERROR_PARAM } from "./ChatPageParts/data/GOOGLE_LOGIN_ERROR_PARAM.jsx";
export { genericErrorMessage } from "./ChatPageParts/data/genericErrorMessage.jsx";
export { getLoginErrorMessage } from "./ChatPageParts/helpers/getLoginErrorMessage.jsx";
export { isUserCancelledError } from "./ChatPageParts/helpers/isUserCancelledError.jsx";
export {
  ExclamationIcon,
  SuspendedOrganization,
} from "./ChatPageParts/views/SuspendedOrganization.jsx";
export { organizationLoginFailedMessage } from "./ChatPageParts/data/organizationLoginFailedMessage.jsx";
export { CONNECTION_TRUST_DESTINATION_KEY } from "./ChatPageParts/data/CONNECTION_TRUST_DESTINATION_KEY.jsx";
export { keyCodeToKey } from "./ChatPageParts/data/keyCodeToKey.jsx";
export { InfoIcon } from "./ChatPageParts/icons/InfoIcon.jsx";
export { CommentAlertIcon } from "./ChatPageParts/icons/CommentAlertIcon.jsx";
export { ChatVerifiedIcon } from "./ChatPageParts/icons/ChatVerifiedIcon.jsx";
export { PinIcon } from "./ChatPageParts/icons/PinIcon.jsx";
export { messageActionLabels } from "./ChatPageParts/data/messageActionLabels.jsx";
export { PlatformShortcut } from "./ChatPageParts/views/PlatformShortcut.jsx";
export { EMPTY_PINNED_MESSAGES } from "./ChatPageParts/data/EMPTY_PINNED_MESSAGES.jsx";
export { emptyEstimatedCost } from "./ChatPageParts/data/emptyEstimatedCost.jsx";
export { DuckDuckGoSearchIcon } from "./ChatPageParts/icons/DuckDuckGoSearchIcon.jsx";
export { AlignView } from "./ChatPageParts/views/AlignView.jsx";
export { ResultView } from "./ChatPageParts/views/ResultView.jsx";
export { dynamicContextSourceLabels } from "./ChatPageParts/data/dynamicContextSourceLabels.jsx";
export { DynamicImportReloadButtonView } from "./ChatPageParts/views/DynamicImportReloadButtonView.jsx";
export { joinClassNames3 } from "./ChatPageParts/helpers/joinClassNames3.jsx";
export { GoogleSearchIcon } from "./ChatPageParts/icons/GoogleSearchIcon.jsx";
export { formatTokenCount } from "./ChatPageParts/helpers/formatTokenCount.jsx";
export { ClearOutputSettingsButtonView } from "./ChatPageParts/views/ClearOutputSettingsButtonView.jsx";
export { FolderOpenIcon } from "./ChatPageParts/icons/FolderOpenIcon.jsx";
export { DescriptionActiveView } from "./ChatPageParts/views/DescriptionActiveView.jsx";
export { messageFWsBTs3 } from "./ChatPageParts/data/messageFWsBTs3.jsx";
export { FillSecondaryfillView4 } from "./ChatPageParts/icons/FillSecondaryfillView4.jsx";
export { closestKatexElement } from "./ChatPageParts/helpers/closestKatexElement.jsx";
export {
  FillSecondaryfillView5,
  CountIconView,
} from "./ChatPageParts/views/CountIconView.jsx";
export { thinkingEffortOptions } from "./ChatPageParts/data/thinkingEffortOptions.jsx";
export { WebSearchSourcesDialogView } from "./ChatPageParts/views/WebSearchSourcesDialogView.jsx";
export { hasRoomForSidePanel } from "./ChatPageParts/helpers/hasRoomForSidePanel.jsx";
export { MirrorInRtlWidthView } from "./ChatPageParts/icons/MirrorInRtlWidthView.jsx";
export { FillSecondaryfillView6 } from "./ChatPageParts/icons/FillSecondaryfillView6.jsx";
export { PencilFilledIcon } from "./ChatPageParts/icons/PencilFilledIcon.jsx";
export { handleMessagesMessageUUID } from "./ChatPageParts/helpers/handleMessagesMessageUUID.jsx";
export { replaceFirstTextPart } from "./ChatPageParts/helpers/replaceFirstTextPart.jsx";
export { DocumentExportIcon } from "./ChatPageParts/icons/DocumentExportIcon.jsx";
export { ModelPickerSearchInputView } from "./ChatPageParts/views/ModelPickerSearchInputView.jsx";
export { EMPTY_MODEL_IDS } from "./ChatPageParts/data/EMPTY_MODEL_IDS.jsx";
export { getPresetPlugins } from "./ChatPageParts/helpers/getPresetPlugins.jsx";
export { getEnabledPlugins } from "./ChatPageParts/helpers/getEnabledPlugins.jsx";
export { handleEnabledPluginsMapPluginIDs } from "./ChatPageParts/helpers/handleEnabledPluginsMapPluginIDs.jsx";
export { WidthHeightView16 } from "./ChatPageParts/icons/WidthHeightView16.jsx";
export { joinClassNames4 } from "./ChatPageParts/helpers/joinClassNames4.jsx";
export { messageX2knav } from "./ChatPageParts/data/messageX2knav.jsx";
export {
  getTextOrContent,
  getAttachmentFiles,
  mergeIntoMessageField,
} from "./ChatPageParts/helpers/mergeIntoMessageField.jsx";
export { composerActionButtonClasses } from "./ChatPageParts/data/composerActionButtonClasses.jsx";
export { skeletonBlockClasses } from "./ChatPageParts/data/skeletonBlockClasses.jsx";
export { feedbackSupportItems } from "./ChatPageParts/data/feedbackSupportItems.jsx";
export { CustomBrandSectionContainerView } from "./ChatPageParts/views/CustomBrandSectionContainerView.jsx";
export { messageM9_tAq } from "./ChatPageParts/data/messageM9_tAq.jsx";
export { ChatSearchIcon } from "./ChatPageParts/icons/ChatSearchIcon.jsx";
export { messageFWsBTs4 } from "./ChatPageParts/data/messageFWsBTs4.jsx";
export { isEmptyImportData } from "./ChatPageParts/helpers/isEmptyImportData.jsx";
export { IMPORT_STEP_PREPARING } from "./ChatPageParts/data/IMPORT_STEP_PREPARING.jsx";
export { IMPORT_STEP_CONFIRM } from "./ChatPageParts/data/IMPORT_STEP_CONFIRM.jsx";
export { IMPORT_STEP_COMPLETED } from "./ChatPageParts/data/IMPORT_STEP_COMPLETED.jsx";
export { IMPORT_STEP_ERROR } from "./ChatPageParts/data/IMPORT_STEP_ERROR.jsx";
export { INSTALL_SKILL_PARAM } from "./ChatPageParts/data/INSTALL_SKILL_PARAM.jsx";
export { parseGithubSkillUrl } from "./ChatPageParts/helpers/parseGithubSkillUrl.jsx";
export {
  PENDING_INSTALL_SKILL_URL_KEY,
  setPendingInstallSkillUrl,
} from "./ChatPageParts/helpers/setPendingInstallSkillUrl.jsx";
export { KbWelcomeDialogView } from "./ChatPageParts/views/KbWelcomeDialogView.jsx";
export { joinClassNamesAlias } from "./ChatPageParts/helpers/joinClassNamesAlias.jsx";
export { folderCollisionDetection } from "./ChatPageParts/helpers/folderCollisionDetection.jsx";
export { normalizeFolderOrder } from "./ChatPageParts/helpers/normalizeFolderOrder.jsx";
export { FolderPlusIcon } from "./ChatPageParts/icons/FolderPlusIcon.jsx";
export { FolderMoveIcon } from "./ChatPageParts/icons/FolderMoveIcon.jsx";
export { DepthView } from "./ChatPageParts/views/DepthView.jsx";
export { DataView } from "./ChatPageParts/views/DataView.jsx";
export { GemIcon } from "./ChatPageParts/icons/GemIcon.jsx";
export { joinClassNames5 } from "./ChatPageParts/helpers/joinClassNames5.jsx";
export { NavSecuritySectionView } from "./ChatPageParts/views/NavSecuritySectionView.jsx";
export { FillSecondaryfillView7 } from "./ChatPageParts/icons/FillSecondaryfillView7.jsx";
export { FillSecondaryfillView8 } from "./ChatPageParts/icons/FillSecondaryfillView8.jsx";
export { WidthHeightView21 } from "./ChatPageParts/icons/WidthHeightView21.jsx";
export {
  SORT_RECENT_FIRST,
  sortChatsBySelectedOption,
} from "./ChatPageParts/helpers/sortChatsBySelectedOption.jsx";
export { chatFilterRowClasses } from "./ChatPageParts/data/chatFilterRowClasses.jsx";
export { chatFilterSectionHeaderClasses } from "./ChatPageParts/data/chatFilterSectionHeaderClasses.jsx";
export { chatFilterButtonClasses } from "./ChatPageParts/data/chatFilterButtonClasses.jsx";
export { FolderOptionIcon } from "./ChatPageParts/views/FolderOptionIcon.jsx";
export { SidebarThemeContainer } from "./ChatPageParts/views/SidebarThemeContainer.jsx";
export { getChatModelIds } from "./ChatPageParts/helpers/getChatModelIds.jsx";
export { joinClassNames6 } from "./ChatPageParts/helpers/joinClassNames6.jsx";
export { revokeBlobUrls } from "./ChatPageParts/helpers/revokeBlobUrls.jsx";
export { messageFWsBTs5 } from "./ChatPageParts/data/messageFWsBTs5.jsx";
export { guidePagePatterns } from "./ChatPageParts/data/guidePagePatterns.jsx";
export { DYNAMIC_ROUTE_SEGMENT_PATTERN } from "./ChatPageParts/data/DYNAMIC_ROUTE_SEGMENT_PATTERN.jsx";
export { splitRouteSegments } from "./ChatPageParts/helpers/splitRouteSegments.jsx";
export { SpeechSettingsDialogView } from "./ChatPageParts/views/SpeechSettingsDialogView.jsx";
export { ProfileLeafIcon } from "./ChatPageParts/icons/ProfileLeafIcon.jsx";
export { messageMLMCnb } from "./ChatPageParts/data/messageMLMCnb.jsx";
export { NewVersionAlertView } from "./ChatPageParts/views/NewVersionAlertView.jsx";
export { changelogLabelClasses } from "./ChatPageParts/data/changelogLabelClasses.jsx";
export { changelogLabelMessages } from "./ChatPageParts/data/changelogLabelMessages.jsx";
export { changelogSkeletonRows } from "./ChatPageParts/data/changelogSkeletonRows.jsx";
export { ArrowUpRightIcon } from "./ChatPageParts/icons/ArrowUpRightIcon.jsx";
export { NewspaperIcon } from "./ChatPageParts/icons/NewspaperIcon.jsx";
export { CHANGELOG_URL } from "./ChatPageParts/helpers/helper.jsx";
export { LAST_VERSION_DATE_KEY } from "./ChatPageParts/data/LAST_VERSION_DATE_KEY.jsx";
export { SyncStatusIndicator } from "./ChatPageParts/views/SyncStatusIndicator.jsx";
export { UserView } from "./ChatPageParts/views/UserView.jsx";
export { DarkModeButtonView } from "./ChatPageParts/views/DarkModeButtonView.jsx";
export { SendFeedbackButtonView } from "./ChatPageParts/views/SendFeedbackButtonView.jsx";
export { AdminSupportButtonView } from "./ChatPageParts/views/AdminSupportButtonView.jsx";
export { WorkspaceQuickSyncButtonView } from "./ChatPageParts/views/WorkspaceQuickSyncButtonView.jsx";
export { BlocksIcon } from "./ChatPageParts/icons/BlocksIcon.jsx";
export { MirrorInRtlWidthView2 } from "./ChatPageParts/icons/MirrorInRtlWidthView2.jsx";
export { ProcessorChipIcon } from "./ChatPageParts/icons/ProcessorChipIcon.jsx";
export { FillSecondaryfillView9 } from "./ChatPageParts/icons/FillSecondaryfillView9.jsx";
export { UserGroupIcon } from "./ChatPageParts/icons/UserGroupIcon.jsx";
export { workspaceTabTextOverrides } from "./ChatPageParts/data/workspaceTabTextOverrides.jsx";
export {
  isMobileDevice,
  isDesktopDevice,
  runContextualHandler,
} from "./ChatPageParts/helpers/runContextualHandler.jsx";
export {
  addActivityListeners,
  removeActivityListeners,
} from "./ChatPageParts/helpers/addActivityListeners.jsx";
export { createDebouncedTrigger } from "./ChatPageParts/helpers/createDebouncedTrigger.jsx";
export { exitIntentSettings } from "./ChatPageParts/data/exitIntentSettings.jsx";
export { toPositiveNumber } from "./ChatPageParts/helpers/toPositiveNumber.jsx";
export { languageSwitcherToneClasses } from "./ChatPageParts/data/languageSwitcherToneClasses.jsx";
export { dropdownAnchorClasses } from "./ChatPageParts/data/dropdownAnchorClasses.jsx";
export { footerToolLinks } from "./ChatPageParts/data/footerToolLinks.jsx";
export { footerCaseStudyLinks } from "./ChatPageParts/data/footerCaseStudyLinks.jsx";
export { footerCompanyLinks } from "./ChatPageParts/data/footerCompanyLinks.jsx";
export { footerLegalLinks } from "./ChatPageParts/data/footerLegalLinks.jsx";
export { LandingSpacer } from "./ChatPageParts/views/LandingSpacer.jsx";
export { DatabaseKeyIcon } from "./ChatPageParts/icons/DatabaseKeyIcon.jsx";
export { SparkleQuillIcon } from "./ChatPageParts/icons/SparkleQuillIcon.jsx";
export { DocumentBlockedIcon } from "./ChatPageParts/icons/DocumentBlockedIcon.jsx";
export { PasswordFieldIcon } from "./ChatPageParts/icons/PasswordFieldIcon.jsx";
export { DelayView } from "./ChatPageParts/views/DelayView.jsx";
export { GradientBackdrop } from "./ChatPageParts/views/GradientBackdrop.jsx";
export { ChatPageView } from "./ChatPageParts/views/ChatPageView.jsx";
export { ChatPageView2 } from "./ChatPageParts/views/ChatPageView2.jsx";
export { ChatPageView3 } from "./ChatPageParts/views/ChatPageView3.jsx";
export { landingCustomerLogos } from "./ChatPageParts/data/landingCustomerLogos.jsx";
export { LandingSectionSpacer } from "./ChatPageParts/views/LandingSectionSpacer.jsx";
export { FeatureGrid } from "./ChatPageParts/views/FeatureGrid.jsx";
export { ContentSectionClassNameTitleSectionClassNameView } from "./ChatPageParts/views/ContentSectionClassNameTitleSectionClassNameView.jsx";
export { XYView } from "./ChatPageParts/views/XYView.jsx";
export { DATA_URL_PATTERN } from "./ChatPageParts/data/DATA_URL_PATTERN.jsx";
export { TEXT_MIME_PATTERN } from "./ChatPageParts/data/TEXT_MIME_PATTERN.jsx";
export { PERCENT_ENCODED_BYTE_PATTERN } from "./ChatPageParts/data/PERCENT_ENCODED_BYTE_PATTERN.jsx";
export { PERCENT_ENCODED_SPLIT_PATTERN } from "./ChatPageParts/data/PERCENT_ENCODED_SPLIT_PATTERN.jsx";
export { messageFWsBTs6 } from "./ChatPageParts/data/messageFWsBTs6.jsx";
export { WidthHeightView33 } from "./ChatPageParts/icons/WidthHeightView33.jsx";
export { hiddenToolCallStates } from "./ChatPageParts/data/hiddenToolCallStates.jsx";
export { messageFWsBTs7 } from "./ChatPageParts/data/messageFWsBTs7.jsx";
export { ShareChatDialogView } from "./ChatPageParts/views/ShareChatDialogView.jsx";
export { landingHeroGradient } from "./ChatPageParts/data/landingHeroGradient.jsx";
export { landingBenefitMessages } from "./ChatPageParts/data/landingBenefitMessages.jsx";
export { ThankYouLicenseLinkNotFoundView } from "./ChatPageParts/views/ThankYouLicenseLinkNotFoundView.jsx";
export { messageUuSE9q } from "./ChatPageParts/data/messageUuSE9q.jsx";
export { sleep } from "./ChatPageParts/helpers/sleep.jsx";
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
      if (localStorage.getItem(text8)) return;
      for (let { name, expires } of items5) {
        let value = JsCookieJsCookie.get(name);
        value &&
          JsCookieJsCookie.set(name, value, {
            expires,
            sameSite: "lax",
            secure: true,
          });
      }
      localStorage.setItem(text8, "1");
    } catch {}
  })();
  removeUnusedOpenRouterImages();
}
export { ChatWorkspace, PublicChatGate };
export {
  useDontShowStorageLimitPopup,
  ChatUtilitiesApi,
  frequentlyAskedQuestions,
  useLicenseKey,
  initializePaddle,
  SharedEnvironmentApi,
  LoadingSpinnerApi,
  HandleAltView,
  useLicenseKey2,
  licensePlans,
  LocalizedLink,
  customerReviews,
  pricingSections,
  planFeatures,
  useNewBackgroundBadgeClosed,
  ChatRuntimeContextApi,
  useChatRightPanelWidth,
  Highlight,
  ToolboxSection6,
  useFinalizeResponseSettings,
  useWidenMultiResponse,
  useContentWidth,
  BuiltInPluginCatalogApi,
  ToolboxSection3,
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
  Dragging2,
  Dragging,
  LabeledToggleSwitchApi,
  useCustomModels,
  ChatStorageSection8,
  AttachmentContentBuildersApi,
  useFloatingToolbarPosition,
  useEnableFloatingToolbar,
  ChatUploadError,
  PresignedResourceFetchApi,
  useModelsSettings,
  ProviderCatalogApi,
  UsageLimitUtilitiesSection1,
  useFontSize,
  useContentWidth2,
  useCustomNumberMessagesToLoad,
  useProviderSettings,
  ConfettiExplosion,
  useKeyboardShortcuts4,
  compactMessageActions,
  useDismissedNewModelIDs,
  useModelPresets,
  UuidUtilitiesApi,
  useKeyboardShortcuts5,
  usePluginPresets,
  useEnabledPluginsMap,
  ChatUtilitiesSection1,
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
  SupportedLocaleCatalogApi,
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
  ChatStorageSection2,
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
  SiteLocaleAndPathUtilitiesApi,
  useSidebarColorHue2,
  useLastDismissedSyncErrorAt,
  useInstallMobileTipDismissed,
  useUserProfiles5,
  fetchChangelogFeed,
  LocaleView,
  localeNativeNames,
  getLocaleFlag,
  EventEmitterAdapterApi,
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
  defineProperties,
  spreadValues,
  getOwnPropertyDescriptors,
  jsCookie,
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
  ToolboxSection4,
  LocalizationApi,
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
