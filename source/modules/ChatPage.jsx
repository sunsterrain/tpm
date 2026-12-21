import { DisconnectedPlugIcon } from "./icons/DisconnectedPlugIcon.jsx";
import { DocumentIcon } from "./icons/DocumentIcon.jsx";
import { ScrollIcon } from "./icons/ScrollIcon.jsx";
import "./ui/SidebarIconButton.jsx";
import { UserOutlineIcon } from "./icons/UserOutlineIcon.jsx";
import { ShieldIcon } from "./icons/ShieldIcon.jsx";
import { SearchInput } from "./ui/SearchInput.jsx";
import { MountEffectHook } from "./ui/MountEffectHook.jsx";
import { ChevronUpIcon } from "./icons/ChevronUpIcon.jsx";
import { GridIcon } from "./icons/GridIcon.jsx";
import { ListLayoutIcon } from "./icons/ListLayoutIcon.jsx";
import { ThemedButton } from "./ui/ThemedButton.jsx";
import { ReplyIcon } from "./icons/ReplyIcon.jsx";
import { ChevronDownIcon } from "./icons/ChevronDownIcon.jsx";
import { CheckIcon } from "./icons/CheckIcon.jsx";
import { StarFilledIcon } from "./icons/StarFilledIcon.jsx";
import { LoadingSpinner } from "./icons/LoadingSpinner.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import "./LocaleCookie.jsx";
import { LocalizationApi as LocalizationApiImport } from "./Localization.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import * as PaddlePaddleJsImport from "@paddle/paddle-js";
import "@sentry/browser";
import * as React from "react";
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "./icons/LoadingSpinner.jsx";
import { AppDialog } from "./Dialog.jsx";
import { Account } from "./Account.jsx";
import { useSession } from "./Session.jsx";
import "./icons/ChevronLeftIcon.jsx";
import { LocalState } from "./LocalState.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "./ChatUtilities.jsx";
import {
  joinClassNames,
  getMessageText,
  keyboardShortcuts as ChatUtilities_keyboardShortcuts,
  isMacOS,
  messageActions,
  ChatUtilitiesView3,
  estimatePromptCostUSD,
  isChatFeatureEnabled,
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
import { Tooltip } from "react-tooltip";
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
import { trackVercelEvent } from "./Account.jsx";
import { ChatRuntimeContextApi as ChatRuntimeContextApiImport } from "./chat/ChatRuntimeContext.jsx";
import { useChatRuntimeContext } from "./chat/ChatRuntimeContext.jsx";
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
import {
  FINALIZE_RESPONSES_PROMPT,
  FOLLOW_APP_THEME,
} from "./state/ApplicationConstants.jsx";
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
import {
  ReactIconsStrokePack_O,
  MessageCheckIcon,
  MessagePauseIcon,
} from "./icons/ReactIconsStrokePack.jsx";
import "./icons/InfoCircleIcon.jsx";
import "./icons/TrashIcon.jsx";
import { DocumentUploadAndTextInput } from "./attachments/DocumentUploadAndTextInput.jsx";
import { BuiltInPluginCatalogApi as BuiltInPluginCatalogApiImport } from "./data/BuiltInPluginCatalog.jsx";
import JsCookieJsCookie from "js-cookie";
import { RefreshIcon } from "./ChatStorage.jsx";
import "./icons/CloseIcon.jsx";
import "./i18n/SnapshotErrorTranslations.jsx";
import { ToolboxSection3 as ToolboxSection3Import } from "./Toolbox.jsx";
import "./ui/StyledTextInput.jsx";
import { ERROR_NOTICE_CLASS } from "./ui/AccountFormStyles.jsx";
import "./account/MfaVerificationForm.jsx";
import * as SimplewebauthnBrowserImport from "@simplewebauthn/browser";
import "./ui/LabeledCheckbox.jsx";
import { useHostedUser } from "./account/HostedUserProvider.jsx";
import { MailIcon as Account_WidthHeightView8 } from "./Account.jsx";
import {
  LinkedInIcon,
  FacebookIcon,
} from "./icons/ReactIconsLargeSolidPack.jsx";
import { FeedbackIcon } from "./Dialog.jsx";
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
import { HelpCircleIcon } from "./icons/ReactIconsMediumPack.jsx";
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
import { FillSecondaryfillView as ProviderSettings_FillSecondaryfillView } from "./ProviderSettings.jsx";
import "./ui/JoinClassNames.jsx";
import "./Recording.jsx";
import "./icons/MicrophoneIcon.jsx";
import { WebSearchSourcesListView } from "./chat/ArtifactCardsAndSearchSources.jsx";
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
import * as NextRouter from "next/router";
import "prop-types";
import "./attachments/FileAcceptMatcher.jsx";
import { MoonIcon, SunIcon } from "./icons/ReactIconsSevenGlyphPack.jsx";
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
import { Theme } from "./Theme.jsx";
import "./ui/ObjectPathPatcher.jsx";
import "./plugins/PluginImportDialog.jsx";
import "./agents/SkillArchiveUploader.jsx";
import "./account/LinkedDeviceManagement.jsx";
import "styled-jsx/style";
import { pointerWithin, useDroppable } from "@dnd-kit/core";
import { SidebarThemeHook } from "./state/SidebarThemeHook.jsx";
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
import { GenIcon } from "react-icons";
import {
  Root,
  Viewport,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
} from "@radix-ui/react-scroll-area";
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
import { SpeechVolumeSettings } from "./audio/SpeechVolumeSettings.jsx";
import "./attachments/ImageUploader.jsx";
import "./chat/ChatGenerationEvents.jsx";
import { SyncIcon } from "./icons/ReactIconsPair.jsx";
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
let t;
let s;
var LocalizationApi = LocalizationApiImport;
const initializePaddle = PaddlePaddleJsImport.initializePaddle;
var LoadingSpinnerApi = LoadingSpinnerApiImport;
function ReloadAfterDelay() {
  React.useEffect(() => {
    setTimeout(() => {
      window.location.reload();
    }, 1e4);
  }, []);
  return (
    <div className="flex items-center justify-center p-4 min-h-screen bg-gray-50 flex-col gap-6">
      <div className="text-5xl text-gray-900 text-center">
        <Trans id="eNdQmV" />
      </div>
      <div className="font-medium text-gray-500 text-center">
        <Trans id="ZbgGUE" />
        <br />
        <br />
        <Trans id="rKxkPC" />
        <br />
        <br />
        <div className=" flex items-center justify-center">
          <LoadingSpinner />
        </div>
        <br />
        <br />
        <Trans id="miBXnR" />
      </div>
    </div>
  );
}
function TipSlot({ children }) {
  let t = React.useRef(null);
  return children({
    requestShowTip: (e, { durationSeconds = 0 } = {}) =>
      !t.current &&
      ((t.current = e),
      durationSeconds > 0 &&
        setTimeout(() => {
          t.current = null;
        }, 1e3 * durationSeconds),
      true),
  });
}
function BackupSyncDialogView({
  allowCloudSubscription,
  open,
  setOpen,
  licensePayload,
  onNavigateToKB,
}) {
  return (
    <AppDialog
      data-element-id="backup-sync-dialog"
      wide3={true}
      open={open}
      setOpen={setOpen}
      showCloseButton={false}
      delayMount={true}
      position="top"
    >
      <Account
        licensePayload={licensePayload}
        allowCloudSubscription={allowCloudSubscription}
        onNavigateToKB={onNavigateToKB}
      />
    </AppDialog>
  );
}
var ChatUtilitiesApi = ChatUtilitiesApiImport;
let useDontShowStorageLimitPopup = LocalState("useDontShowStorageLimitPopup");
import "./ChatPageParts/CloudStorageLimitDialog.jsx";
import { createLocalizedLink } from "./ChatPageParts/LocalizedLink.jsx";
let LocalizedLink = createLocalizedLink();
let pricingLocaleMap = {
  ar: "ar",
  de: "de",
  dx: "de",
  en: "en",
  es: "es",
  fr: "fr",
  it: "it",
  ja: "ja",
  nl: "nl",
  pt: "pt",
  ru: "ru",
  "zh-CN": "zh-Hans",
};
function HalfStarIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...a
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...a}
    >
      <g fill="currentColor">
        <path
          opacity="0.4"
          d="M13.4814 16.29C13.3623 16.29 13.2421 16.2617 13.1328 16.2041L8.99999 14.0322L4.86718 16.2041C4.61428 16.3364 4.3076 16.314 4.0772 16.147C3.8467 15.979 3.73149 15.6944 3.77929 15.4131L4.5693 10.8125L1.2265 7.5542C1.0224 7.355 0.948197 7.0566 1.037 6.7852C1.1249 6.5137 1.3593 6.316 1.6425 6.2749L6.26159 5.6035L8.32699 1.418C8.58089 0.9063 9.41879 0.9063 9.67269 1.418L11.7381 5.6035L16.3572 6.2749C16.6404 6.3159 16.8748 6.5137 16.9627 6.7852C17.0516 7.0567 16.9773 7.355 16.7732 7.5542L13.4304 10.8125L14.2204 15.4131C14.2683 15.6943 14.153 15.979 13.9225 16.147C13.7916 16.2417 13.6367 16.29 13.4814 16.29Z"
        />
        <path d="M9.00001 1.03419C8.72711 1.03419 8.45409 1.1621 8.32709 1.418L6.2617 5.6035L1.6426 6.2749C1.3594 6.3159 1.125 6.5137 1.0371 6.7852C0.948201 7.0567 1.0225 7.355 1.2266 7.5542L4.5694 10.8125L3.77941 15.4131C3.73151 15.6943 3.84681 15.979 4.07731 16.147C4.30781 16.314 4.61442 16.3365 4.86732 16.2041L9.0001 14.0322L9.00001 1.03419Z" />
      </g>
    </svg>
  );
}
let RatingView = ({ rating, size = "h-4 w-4", ...s }) => {
  rating = Math.round(2 * rating) / 2;
  let a = [];
  for (let n = 0; n < 5; n++)
    n < rating &&
      a.push(
        <span {...s} key={n}>
          {n < rating && rating < n + 1 ? (
            <HalfStarIcon
              className={joinClassNames(size, "shrink-0")}
              aria-hidden="true"
            />
          ) : (
            <StarFilledIcon
              className={joinClassNames(size, "shrink-0")}
              aria-hidden="true"
            />
          )}
        </span>,
      );
  return <div className="flex items-center gap-x-0.5">{a}</div>;
};
let reviewRatings = [
  {
    name: "Capterra",
    title: {
      id: "SAExBL",
    },
    stars: 5,
    logo: "/assets/landing-page/capterra-small-logo.png",
    starColor: "text-orange-400",
  },
  {
    name: "Product Hunt",
    title: {
      id: "1mLPRn",
    },
    stars: 4.9,
    logo: "/assets/product-hunt-logo.webp",
    starColor: "text-orange-400",
  },
  {
    name: "Trustpilot",
    title: {
      id: "0p2lf_",
    },
    stars: 4.6,
    logo: "/assets/trustpilot.svg",
    starsImage: "/assets/onboarding/four-half-stars-trustpilot.svg",
  },
  {
    name: "G2",
    title: {
      id: "ZQsl0l",
    },
    stars: 4.5,
    logo: "/assets/g2-logo.svg",
    starColor: "text-red-500",
  },
];
function MirroredView({ mirrored }) {
  return (
    <img
      src="/assets/marketing/award-leaf.webp"
      alt={""}
      aria-hidden="true"
      className={joinClassNames(
        mirrored ? "scale-x-[-1]" : "",
        "h-8 sm:h-9 aspect-[653/1037] shrink-0 dark:invert",
      )}
    />
  );
}
import "./ChatPageParts/ReviewRatings.jsx";
import "./ChatPageParts/PromotionView.jsx";
function PercentView({ percent, className }) {
  return (
    <div
      className={joinClassNames(
        className,
        "-scale-x-100 sm:scale-x-100",
        "pointer-events-none w-[46px] select-none lg:w-[58px]",
      )}
    >
      <span className="absolute -start-1.5 top-0 z-10 h-1.5 w-1.5 bg-[#d8352e]" />
      <span className="absolute -start-2 top-0 z-10 h-1.5 w-2 rounded-t-[8px] bg-[#8c1212]" />
      <div
        className="rounded-se-[8px] bg-[linear-gradient(105deg,#e8433c_0%,#f2564d_32%,#d8352e_68%,#b81d17_100%)] px-1 pb-4 pt-2.5 text-center text-white lg:pb-5"
        style={{
          clipPath:
            "polygon(0 0, 100% 0, 100% 100%, 87.5% 88%, 75% 100%, 62.5% 88%, 50% 100%, 37.5% 88%, 25% 100%, 12.5% 88%, 0 100%)",
        }}
      >
        <div className="-scale-x-100 sm:scale-x-100 text-xs font-extrabold uppercase leading-none lg:text-[16.5px]">
          {percent}%
        </div>
        <div className="-scale-x-100 sm:scale-x-100 text-[11px] font-medium leading-none lg:text-[13px]">
          <Trans id="ZLR4Iz" />
        </div>
      </div>
    </div>
  );
}
import "./ChatPageParts/PricingSaleHeadlinePanelView.jsx";
import { createFrequentlyAskedQuestions } from "./ChatPageParts/frequentlyAskedQuestions.jsx";
let frequentlyAskedQuestions = createFrequentlyAskedQuestions();
import "./ChatPageParts/ShowTitleView.jsx";
let ej = {
  "openai-gpt": [0, 0],
  claude: [1, 0],
  gemini: [2, 0],
  meta: [3, 0],
  xai: [4, 0],
  mistral: [5, 0],
  deepseek: [6, 0],
  kimi: [7, 0],
  zai: [0, 1],
  huggingface: [1, 1],
  ollama: [2, 1],
  azure: [3, 1],
  vercel: [4, 1],
  perplexity: [5, 1],
  "stable-diffusion": [6, 1],
  mermaid: [7, 1],
  slack: [0, 2],
  zapier: [1, 2],
  firecrawl: [2, 2],
  "google-calendar": [3, 2],
  atlassian: [4, 2],
  linear: [5, 2],
  monday: [6, 2],
  sentry: [7, 2],
  cloudflare: [0, 3],
  netlify: [1, 3],
  paypal: [2, 3],
  amplitude: [3, 3],
  notion: [4, 3],
  github: [5, 3],
  "google-drive": [6, 3],
  codepen: [7, 3],
  x: [0, 4],
  facebook: [1, 4],
  instagram: [2, 4],
  threads: [3, 4],
  linkedin: [4, 4],
  openai: [5, 4],
  elevenlabs: [6, 4],
};
function NameAltView({ name, alt, className }) {
  let a = ej[name];
  if (!a) return null;
  let [n, i] = a;
  return (
    <span
      role="img"
      aria-label={alt}
      title={alt}
      className={className}
      style={{
        backgroundImage: "url(/assets/sprites/pricing-logos.webp)",
        backgroundSize: "800% 500%",
        backgroundPosition: `${(100 * n) / 7}% ${(100 * i) / 4}%`,
        backgroundRepeat: "no-repeat",
      }}
    />
  );
}
var SharedEnvironmentApi = SharedEnvironmentApiImport;
let useLicenseKey = LocalState("useLicenseKey");
let eO = {
  id: "fWsBTs",
};
import "./ChatPageParts/UpgradeLicenseButtonView.jsx";
import { createReviewAvatarPositions } from "./ChatPageParts/reviewAvatarPositions.jsx";
let reviewAvatarPositions = createReviewAvatarPositions();
function HandleAltView({ handle, alt, className }) {
  let [a, n] = reviewAvatarPositions[handle] || reviewAvatarPositions.default;
  return (
    <span
      role="img"
      aria-label={alt}
      className={className}
      style={{
        backgroundImage: "url(/assets/sprites/testimonial-avatars.webp)",
        backgroundSize: "900% 900%",
        backgroundPosition: `${(100 * a) / 8}% ${(100 * n) / 8}%`,
        backgroundRepeat: "no-repeat",
      }}
    />
  );
}
let testimonialSourceLogos = {
  producthunt: "/assets/landing-page/product-hunt-small-logo.png",
  setapp: "/assets/landing-page/setapp-small-logo.svg",
  capterra: "/assets/landing-page/capterra-small-logo.png",
  trustpilot: "/assets/landing-page/trustpilot-logo.svg",
  g2: "/assets/landing-page/g2-logo.svg",
  twitter: "/assets/landing-page/twitter-logo.webp",
};
let testimonialBadgeSources = ["setapp", "capterra", "trustpilot", "twitter"];
let testimonialSourceColorClasses = {
  producthunt: "text-orange-400",
  capterra: "text-orange-400",
  trustpilot: "text-emerald-500",
  g2: "text-red-500",
  setapp: "text-amber-400",
  twitter: "text-sky-500",
};
import "./ChatPageParts/TestimonialShowSourceView.jsx";
import { createCustomerReviews } from "./ChatPageParts/customerReviews.jsx";
let customerReviews = createCustomerReviews();
function WidthHeightView2({
  className = "",
  width = "18px",
  height = "18px",
  ...a
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...a}
    >
      <g fill="currentColor">
        <circle
          cx="9"
          cy="9"
          fill="none"
          r="7.25"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="5.75"
          x2="12.25"
          y1="9"
          y2="9"
        />
      </g>
    </svg>
  );
}
import "./ChatPageParts/CoinsIcon.jsx";
function WidthHeightView3({
  className = "",
  width = "18px",
  height = "18px",
  ...a
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...a}
    >
      <g fill="currentColor">
        <polyline
          fill="none"
          points="13.25 9.75 9 14 4.75 9.75"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <polyline
          fill="none"
          points="13.25 5 9 9.25 4.75 5"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
}
function KeyIcon({ className = "", width = "18px", height = "18px", ...a }) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...a}
    >
      <g fill="currentColor">
        <path
          d="M6.64636 12.3536C6.64636 12.9056 6.19866 13.3536 5.64636 13.3536C5.09406 13.3536 4.64636 12.9056 4.64636 12.3536C4.64636 11.8016 5.09406 11.3536 5.64636 11.3536C6.19866 11.3536 6.64636 11.8016 6.64636 12.3536Z"
          fill="currentColor"
          stroke="none"
        />
        <path
          d="M12.4216 2.75L7.27299 7.8984C6.9446 7.8112 6.6059 7.75 6.25 7.75C4.0408 7.75 2.25 9.5408 2.25 11.75C2.25 13.9592 4.0408 15.75 6.25 15.75C8.4592 15.75 10.25 13.959 10.25 11.75C10.25 11.394 10.1887 11.0554 10.1014 10.7271L12.25 8.5789V6.5074H14.321L15.25 5.5784V2.75H12.4216Z"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
}
import "./ChatPageParts/ApiKeyIcon.jsx";
import "./ChatPageParts/ChatBubbleIcon.jsx";
let FillSecondaryfillView = function ({
  fill = "currentColor",
  secondaryfill,
  width = "1em",
  height = "1em",
  ...n
}) {
  secondaryfill = secondaryfill || fill;
  return (
    <svg
      height={height}
      width={width}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...n}
    >
      <g fill={fill}>
        <path
          d="M10.998 3.82599C12.8602 4.45429 14.3295 5.93581 14.9409 7.80551"
          fill="none"
          stroke={secondaryfill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M2.87101 10.981C2.48391 9.05459 3.0321 7.041 4.3456 5.5766"
          fill="none"
          stroke={secondaryfill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M13.131 14.443C11.655 15.743 9.63592 16.2743 7.70972 15.8675"
          fill="none"
          stroke={secondaryfill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M9 5.75C10.105 5.75 11 4.855 11 3.75C11 2.645 10.105 1.75 9 1.75C7.895 1.75 7 2.645 7 3.75C7 4.855 7.895 5.75 9 5.75Z"
          fill="none"
          stroke={fill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M3.80402 14.75C4.90902 14.75 5.80402 13.855 5.80402 12.75C5.80402 11.645 4.90902 10.75 3.80402 10.75C2.69902 10.75 1.80402 11.645 1.80402 12.75C1.80402 13.855 2.69902 14.75 3.80402 14.75Z"
          fill="none"
          stroke={fill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M14.196 14.75C15.301 14.75 16.196 13.855 16.196 12.75C16.196 11.645 15.301 10.75 14.196 10.75C13.091 10.75 12.196 11.645 12.196 12.75C12.196 13.855 13.091 14.75 14.196 14.75Z"
          fill="none"
          stroke={fill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
};
let AB_LANDING_CTA_KEY = "ab_landing_cta";
let AB_PRICING_TIERS_KEY = "ab_pricing_tiers";
function readStoredAbVariant(e) {
  try {
    return window.localStorage.getItem(e);
  } catch {
    return null;
  }
}
function getOrAssignAbVariant(e) {
  let t = 0.5 > Math.random() ? "a" : "b";
  try {
    let s = window.localStorage.getItem(e);
    if (null !== s) return s;
    window.localStorage.setItem(e, t);
    return t;
  } catch {
    return t;
  }
}
let useLicenseKey2 = LocalState("useLicenseKey");
import { createLicensePlans } from "./ChatPageParts/licensePlans.jsx";
let licensePlans = createLicensePlans();
let PRICING_TOOLTIP_ID = "pricing-tooltip";
function PricingTooltip() {
  return (
    <Tooltip
      className="block !max-w-xs"
      id={PRICING_TOOLTIP_ID}
      place="top"
      style={{
        zIndex: 9999,
        fontSize: "13px",
        borderRadius: "7px",
        padding: "5px 10px",
      }}
    />
  );
}
let licensePrice = {
  price: 395,
  originalPrice: 790,
};
let discountPercentage = ({ price, originalPrice }) =>
  Math.round((1 - price / originalPrice) * 100);
let licenseComparisonRows = [
  {
    label: {
      id: "aHCEmh",
    },
    typingmind: [
      {
        id: "MGgH5S",
      },
      {
        text: {
          id: "InBwyd",
        },
        tooltip: {
          id: "-vFmCV",
        },
      },
    ],
    subs: {
      id: "see08R",
    },
  },
  {
    label: {
      id: "__nm2_",
    },
    typingmind: {
      id: "l_VEbq",
    },
    subs: {
      id: "P1yEjM",
    },
  },
  {
    label: {
      id: "aDxqlT",
    },
    typingmind: {
      id: "GAAwwX",
    },
    subs: {
      id: "IwOzmU",
    },
  },
  {
    label: {
      id: "NvufZC",
    },
    typingmind: {
      id: "RZ2SmU",
    },
    subs: {
      id: "SzjhV8",
    },
  },
  {
    label: {
      id: "bSN5G4",
    },
    typingmind: {
      id: "VB6_Jw",
    },
    subs: {
      id: "7aaD1O",
    },
  },
  {
    label: {
      id: "aSWuGn",
    },
    typingmind: {
      id: "X5nyOy",
    },
    subs: {
      id: "1UzENP",
    },
  },
];
import { createPlanFeatures } from "./ChatPageParts/planFeatures.jsx";
let planFeatures = createPlanFeatures();
let paidLicensePlans = ["standard", "extended"];
import { createPricingSections } from "./ChatPageParts/pricingSections.jsx";
let pricingSections = createPricingSections();
let tA = {
  id: "askSmK",
};
import { LicensePricing } from "./ChatPageParts/LicensePricing.jsx";
function renderFeatureDescription(e, t) {
  return Array.isArray(e)
    ? e.map((e, s) =>
        e.text ? (
          <span
            data-tooltip-id={PRICING_TOOLTIP_ID}
            data-tooltip-content={t._(e.tooltip)}
            className="underline decoration-dotted decoration-slate-400 underline-offset-2 cursor-help"
            key={s}
          >
            {t._(e.text)}
          </span>
        ) : (
          <span key={s}>{t._(e)}</span>
        ),
      )
    : t._(e);
}
import "./ChatPageParts/LicenseCostComparison.jsx";
function FeatureLabelRow({ children }) {
  return (
    <div className="flex items-center gap-0.5 sm:gap-1 sm:px-4">
      <span className="flex p-0.5 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600 dark:bg-green-900/50 dark:text-green-400">
        <CheckIcon className="w-3 h-3" />
      </span>
      <span className="font-medium text-xs whitespace-nowrap">{children}</span>
    </div>
  );
}
function LicenseGuarantees() {
  return (
    <ReactJsxRuntime.Fragment>
      <div className="hidden sm:flex flex-row items-center gap-2 justify-center divide-x divide-slate-900/10 dark:divide-white/10">
        <FeatureLabelRow>
          <Trans id="dP-CXp" />
        </FeatureLabelRow>
        <FeatureLabelRow>
          <Trans id="sLCpKv" />
        </FeatureLabelRow>
        <FeatureLabelRow>
          <Trans id="bJ8PyF" />
        </FeatureLabelRow>
      </div>
      <div className="flex sm:hidden flex-row flex-wrap items-center gap-x-2 gap-y-1 justify-center">
        <FeatureLabelRow>
          <Trans id="zm937H" />
        </FeatureLabelRow>
        <FeatureLabelRow>
          <Trans id="Ptt2nh" />
        </FeatureLabelRow>
        <FeatureLabelRow>
          <Trans id="sTk3n6" />
        </FeatureLabelRow>
      </div>
    </ReactJsxRuntime.Fragment>
  );
}
import "./ChatPageParts/PlansRenderBuyButtonView.jsx";
function BuyLicenseDialogView({
  open,
  licensePayload,
  setOpen,
  setOpenLicenseKey,
  showAlreadyHasLicense,
}) {
  return (
    <AppDialog
      data-element-id="buy-license-dialog"
      max={true}
      open={open}
      setOpen={setOpen}
      showCloseButton={false}
      customZ="z-[110]"
      hideOverflow={false}
    >
      <LicensePricing
        showAlreadyHasLicense={showAlreadyHasLicense}
        licensePayload={licensePayload}
        onChangeLicenseKey={() => {
          setOpen(false);
          setTimeout(() => {
            setOpenLicenseKey(true);
          }, 500);
        }}
      />
    </AppDialog>
  );
}
let useNewBackgroundBadgeClosed = LocalState("useNewBackgroundBadgeClosed");
function tW(...e) {
  return e.filter(Boolean).join(" ");
}
import "./ChatPageParts/BackgroundModeButton.jsx";
import "./ChatPageParts/BingSearchIcon.jsx";
function BraveSearchIcon({ className }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Brave"
      role="img"
      viewBox="0 0 512 512"
    >
      <linearGradient id="a">
        <stop offset={0} stopColor="#f50" />
        <stop offset={1} stopColor="#f20" />
      </linearGradient>
      <path
        d="M416 158l9-23c-24-25-33-43-72-34l-35-40H194l-35 40c-38-3-45 6-72 34l10 23-12 34 39 150c8 32 14 45 37 61l72 49c7 4 16 12 23 12 8 0 16-8 23-12l72-49c23-16 29-29 37-61l40-150"
        fill="url(#a)"
      />
      <path
        d="M343 127s45 54 45 66c-3 21-30 42-45 57-17 16 6 35-3 51-6 12-17 20-24 19-15-8-53-21-55-40 2-18 42-22 44-36 0-13-18-31-17-44 8-14 44-24 59-29 2-2 2-3-6-3-17-2-52-3-66 8-4 16 17 68 4 71-19 5-26 3-45 0-13-8 11-52 3-71-19-12-45-11-66-8-7 0-8 1-6 3 14 7 57 14 59 29 1 17-17 29-17 44 7 15 43 20 45 35-7 20-38 36-55 41-7 1-18-7-25-19-10-20 14-38-3-51-13-15-45-41-45-57 0-12 45-66 45-66l43 7c5 0 17-5 27-8s17-3 17-3 7 0 17 3 22 8 27 8l43-7m-35 216-52 39c-18-12-37-28-52-39-8-9 13-15 22-20 10-5 20-9 30-11 10 3 20 6 30 11 9 4 30 13 22 20"
        fill="#fff"
      />
    </svg>
  );
}
var ChatRuntimeContextApi = ChatRuntimeContextApiImport;
import "./ChatPageParts/AgentCombobox.jsx";
MemoryCommandRuntimeApiImport;
import "./ChatPageParts/AgentMemoriesPopoverView.jsx";
function WidthHeightView5({
  className = "",
  width = "18px",
  height = "18px",
  ...a
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...a}
    >
      <g fill="currentColor">
        <polyline
          fill="none"
          points="5.5 9.5 2.25 6.25 5.5 3"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <polyline
          fill="none"
          points="12.5 15 15.75 11.75 12.5 8.5"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="2.25"
          x2="10.25"
          y1="6.25"
          y2="6.25"
        />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="15.75"
          x2="7.75"
          y1="11.75"
          y2="11.75"
        />
      </g>
    </svg>
  );
}
let FillSecondaryfillView2 = function ({
  fill = "currentColor",
  secondaryfill,
  width = "1em",
  height = "1em",
  ...n
}) {
  secondaryfill = secondaryfill || fill;
  return (
    <svg
      height={height}
      width={width}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...n}
    >
      <g fill={fill}>
        <path
          d="m4.987,2.961c.778-.518,1.662-.89,2.612-1.075"
          fill="none"
          stroke={fill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="m1.879,7.631c.185-.968.562-1.867,1.091-2.657"
          fill="none"
          stroke={secondaryfill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="m10.401,1.886c.95.185,1.834.557,2.612,1.075"
          fill="none"
          stroke={secondaryfill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="m15.03,4.974c.529.79.906,1.689,1.091,2.657"
          fill="none"
          stroke={fill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="m10.401,16.114c.95-.185,1.834-.557,2.612-1.075"
          fill="none"
          stroke={fill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="m15.03,13.026c.529-.79.906-1.689,1.091-2.657"
          fill="none"
          stroke={secondaryfill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="m1.879,10.369c.1538.8048.4404,1.562.8367,2.2484.4296.8061-.0451,2.712-.9657,3.6326,1.25.0676,2.8907-.493,3.6261-.9693.6791.3927,1.4279.6785,2.2229.8333"
          fill="none"
          stroke={fill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
};
function SpeakerWavesIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...a
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...a}
    >
      <g fill="currentColor">
        <path
          d="M5,5.75H2.25c-.828,0-1.5,.672-1.5,1.5v3.5c0,.828,.672,1.5,1.5,1.5h2.75l5.48,3.508c.333,.213,.77-.026,.77-.421V2.664c0-.395-.437-.634-.77-.421l-5.48,3.508Z"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M13.914,7.586c.781,.781,.781,2.047,0,2.828"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M15.859,5.641c1.855,1.855,1.855,4.863,0,6.718"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
}
let smallLabelClasses =
  "text-xs flex items-center antialiased font-semibold gap-1";
let iconButtonClasses =
  "justify-center items-center inline-flex aspect-square p-2 rounded-lg transition-colors focus-visible:outline-blue-600 text-slate-900 sm:hover:bg-slate-900/20 active:bg-slate-900/25 dark:text-white sm:dark:hover:bg-white/20 dark:active:bg-white/25";
import "./ChatPageParts/CurrentCharacter.jsx";
let useChatRightPanelWidth = LocalState("useChatRightPanelWidth");
import "./ChatPageParts/ChatRightPanelView.jsx";
var ToolboxSection6 = ToolboxSection6Import;
var Highlight = HighlightImport;
import "./ChatPageParts/InputLanguageView.jsx";
import "./ChatPageParts/ToolCallDetails.jsx";
function ImageIcon({ className = "", width = "18px", height = "18px", ...a }) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...a}
    >
      <g fill="currentColor">
        <circle cx="5.5" cy={4} r={2} fill="currentColor" />
        <path
          d="M12.66,6.401c-.666-.906-2.154-.906-2.82,0l-2.715,3.692-.84-1.142c-.666-.907-2.154-.907-2.82,0l-2.398,3.262c-.393,.535-.451,1.234-.151,1.827s.898,.96,1.562,.96H15.523c.663,0,1.262-.368,1.562-.96s.241-1.292-.151-1.827l-4.273-5.812Z"
          fill="currentColor"
        />
      </g>
    </svg>
  );
}
import "./ChatPageParts/MessageUserAvatarButtonView.jsx";
import "./ChatPageParts/GroupExpandedView.jsx";
import "./ChatPageParts/ChatAvatarContainerView.jsx";
function joinClassNames2(...e) {
  return e.filter(Boolean).join(" ");
}
import "./ChatPageParts/ModelSearchInputView.jsx";
let useFinalizeResponseSettings = LocalState("useFinalizeResponseSettings");
import "./ChatPageParts/FinalizeResponseResetPromptButtonView.jsx";
function InputQueueView({ inputQueue }) {
  return (
    <div className="bg-gray-100 dark:bg-gray-700 dark:text-gray-200 text-gray-900 p-4 shadow-md rounded-md space-y-2 max-w-[200px]">
      <div className="flex items-center justify-between gap-2">
        <div className="font-semibold flex items-center justify-start gap-2 text-gray-500">
          <ReactIconsStrokePack_O className="w-5 h-5" />
          <span>
            <Trans id="b24kPi" />
          </span>
        </div>
      </div>
      {inputQueue.map((e, t) => (
        <div
          className="my-1 py-1 px-2 rounded border border-gray-200 truncate text-sm bg-white dark:bg-gray-900 dark:border-gray-700"
          key={t}
        >
          {0 === t ? (
            <MessageCheckIcon className="w-4 h-4 inline" />
          ) : (
            <MessagePauseIcon className="w-4 h-4 inline" />
          )}{" "}
          {getMessageText(e.content)}
        </div>
      ))}
    </div>
  );
}
function AnimatedEllipsis() {
  let [e, t] = React.useState("...");
  React.useEffect(() => {
    let s = setInterval(() => {
      3 === e.length ? t("") : t(e + ".");
    }, 200);
    return () => clearInterval(s);
  }, [e]);
  return <span>{e}</span>;
}
function AssistantTypingIcon() {
  return (
    <svg
      className="h-5 w-5"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <rect
        className="opacity-animation"
        x="6"
        y="2"
        rx="2"
        ry="2"
        width="12"
        height="20"
        fill="currentColor"
      />
      <style>{`
          @keyframes blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0; }
          }
          .opacity-animation {
            animation: blink 1s linear infinite;
          }
        `}</style>
    </svg>
  );
}
import "./ChatPageParts/LoadingIsAssistantTypingView.jsx";
import "./ChatPageParts/ResponseDeltaMessageView.jsx";
let FillSecondaryfillView3 = function ({
  fill = "currentColor",
  secondaryfill,
  width = "18px",
  height = "18px",
  ...n
}) {
  secondaryfill = secondaryfill || fill;
  return (
    <svg
      height={height}
      width={width}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...n}
    >
      <g fill={fill}>
        <path
          d="M9.5,9l-2.172-3.752c-.358-.618-1.017-.998-1.731-.998H2.75"
          fill="none"
          stroke={secondaryfill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M9.5,9l-2.172,3.752c-.358,.618-1.017,.998-1.731,.998H2.75"
          fill="none"
          stroke={secondaryfill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <line
          fill="none"
          stroke={secondaryfill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="16.25"
          x2="9.5"
          y1="9"
          y2="9"
        />
        <polyline
          fill="none"
          points="13.5 6.25 16.25 9 13.5 11.75"
          stroke={fill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
};
let NarrowResponseIcon = function (e) {
  let t = e.fill || "currentColor",
    s = e.secondaryfill || t,
    a = e.width || "1em",
    n = e.height || "1em";
  return (
    <svg
      height={n}
      width={a}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...e}
    >
      <g fill={t}>
        <rect
          height="4.5"
          width="14.5"
          fill="none"
          rx="1"
          ry="1"
          stroke={s}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          transform="translate(0 18) rotate(-90)"
          x="1.75"
          y="6.75"
        />
        <polyline
          fill="none"
          points="16.5 11.25 14.25 9 16.5 6.75"
          stroke={t}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <polyline
          fill="none"
          points="1.5 11.25 3.75 9 1.5 6.75"
          stroke={t}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
};
let WidenResponseIcon = function (e) {
  let t = e.fill || "currentColor",
    s = e.secondaryfill || t,
    a = e.width || "1em",
    n = e.height || "1em";
  return (
    <svg
      height={n}
      width={a}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...e}
    >
      <g fill={t}>
        <rect
          height="4.5"
          width="14.5"
          fill="none"
          rx="1"
          ry="1"
          stroke={s}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          transform="translate(0 18) rotate(-90)"
          x="1.75"
          y="6.75"
        />
        <polyline
          fill="none"
          points="14.25 6.75 16.5 9 14.25 11.25"
          stroke={t}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <polyline
          fill="none"
          points="3.75 6.75 1.5 9 3.75 11.25"
          stroke={t}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
};
function PromptView({ prompt }) {
  return prompt ? (
    <details className="group no-marker mb-4 text-sm ms-2">
      <summary className="inline-flex cursor-pointer items-center gap-1 text-gray-500 italic">
        <span className="hover:underline">
          <Trans id="Ha21G-" />
        </span>
        <ChevronDownIcon className="h-4 w-4 -rotate-90 transition-transform group-open:rotate-0" />
      </summary>
      <div className="mt-2 whitespace-pre-wrap border-s-2 ps-4 text-slate-600 dark:text-slate-300">
        {prompt}
      </div>
    </details>
  ) : null;
}
function MultiResponseReplyButtonView({ onSend }) {
  let [t, s] = React.useState(false);
  return (
    <div className="mt-2">
      {t ? (
        <DocumentUploadAndTextInput
          onSend={(t) => {
            onSend(t);
            s(false);
          }}
        />
      ) : (
        <button
          data-element-id="multi-response-reply-button"
          onClick={() => s(true)}
          className="text-gray-500 font-semibold hover:underline text-sm inline-flex items-center justify-start gap-2 disabled:hover:no-underline disabled:opacity-50 disabled:cursor-default"
        >
          <ReplyIcon />
          <span>
            <Trans id="ImOQa9" />
          </span>
        </button>
      )}
    </div>
  );
}
import "./ChatPageParts/ResponseItem.jsx";
let useContentWidth = LocalState("useContentWidth");
let useWidenMultiResponse = LocalState("useWidenMultiResponse");
import "./ChatPageParts/MultiResponseGroup.jsx";
var BuiltInPluginCatalogApi = BuiltInPluginCatalogApiImport;
import "./ChatPageParts/CharacterSummary.jsx";
var ToolboxSection3 = ToolboxSection3Import;
let ar = {
  id: "fWsBTs",
};
import "./ChatPageParts/ChatSnapshotViewerDialogView.jsx";
import "./ChatPageParts/ContextLengthLimitButtonView.jsx";
function LoginOauthButtonView({ connection }) {
  return (
    <div className="mt-4 text-center mx-auto">
      <ThemedButton
        data-element-id="login-oauth-button"
        data-element-key={connection.id}
        className="!h-11 w-full !text-sm"
        theme="outline"
        onClick={() => {
          window.localStorage.setItem("returnURL", window.location.href);
          let t = `/api/hosted/oauth/redirect-login?connection=${connection.id}`;
          window.location.href = t;
        }}
      >
        {connection.iconURL ? (
          <img
            className="w-5 h-5 rounded-full overflow-hidden"
            src={connection.iconURL}
            alt={connection.name}
          />
        ) : null}
        <span>
          <Trans
            id="e_ToF5"
            values={{
              0: connection.name,
            }}
          />
        </span>
      </ThemedButton>
    </div>
  );
}
let TRUST_CONNECTION_EXPIRED_ERRORS = ["connection_trust_expired"];
async function handlePathBody({ path: path2, body }) {
  let s = await fetch(`/api/hosted-users/connection-trust${path2}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    }),
    a = await s.json().catch(() => ({}));
  return {
    ok: s.ok,
    status: s.status,
    json: a,
  };
}
import "./ChatPageParts/TrustConnection.jsx";
SimplewebauthnBrowserImport;
let MFA_EXPIRED_ERRORS = ["mfa_challenge_expired", "connection_trust_expired"];
import "./ChatPageParts/MfaLogin.jsx";
let loginFailedMessage = "Something went wrong. Please try again.";
let GOOGLE_LOGIN_ERROR_PARAM = "google_login_error";
import "./ChatPageParts/OrgLoginGoogleButtonView.jsx";
let a_ = "Something went wrong. Please try again.";
import "./ChatPageParts/OrgLoginSsoConnectionButtonView.jsx";
import { handlePathBody2 } from "./ChatPageParts/handlePathBody2.jsx";
let aA = Promise.resolve();
function requestLoginOptions() {
  let e = aA.then(() =>
    handlePathBody2({
      path: "/options",
      body: {},
    }),
  );
  aA = e.catch(() => null);
  return e;
}
function getLoginErrorMessage(e) {
  return (
    e?.userMessage ||
    i18n._({
      id: "yxD2XJ",
    })
  );
}
function isUserCancelledError(e) {
  return e?.name === "NotAllowedError" || e?.name === "AbortError";
}
function ExclamationIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...a
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...a}
    >
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <line x1={9} y1="2.75" x2={9} y2="10.75" />
        <path
          d="M9,16c.551,0,1-.449,1-1s-.449-1-1-1-1,.449-1,1,.449,1,1,1Z"
          fill="currentColor"
          data-stroke="none"
          stroke="none"
        />
      </g>
    </svg>
  );
}
let organizationLoginFailedMessage = "Something went wrong. Please try again.";
let CONNECTION_TRUST_DESTINATION_KEY = "connectionTrustDestination";
import "./ChatPageParts/OrganizationLogin.jsx";
import "./ChatPageParts/LoginButtonView.jsx";
import "./ChatPageParts/AdminAccountMenuButtonView.jsx";
import "./ChatPageParts/HostConfigSmallView.jsx";
let keyCodeToKey = {
  65: "a",
  66: "b",
  67: "c",
  68: "d",
  69: "e",
  70: "f",
  71: "g",
  72: "h",
  73: "i",
  74: "j",
  75: "k",
  76: "l",
  77: "m",
  78: "n",
  79: "o",
  80: "p",
  81: "q",
  82: "r",
  83: "s",
  84: "t",
  85: "u",
  86: "v",
  87: "w",
  88: "x",
  89: "y",
  90: "z",
};
import { useKeyboardShortcut } from "./ChatPageParts/useKeyboardShortcut.jsx";
let useKeyboardShortcuts = LocalState("useKeyboardShortcuts");
function useShortcutRenderer() {
  let [keyboardShortcuts] = useKeyboardShortcuts(
      ChatUtilities_keyboardShortcuts,
    ),
    t = {
      ...ChatUtilities_keyboardShortcuts,
      ...keyboardShortcuts,
    };
  return {
    renderShortcut: (e) => {
      let s = "mod";
      ["search", "sidebar"].includes(e) || (s += "+alt");
      return (s += `+${t[e]}`)
        .replace("mod", isMacOS() ? "⌘" : "Ctrl")
        .replace("alt", isMacOS() ? "⌥" : "Alt")
        .replace("shift", isMacOS() ? "⇧" : "Shift")
        .replace("cmd", isMacOS() ? "⌘" : "Ctrl")
        .replace("option", isMacOS() ? "⌥" : "Alt")
        .replaceAll("+", "");
    },
  };
}
function InfoIcon({ className = "", width = "18px", height = "18px", ...a }) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...a}
    >
      <g fill="currentColor">
        <path
          d="M9 15.25V7.25C9 6.9739 8.7761 6.75 8.5 6.75H6.75"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M9 2C8.449 2 8 2.449 8 3C8 3.551 8.449 4 9 4C9.551 4 10 3.551 10 3C10 2.449 9.551 2 9 2Z"
          fill="currentColor"
          stroke="none"
        />
      </g>
    </svg>
  );
}
function CommentAlertIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...a
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...a}
    >
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <line x1="13.75" y1="11.25" x2="13.75" y2="13.75" />
        <line x1="13.75" y1={16} x2="13.75" y2="16.25" />
        <path d="M16.25,11.25V4.25c0-1.104-.895-2-2-2H3.75c-1.105,0-2,.896-2,2v7c0,1.104,.895,2,2,2h2v3l3.009-2.407" />
      </g>
    </svg>
  );
}
function ChatVerifiedIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...a
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...a}
    >
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <path d="m4.987,2.961c.778-.518,1.662-.89,2.612-1.075" />
        <path d="m1.879,7.631c.185-.968.562-1.867,1.091-2.657" />
        <path d="m10.401,1.886c.95.185,1.834.557,2.612,1.075" />
        <path d="m15.03,4.974c.529.79.906,1.689,1.091,2.657" />
        <path d="m10.401,16.114c.95-.185,1.834-.557,2.612-1.075" />
        <path d="m15.03,13.026c.529-.79.906-1.689,1.091-2.657" />
        <path d="m1.879,10.369c.1538.8048.4404,1.562.8367,2.2484.4296.8061-.0451,2.712-.9657,3.6326,1.25.0676,2.8907-.493,3.6261-.9693.6791.3927,1.4279.6785,2.2229.8333" />
      </g>
      <path
        d="M5.25 9 L7.75 11.5 L12.75 6.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function PinIcon({ className = "", width = "18px", height = "18px", ...a }) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...a}
    >
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <line x1="3.081" y1="14.919" x2="6.409" y2="11.591" />
        <path d="M10.371,15.553c.432-.557,1.02-1.47,1.348-2.718,.169-.642,.23-1.224,.243-1.701l3.005-3.005c.781-.781,.781-2.047,0-2.828l-2.268-2.268c-.781-.781-2.047-.781-2.828,0l-3.005,3.005c-.478,.013-1.059,.074-1.701,.243-1.248,.328-2.161,.916-2.718,1.348l7.925,7.925Z" />
      </g>
    </svg>
  );
}
let messageActionLabels = {
  Regenerate: {
    id: "6exX-8",
  },
  Share: {
    id: "Z8lGw6",
  },
  "Reset Chat": {
    id: "Xi0sEu",
  },
  "Clear Context": {
    id: "B3nz9K",
  },
  "New Chat": {
    id: "hIQkLb",
  },
  "List More": {
    id: "aPY7WC",
  },
  "Search In Chat": {
    id: "Jd06dl",
  },
  "About this chat": {
    id: "B8fJxx",
  },
  "Select Mode": {
    id: "3rbKwr",
  },
};
import "./ChatPageParts/ChatMinimap.jsx";
function PlatformShortcut({ children }) {
  if ("string" != typeof children) {
    console.error("Error: children must be a string. Received: ", children);
    return children;
  }
  let t = navigator.platform?.toUpperCase().includes("MAC");
  return window.innerWidth < 768
    ? null
    : t
      ? children
      : children.replace("⌘", "⌃");
}
let useShowEstimatedCost = LocalState("useShowEstimatedCost");
let EMPTY_PINNED_MESSAGES = [];
let emptyEstimatedCost = {
  totalCostUSD: 0,
  totalTokens: 0,
  totalCachedTokens: 0,
  enhancedTokens: 0,
  enhancedCostUSD: 0,
  messageTokens: 0,
  messageCostUSD: 0,
  totalReasoningTokens: 0,
};
let useShowContextLengthIndicator = LocalState("useShowContextLengthIndicator");
let useKeyboardShortcuts2 = LocalState("useKeyboardShortcuts");
let useHiddenButtons = LocalState("useHiddenButtons");
let ni = ["minimap", "share", "reset-chat", "clear-context", "select-mode"];
let conversationStartActions = messageActions
  .filter((e) => ni.includes(e.id))
  .concat({
    id: "chat-info",
    label: "About this chat",
    icon: CommentAlertIcon,
    dataElementID: "chat-info-button",
  });
import { createConversationStart } from "./ChatPageParts/ConversationStart.jsx";
let ConversationStart = createConversationStart();
function DuckDuckGoSearchIcon({ className }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-label="DuckDuckGo"
      role="img"
      viewBox="-128 -128 256 256"
      fill="#fff"
    >
      <circle r={108} fill="#d53" />
      <circle r={96} fill="none" stroke="#fff" strokeWidth={7} />
      <path
        d="M-32-55C-62-48-51-6-51-6l19 93 7 3M-39-73h-8l11 4s-11 0-11 7c24-1 35 5 35 5"
        fill="#ddd"
      />
      <path d="M25 95S1 57 1 32c0-47 31-7 31-44S1-58 1-58c-15-19-44-15-44-15l7 4s-7 2-9 4 19-3 28 5c-37 3-31 33-31 33l21 120" />
      <path
        d="M25-1l38-10c34 5-29 24-33 23C0 7 9 32 45 24s9 20-24 9C-26 20-1-3 25-1"
        fill="#fc0"
      />
      <path
        d="M15 78l2-3c22 8 23 11 22-9s0-20-23-3c0-5-13-3-15 0-21-9-23-12-22 2 2 29 1 24 21 14"
        fill="#6b5"
      />
      <path d="M-1 67v12c1 2 17 2 17-2s-8 3-13 1-2-13-2-13" fill="#4a4" />
      <path
        d="M-23-32c-5-6-18-1-15 7 1-4 8-10 15-7m32 0c1-6 11-7 14-1-4-2-10-2-14 1m-33 16a2 2 0 1 1 0 1m-8 3a7 7 0 1 0 0-1m52-6a2 2 0 1 1 0 1m-6 3a6 6 0 1 0 0-1"
        fill="#148"
      />
    </svg>
  );
}
function AlignView({ align = "center" }) {
  return (
    <div
      className={joinClassNames(
        "flex items-center justify-center pb-6 @[377px]:pb-8 px-4 antialiased ",
        "top" === align ? "pt-8" : "pt-[calc(50svh-200px)]",
      )}
    >
      <div className="flex-col justify-start items-center gap-y-3 inline-flex">
        <div className="h-16 justify-start items-center gap-x-2 md:gap-x-4 inline-flex">
          <img
            src="/logo.png"
            alt="TypingMind"
            className="flex-col rounded-xl md:rounded-2xl w-12 h-12 md:w-16 md:h-16 justify-start items-start inline-flex object-cover"
          />
          <div className="text-3xl md:text-5xl">
            <span className="text-slate-900 font-bold font-inter leading-10 dark:text-white">
              Typing
            </span>
            <span className="text-blue-600 dark:text-blue-400 font-bold font-inter leading-10">
              Mind
            </span>
          </div>
        </div>
        <div className="text-base text-gray-500">
          <Trans id="LyDP_G" />
        </div>
      </div>
    </div>
  );
}
function ResultView({ result }) {
  return (
    <div>
      <div className="text-lg font-bold text-center mb-4">
        {result.source.name}
      </div>
      <div>
        {result.details.result ? (
          <div>
            <div className="my-2 font-semibold">
              <Trans id="7RHUPf" />
            </div>
            <div className="whitespace-pre-line font-mono bg-gray-100 dark:bg-gray-800 p-4 rounded-md max-h-[400px] overflow-auto">
              {result.details.result}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
let dynamicContextSourceLabels = {
  project: {
    id: "e0NrBM",
  },
  agent: {
    id: "iEQQyu",
  },
  plugin: {
    id: "fOuPPd",
  },
};
import "./ChatPageParts/DynamicContextResultsExpandButtonView.jsx";
function DynamicImportReloadButtonView({ error, pastDelay }) {
  return error ? (
    <div className="flex flex-col items-center justify-center gap-2 p-8 text-center text-sm text-gray-500 dark:text-gray-400">
      <Trans id="fWsBTs" />
      <button
        data-element-id="dynamic-import-reload-button"
        type="button"
        onClick={() => window.location.reload()}
        className="font-medium text-blue-500 hover:underline"
      >
        <Trans id="HpK_8d" />
      </button>
    </div>
  ) : pastDelay ? (
    <div className="flex items-center justify-center p-8 text-gray-400">
      <LoadingSpinner />
    </div>
  ) : null;
}
function joinClassNames3(...e) {
  return e.filter(Boolean).join(" ");
}
import "./ChatPageParts/ToggleKbButtonView.jsx";
var Dragging = DraggingImport;
var Dragging2 = DraggingImport2;
let nk = [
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
  let [a, n] = React.useState(defaultLayout);
  return (
    <div
      className={joinClassNames(
        className,
        "flex sm:justify-center gap-1 transition-colors w-fit",
      )}
    >
      {nk.map((t) => (
        <button
          data-element-id="layout-switcher-option-button"
          data-element-key={t.id}
          onClick={() => {
            var s;
            n((s = t.id));
            onLayoutChange?.(s);
          }}
          className={joinClassNames(
            a === t.id
              ? "bg-slate-900/25 dark:bg-white/25 text-slate-900 dark:text-white"
              : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white",
            "p-1 rounded-md aspect-square transition-colors",
          )}
          key={t.id}
        >
          <t.icon className="h-4 w-4 shrink-0" />
        </button>
      ))}
    </div>
  );
}
let useCharacterSettings = LocalState("useCharacterSettings");
let usePinnedCharacterLayout = LocalState("usePinnedCharacterLayout");
let usePinnedCharacterOrder = LocalState("usePinnedCharacterOrder");
import "./ChatPageParts/PinnedCharacters.jsx";
function GoogleSearchIcon({ className }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Google"
      role="img"
      viewBox="0 0 512 512"
    >
      <path
        fill="#4285f4"
        d="M386 400c45-42 65-112 53-179H260v74h102c-4 24-18 44-38 57z"
      />
      <path
        fill="#34a853"
        d="M90 341a192 192 0 0 0 296 59l-62-48c-53 35-141 22-171-60z"
      />
      <path
        fill="#fbbc02"
        d="M153 292c-8-25-8-48 0-73l-63-49c-23 46-30 111 0 171z"
      />
      <path
        fill="#ea4335"
        d="M153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55z"
      />
    </svg>
  );
}
var LabeledToggleSwitchApi = LabeledToggleSwitchApiImport;
import "./ChatPageParts/ModelSettingsDialog.jsx";
let formatTokenCount = (e) => (null == e ? "0" : e.toLocaleString("en-US"));
import "./ChatPageParts/ResponseStatsDialog.jsx";
function ClearOutputSettingsButtonView({
  setOutputTone,
  setOutputLanguage,
  setOutputStyle,
  setOutputFormat,
  setOutputCustomInstructions,
}) {
  let i = React.useCallback(() => {
    setOutputTone("");
    setOutputLanguage("");
    setOutputStyle("");
    setOutputFormat("");
    setOutputCustomInstructions("");
  }, [
    setOutputTone,
    setOutputLanguage,
    setOutputStyle,
    setOutputFormat,
    setOutputCustomInstructions,
  ]);
  return (
    <button
      data-element-id="clear-output-settings-button"
      onClick={i}
      className="transition-colors hover:bg-blue-600/20 active:bg-blue-600/25 focus-visible:outline-blue-600 py-2.5 w-full px-4 rounded-xl ring-1 ring-inset ring-blue-600 dark:ring-blue-400 justify-center items-center gap text-center text-blue-600 dark:text-blue-400 text-base font-semibold leading-normal"
    >
      <Trans id="L-rMC9" />
    </button>
  );
}
import "./ChatPageParts/OutputCustomInstructionsSettingContainerView.jsx";
import "./ChatPageParts/OutputFormatSettings.jsx";
import "./ChatPageParts/OutputLanguageSettings.jsx";
import "./ChatPageParts/OutputToneSettingContainerView.jsx";
import "./ChatPageParts/OutputWritingSettingContainerView.jsx";
import "./ChatPageParts/OutputSettingsDialogView.jsx";
function FolderOpenIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...a
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...a}
    >
      <g fill="currentColor">
        <path
          d="M4.18,16h-.43c-1.517,0-2.75-1.233-2.75-2.75V3.75c0-.965,.785-1.75,1.75-1.75h3.797c.505,0,.986,.218,1.318,.599l2.1,2.401h5.286c.414,0,.75,.336,.75,.75s-.336,.75-.75,.75h-5.626c-.216,0-.422-.093-.564-.256l-2.325-2.658c-.048-.055-.116-.085-.188-.085H2.75c-.138,0-.25,.112-.25,.25V13.25c0,.689,.561,1.25,1.25,1.25h.43c.414,0,.75,.336,.75,.75s-.336,.75-.75,.75Z"
          fill="currentColor"
        />
        <path
          d="M17.548,8.15c-.334-.414-.83-.65-1.361-.65H5.309c-.82,0-1.54,.582-1.711,1.383l-1.071,5c-.111,.52,.017,1.054,.351,1.467,.333,.413,.83,.649,1.36,.649H15.115c.82,0,1.54-.582,1.711-1.383l1.071-5c.111-.52-.016-1.054-.35-1.467Z"
          fill="currentColor"
        />
      </g>
    </svg>
  );
}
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
function n3(...e) {
  return e.filter(Boolean).join(" ");
}
let DescriptionActiveView = ({ title: title2, description, active }) => (
  <div>
    <div
      className={n3(
        "text-black dark:text-white font-medium truncate w-full",
        active && "!text-white",
      )}
    >
      {title2}
    </div>
    {description && (
      <div
        className={n3(
          "text-xs text-gray-500 dark:text-gray-400 font-normal truncate w-full",
          active && "!text-gray-300",
        )}
      >
        {description}
      </div>
    )}
  </div>
);
let useCustomModels = LocalState("useCustomModels");
import "./ChatPageParts/filterAndHighlightResults.jsx";
import "./ChatPageParts/ChatSearch.jsx";
import "./ChatPageParts/BulkChatActions.jsx";
var ChatStorageSection8 = ChatStorageSection8Import;
var AttachmentContentBuildersApi = AttachmentContentBuildersApiImport;
let im = {
  id: "fWsBTs",
};
import "./ChatPageParts/ShareArtifact.jsx";
let FillSecondaryfillView4 = function ({
  fill = "currentColor",
  secondaryfill,
  width = "1em",
  height = "1em",
  ...n
}) {
  secondaryfill = secondaryfill || fill;
  return (
    <svg
      height={height}
      width={width}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...n}
    >
      <g fill={fill}>
        <path
          d="m2.75,15.25v-6.5c0-3.3137,2.6863-6,6-6h6.5"
          fill="none"
          stroke={fill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="3"
        />
      </g>
    </svg>
  );
};
import "./ChatPageParts/SideChat.jsx";
function closestKatexElement(e) {
  let t = e.nodeType === Node.ELEMENT_NODE ? e : e.parentElement;
  return t?.closest(".katex-display") || t?.closest(".katex");
}
let useFloatingToolbarPosition = LocalState("useFloatingToolbarPosition");
let useEnableFloatingToolbar = LocalState("useEnableFloatingToolbar");
import "./ChatPageParts/SelectionPanel.jsx";
let iL = "M3.15 3.25H5.35V4.65H6.75V6.85H5.35V8.25H3.15V6.85H1.75V4.65H3.15Z";
let FillSecondaryfillView5 = function ({
  fill = "currentColor",
  secondaryfill,
  width = "1em",
  height = "1em",
  ...n
}) {
  let i = React.useId();
  return (
    <svg
      height={height}
      width={width}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...n}
    >
      <defs>
        <mask
          id={i}
          x="0"
          y="0"
          width="18"
          height="18"
          maskUnits="userSpaceOnUse"
          maskContentUnits="userSpaceOnUse"
        >
          <rect width="18" height="18" fill="white" />
          <path
            d={iL}
            fill="black"
            stroke="black"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </mask>
      </defs>
      <path
        d="M7.25,16.25l2-7H4.466c-.348,0-.589-.346-.469-.672L6.38,2.078c.072-.197.26-.328.469-.328h4.17c.352,0,.593.353.466.681L10,6.25h3.75c.412,0,.647.47.4.8l-6.9,9.2Z"
        fill="none"
        mask={`url(#${i})`}
        stroke={fill}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
      <path
        d={iL}
        fill="none"
        stroke={fill}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1"
      />
    </svg>
  );
};
let thinkingEffortOptions = [
  {
    value: "low",
    label: () =>
      i18n._({
        id: "nTWWCZ",
      }),
    arrowCount: 1,
  },
  {
    value: "medium",
    label: () =>
      i18n._({
        id: "agPptk",
      }),
    arrowCount: 2,
  },
  {
    value: "high",
    label: () =>
      i18n._({
        id: "yx_fMc",
      }),
    arrowCount: 3,
  },
  {
    value: "xhigh",
    label: () =>
      i18n._({
        id: "3Ski8l",
      }),
    icon: "bolt",
  },
  {
    value: "max",
    label: () =>
      i18n._({
        id: "CK1KXz",
      }),
    icon: "bolt-plus",
  },
];
function CountIconView({ count, icon: icon2 }) {
  return "bolt" === icon2 ? (
    <ProviderSettings_FillSecondaryfillView width="18px" height="18px" />
  ) : "bolt-plus" === icon2 ? (
    <FillSecondaryfillView5 width="18px" height="18px" />
  ) : (
    <span className="flex flex-col items-center w-[18px]">
      {Array.from({
        length: count,
      }).map((e, t) => (
        <ChevronUpIcon
          className="-my-[8px] first:mt-0 last:mb-0"
          width="12px"
          height="12px"
          key={t}
        />
      ))}
    </span>
  );
}
import "./ChatPageParts/EffortView.jsx";
import "./ChatPageParts/ThinkingEffortButton.jsx";
import "./ChatPageParts/DelayEnterView.jsx";
import "./ChatPageParts/VoiceInputButtonView.jsx";
function WebSearchSourcesDialogView({ open, setOpen, sources }) {
  return (
    <AppDialog
      data-element-id="web-search-sources-dialog"
      open={open}
      setOpen={setOpen}
      wide2={true}
      title={<Trans id="sBJ5MF" />}
    >
      <div className="mt-4">
        <WebSearchSourcesListView
          sources={sources}
          emptyState={
            <div className="text-sm text-gray-500 dark:text-gray-400 text-center py-8">
              <Trans id="iTXWx-" />
            </div>
          }
        />
      </div>
    </AppDialog>
  );
}
var SupportedLocaleCatalogApi = SupportedLocaleCatalogApiImport;
function hasRoomForSidePanel(e, t) {
  if (window.innerWidth < 1024) return false;
  let s = window.innerWidth - t,
    a = Math.min(s / 2, e.maxWidth ?? 1 / 0);
  return s - a >= 600;
}
import { useDropzone } from "react-dropzone";
function MirrorInRtlWidthView({
  className = "",
  mirrorInRtl = true,
  width = "18px",
  height = "18px",
  ...n
}) {
  return (
    <svg
      className={mirrorInRtl ? `rtl:-scale-x-100 ${className}` : className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...n}
    >
      <g fill="currentColor">
        <polyline
          fill="none"
          points="5.5 12.25 2.25 9 5.5 5.75"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="2.25"
          x2="15.75"
          y1="9"
          y2="9"
        />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="8.75"
          x2="15.75"
          y1="14.75"
          y2="14.75"
        />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="8.75"
          x2="15.75"
          y1="3.25"
          y2="3.25"
        />
      </g>
    </svg>
  );
}
let FillSecondaryfillView6 = function ({
  fill = "currentColor",
  secondaryfill,
  width = "1em",
  height = "1em",
  ...n
}) {
  secondaryfill = secondaryfill || fill;
  return (
    <svg
      height={height}
      width={width}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...n}
    >
      <g fill={fill}>
        <polyline
          fill="none"
          points="12.25 12.5 9 15.75 5.75 12.5"
          stroke={secondaryfill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <line
          fill="none"
          stroke={secondaryfill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="9"
          x2="9"
          y1="15.75"
          y2="8.25"
        />
        <rect
          height="3"
          width="12.5"
          fill="none"
          rx="1"
          ry="1"
          stroke={fill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          transform="translate(18 7.5) rotate(-180)"
          x="2.75"
          y="2.25"
        />
      </g>
    </svg>
  );
};
function PencilFilledIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...a
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...a}
    >
      <path
        d="M11.414 2.84802L3.605 10.657C2.742 11.521 2.204 14.063 2.012 15.116C1.968 15.358 2.046 15.607 2.22 15.781C2.362 15.923 2.553 16.001 2.75 16.001C2.794 16.001 2.839 15.997 2.884 15.989C3.937 15.798 6.479 15.26 7.343 14.396L15.152 6.58702C16.182 5.55602 16.182 3.88002 15.152 2.84902C14.154 1.85102 12.412 1.85102 11.414 2.84802Z"
        fill="currentColor"
      />
    </svg>
  );
}
var PresignedResourceFetchApi = PresignedResourceFetchApiImport;
class ChatUploadError extends Error {}
import { createChatUploads } from "./ChatPageParts/ChatUploads.jsx";
const ChatUploads = createChatUploads();
var UsageLimitUtilitiesSection1 = UsageLimitUtilitiesSection1Import;
function handleMessagesMessageUUID({ messages, messageUUID, finalizePrompt }) {
  return [
    ...messages.map((e) =>
      "tm_multi_responses" === e.type && e.uuid === messageUUID
        ? ChatUtilitiesView3(e)
        : e,
    ),
    {
      role: "user",
      content: finalizePrompt?.trim() || FINALIZE_RESPONSES_PROMPT,
    },
  ];
}
var ProviderCatalogApi = ProviderCatalogApiImport;
function replaceFirstTextPart(e, t) {
  if (!Array.isArray(e)) return t;
  let s = e.findIndex((e) => "text" === e.type);
  return -1 === s
    ? [
        {
          type: "text",
          text: t,
        },
        ...e,
      ]
    : e.map((e, a) =>
        a === s
          ? {
              ...e,
              text: t,
            }
          : e,
      );
}
var ChatUtilitiesSection1 = ChatUtilitiesSection1Import;
var UuidUtilitiesApi = UuidUtilitiesApiImport;
let useModelsSettings = LocalState("useModelsSettings");
import "./ChatPageParts/CorsErrorEnableProxyButtonView.jsx";
function DocumentExportIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...a
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...a}
    >
      <g fill="currentColor">
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="5.75"
          x2="7.75"
          y1="6.75"
          y2="6.75"
        />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="5.75"
          x2="10.25"
          y1="9.75"
          y2="9.75"
        />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="17"
          x2="12.25"
          y1="13.75"
          y2="13.75"
        />
        <path
          d="M15.16,6.25h-3.41c-.552,0-1-.448-1-1V1.852"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M15.25,8.802v-2.138c0-.265-.105-.52-.293-.707l-3.914-3.914c-.188-.188-.442-.293-.707-.293H4.75c-1.105,0-2,.896-2,2V14.25c0,1.104,.895,2,2,2h7.5"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <polyline
          fill="none"
          points="14.75 11.25 17.25 13.75 14.75 16.25"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
}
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
let compactMessageActions = messageActions.filter((e) =>
  ["regenerate", "new-chat", "list-more"].includes(e.id),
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
    l = useDebouncedValue(content, 300),
    o = React.useMemo(
      () => (showNextMessageContentTokens ? estimateTokenCountMemoized(l) : 0),
      [l, showNextMessageContentTokens],
    ),
    d = React.useMemo(
      () =>
        o && model && showEstimatedCost
          ? estimatePromptCostUSD(o, model, modelInfo)
          : 0,
      [o, model, showEstimatedCost, modelInfo],
    );
  return showNextMessageContentTokens ? (
    <p className={joinClassNames("text-xs text-gray-500", className)}>
      <Trans
        id="lo2Y4Y"
        values={{
          estimatedTokens: o,
        }}
      />{" "}
      {d ? <span>(${d})</span> : null}
    </p>
  ) : null;
};
import "./ChatPageParts/ModelSettingsPresetNameInputView.jsx";
function ModelPickerSearchInputView({ value, onChange }) {
  let s = React.useRef(null);
  MountEffectHook(() => {
    let e = setTimeout(() => {
      s.current.focus();
    }, 100);
    return () => {
      onChange("");
      clearTimeout(e);
    };
  });
  return (
    <SearchInput
      data-element-id="model-picker-search-input"
      value={value}
      onKeyDown={function (e) {
        " " === e.key && e.stopPropagation();
      }}
      autoComplete="off"
      onChange={(e) => onChange(e.target.value)}
      placeholder={i18n._({
        id: "A1taO8",
      })}
      ref={s}
      type="search"
    />
  );
}
let useDismissedNewModelIDs = LocalState("useDismissedNewModelIDs");
let useModelPresets = LocalState("useModelPresets");
let EMPTY_MODEL_IDS = [];
import { createModelPicker } from "./ChatPageParts/ModelPicker.jsx";
let ModelPicker = createModelPicker();
import "./ChatPageParts/PluginPresetMenuItemView.jsx";
import "./ChatPageParts/PluginPresetDialog.jsx";
import "./ChatPageParts/PluginsNavPluginMenuItemView.jsx";
let getPresetPlugins = ({ preset, allPlugins }) =>
  allPlugins.filter((t) => preset.pluginUUIDs.includes(t.uuid));
let getEnabledPlugins = ({ allPlugins, enabledPluginsMap }) =>
  allPlugins.filter((e) => enabledPluginsMap[e.id]?.enabled);
let handleEnabledPluginsMapPluginIDs = ({ enabledPluginsMap, pluginIDs }) => ({
  ...Object.fromEntries(
    Object.keys(enabledPluginsMap).map((e) => [
      e,
      {
        enabled: false,
      },
    ]),
  ),
  ...Object.fromEntries(
    pluginIDs.map((e) => [
      e,
      {
        enabled: true,
      },
    ]),
  ),
});
let usePluginPresets = LocalState("usePluginPresets");
let useEnabledPluginsMap = LocalState("useEnabledPluginsMap");
function WidthHeightView16({
  className = "",
  width = "18px",
  height = "18px",
  ...a
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...a}
    >
      <g fill="currentColor">
        <rect
          x="2.75"
          y="2.75"
          width="12.5"
          height="12.5"
          rx={2}
          ry={2}
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <line
          x1="5.75"
          y1={9}
          x2="12.25"
          y2={9}
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <line
          x1={9}
          y1="5.75"
          x2={9}
          y2="12.25"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
}
let useKeyboardShortcuts5 = LocalState("useKeyboardShortcuts");
import "./ChatPageParts/EnabledPlugins.jsx";
let usePromptSettings = LocalState("usePromptSettings");
import "./ChatPageParts/PromptCombobox.jsx";
let LazyCanvas = (0, NextDynamic.default)(
  () => import("./Canvas.jsx").then((m) => m.CanvasApi),
  {
    loadableGenerated: {
      modules: [797994],
    },
    loading: DynamicImportReloadButtonView,
  },
);
let LazyDocumentPreview = (0, NextDynamic.default)(
  () => import("./DocumentPreview.jsx").then((m) => m.DocumentPreviewApi),
  {
    loadableGenerated: {
      modules: [666826],
    },
    loading: DynamicImportReloadButtonView,
  },
);
let LazyArtifactsPanel = (0, NextDynamic.default)(
  () => import("./chat/ArtifactsPanel.jsx").then((m) => m.ArtifactsPanelApi),
  {
    loadableGenerated: {
      modules: [56665],
    },
    loading: DynamicImportReloadButtonView,
  },
);
let LazyChatFilesPanel = (0, NextDynamic.default)(
  () => import("./chat/ChatFilesPanel.jsx").then((m) => m.ChatFilesPanelApi),
  {
    loadableGenerated: {
      modules: [842934],
    },
    loading: DynamicImportReloadButtonView,
  },
);
function joinClassNames4(...e) {
  return e.filter(Boolean).join(" ");
}
let oy = {
  id: "x2knav",
};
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
let o$ = LocalState("useSideChatSettings");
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
let o8 = (e) =>
  "string" == typeof e ? e : "string" == typeof e?.content ? e.content : "";
let getAttachmentFiles = (e) =>
  Array.isArray(e?.attachmentFiles) ? e.attachmentFiles : [];
let mergeIntoMessageField = (e, t, s) => {
  let a = e?.[t],
    n =
      a && "object" == typeof a
        ? {
            ...a,
            ...s,
          }
        : {
            content: o8(a),
            ...s,
          },
    i = o8(n),
    r = getAttachmentFiles(n),
    l = i.length > 0 && i.length <= 16e3,
    o = r.length > 0;
  if (!l && !o) {
    let { [t]: s, ...a } = e || {};
    return a;
  }
  return {
    ...e,
    [t]: {
      content: l ? i : "",
      ...(o
        ? {
            attachmentFiles: r,
          }
        : {}),
    },
  };
};
let composerActionButtonClasses = {
  default:
    "focus-visible:outline-blue-600 w-9 h-9 rounded-lg justify-center items-center gap-1.5 inline-flex text-slate-900 hover:bg-slate-900/20 active:bg-slate-900/25 disabled:text-neutral-400 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25 dark:disabled:text-neutral-500 shrink-0",
  active: "bg-slate-900/20 dark:bg-white/20",
};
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
let skeletonBlockClasses = "rounded-md bg-slate-200/70 dark:bg-white/10";
import { WorkspaceTabSkeletonView } from "./ChatPageParts/WorkspaceTabSkeletonView.jsx";
let NEXT_PUBLIC_NEWSLETTER_CLOUDFLARE_TURNSTILE_SITE_KEY =
  SharedEnvironment.sharedEnv
    .NEXT_PUBLIC_NEWSLETTER_CLOUDFLARE_TURNSTILE_SITE_KEY;
import "./ChatPageParts/OnVerifyRefreshKeyView.jsx";
import "./ChatPageParts/ExitIntentDialogView.jsx";
let feedbackSupportItems = [
  {
    emoji: "🤖",
    title: {
      id: "ObuXiO",
    },
    subtitle: {
      id: "6jN-eT",
    },
    link: "https://faqbot.typingmind.com/",
  },
  {
    emoji: "❓",
    title: {
      id: "aJ4pMe",
    },
    subtitle: {
      id: "a3pVqb",
    },
    link: "https://www.typingmind.com/faqs",
  },
  {
    emoji: "📖",
    title: {
      id: "HbVJNQ",
    },
    subtitle: {
      id: "WnC0nZ",
    },
    link: "https://docs.typingmind.com/",
  },
  {
    emoji: "📜",
    title: {
      id: "CWe7wB",
    },
    subtitle: {
      id: "vU68OL",
    },
    link: "https://www.typingmind.com/changelog",
  },
  {
    emoji: "🔒",
    title: {
      id: "FlOGRV",
    },
    subtitle: {
      id: "tk6dU_",
    },
    link: "https://www.typingmind.com/privacy",
  },
  {
    emoji: "🐞",
    title: {
      id: "L_1f5c",
    },
    subtitle: {
      id: "7SgwS9",
    },
    link: "https://custom.typingmind.com/report-bug",
  },
  {
    emoji: "💡",
    title: {
      id: "LktPDS",
    },
    subtitle: {
      id: "AUrt7b",
    },
    link: "https://www.typingmind.com/ideas",
  },
  {
    emoji: "👥",
    title: {
      id: "HgCvSA",
    },
    subtitle: {
      id: "m292Q6",
    },
    link: "https://custom.typingmind.com/",
  },
];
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
function CustomBrandSectionContainerView({ hostConfig, align = "top" }) {
  let { isDarkMode } = Theme();
  return (
    <div
      data-element-id="custom-brand-section-container"
      className={joinClassNames(
        "px-6 pb-6 flex items-center justify-center",
        "top" === align ? "pt-6" : "pt-[calc(50svh-200px)]",
      )}
    >
      {hostConfig.bannerURL ? (
        <img
          src={(isDarkMode && hostConfig.darkBannerURL) || hostConfig.bannerURL}
          alt={hostConfig.brand}
          data-element-id="brand-banner"
          className="max-w-[600px] w-full"
        />
      ) : (
        <div>
          <div className="flex items-center justify-center space-x-2">
            <img
              src={
                (isDarkMode && hostConfig.darkLogoURL) ||
                hostConfig.logoURL ||
                "/favicon-192x192.png"
              }
              alt={hostConfig.brand}
              data-element-id="brand-icon"
              className="rounded-lg w-12 h-12 object-cover"
            />
            <div
              data-element-id="brand-name"
              className="font-semibold text-4xl sm:text-5xl text-black dark:text-white flex items-center justify-center gap-2"
            >
              <span>{hostConfig.brand}</span>
            </div>
          </div>
          <div
            data-element-id="brand-tagline"
            className="text-center my-4 font-light text-base sm:text-xl sm:my-6 text-black dark:text-white"
          >
            {hostConfig.tagline}
          </div>
        </div>
      )}
    </div>
  );
}
let dG = {
  id: "M9-tAq",
};
import "./ChatPageParts/ImportAgentsDialog.jsx";
function ChatSearchIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...a
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...a}
    >
      <g fill="currentColor">
        <path
          d="M12.337,4.767c-1.095-1.806-3.074-3.017-5.34-3.017C3.547,1.75,.75,4.547,.75,7.998c0,1.136,.308,2.199,.839,3.117,.37,.695-.045,2.337-.839,3.13,1.077,.058,2.497-.428,3.13-.839,.421,.243,1.09,.566,1.964,.731,.112,.021,.232,.017,.346,.032"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M12.75,7.246c2.485,0,4.5,2.015,4.5,4.5,0,.819-.222,1.584-.604,2.246-.267,.5,.033,1.683,.604,2.255-.776,.042-1.798-.309-2.255-.604-.303,.175-.785,.407-1.415,.527-.269,.051-.547,.078-.831,.078-2.486,0-4.5-2.015-4.5-4.5,0-2.486,2.015-4.5,4.5-4.5Z"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
}
let dQ = {
  id: "fWsBTs",
};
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
let isEmptyImportData = (e) =>
  !Object.keys(e).some((t) => (Array.isArray(e[t]) ? !!e[t].length : !!e[t]));
let IMPORT_STEP_PREPARING = "preparing";
let IMPORT_STEP_CONFIRM = "confirm";
let IMPORT_STEP_COMPLETED = "completed";
let IMPORT_STEP_ERROR = "error";
import "./ChatPageParts/ImportDataDialog.jsx";
let INSTALL_SKILL_PARAM = "install_skill";
let cb = /^\/[^/]+\/[^/]+(?:\/(?:tree|blob)\/[^/]+(?:\/[^/]+)*)?\/?$/;
let parseGithubSkillUrl = (e) => {
  if (!e || e.length > 2e3) return null;
  try {
    let uRL = new URL(e),
      s =
        "https:" === uRL.protocol &&
        "github.com" === uRL.hostname &&
        !uRL.username &&
        !uRL.password &&
        !uRL.port,
      a = cb.test(uRL.pathname);
    if (!s || !a) return null;
    return `${uRL.origin}${uRL.pathname}`;
  } catch {
    return null;
  }
};
let PENDING_INSTALL_SKILL_URL_KEY = "TM_pendingInstallSkillGithubUrl";
let setPendingInstallSkillUrl = (e) => {
  try {
    e
      ? window.sessionStorage.setItem(PENDING_INSTALL_SKILL_URL_KEY, e)
      : window.sessionStorage.removeItem(PENDING_INSTALL_SKILL_URL_KEY);
  } catch {
    return;
  }
};
function KbWelcomeDialogView({ open, setOpen, onGotoKBClicked }) {
  return (
    <AppDialog
      data-element-id="kb-welcome-dialog"
      open={open}
      setOpen={setOpen}
      showCloseButton={false}
      wide={true}
    >
      <h2 className="text-center text-xl font-semibold mb-4">
        <Trans id="hFjdEL" />
      </h2>
      <img
        src="/assets/search-kb-demo-light.png"
        className="dark:hidden w-full aspect-[1623/690]"
      />
      <img
        src="/assets/search-kb-demo-dark.png"
        className="hidden dark:block w-full aspect-[1623/690]"
      />
      <div className="max-w-xl mx-auto text-center text-sm">
        <div className="my-4 text-gray-500 space-y-2">
          <div>
            <Trans id="WKTsgj" />
          </div>
        </div>
        <ThemedButton
          data-element-id="kb-welcome-open-kb-button"
          onClick={() => {
            setOpen(false);
            onGotoKBClicked();
          }}
        >
          →
          <span>
            <Trans id="KblLWf" />
          </span>
        </ThemedButton>
      </div>
    </AppDialog>
  );
}
let useKeyboardShortcuts8 = LocalState("useKeyboardShortcuts");
let useSavedSidebarOpen = LocalState("usedSavedSidebarOpen");
let useSavedSidebarWidth = LocalState("useSavedSidebarWidth");
function c_(...e) {
  return e.filter(Boolean).join(" ");
}
import "./ChatPageParts/Navigation.jsx";
import "./ChatPageParts/MacAppDialogView.jsx";
let folderCollisionDetection = (e) => {
  let t = e.active.data.current?.type === "FOLDER",
    s = pointerWithin({
      ...e,
      droppableContainers: e.droppableContainers.filter((e) => {
        let s = e.data.current;
        return s?.folderID && (t || "inside" === s.position);
      }),
    }).sort((e, t) => {
      let s = e.data.droppableContainer.data.current,
        a = t.data.droppableContainer.data.current;
      return (
        a.depth - s.depth ||
        Number("inside" === s.position) - Number("inside" === a.position)
      );
    })[0];
  if (!s) return [];
  let droppableContainer = s.data.droppableContainer;
  if (t) {
    let t = [e.active.data.current.folder];
    for (; t.length; ) {
      let e = t.pop();
      if (e.id === droppableContainer.data.current.folderID) return [];
      t.push(...(e.children || []));
    }
  } else if (
    e.active.data.current?.container ===
    droppableContainer.data.current.folderID
  )
    return [];
  return [s];
};
let normalizeFolderOrder = (e) => {
  if (!e || 0 === e.length) return e;
  let t = [...e].sort((e, t) => (e.order || 0) - (t.order || 0)),
    s = [],
    a = new Set(),
    n = (e) => {
      if (!a.has(e.id)) {
        s.push(e);
        a.add(e.id);
        t.filter((t) => t.parentID === e.id && !a.has(t.id)).forEach((e) =>
          n(e),
        );
      }
    };
  t.forEach((e) => {
    e.parentID || a.has(e.id) || n(e);
  });
  t.forEach((e) => {
    if (!a.has(e.id)) {
      s.push(e);
      a.add(e.id);
    }
  });
  return s.map((e, t) => ({
    ...e,
    order: t,
  }));
};
function FolderPlusIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...a
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...a}
    >
      <g fill="currentColor">
        <path
          d="M2.25,8.75V4.75c0-1.105,.895-2,2-2h1.951c.607,0,1.18,.275,1.56,.748l.603,.752h5.386c1.105,0,2,.895,2,2v2.844"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M15.75,9.961v-1.211c0-1.104-.895-2-2-2H4.25c-1.105,0-2,.896-2,2v4.5c0,1.104,.895,2,2,2h5.55"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="14.75"
          x2="14.75"
          y1="12.25"
          y2="17.25"
        />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="17.25"
          x2="12.25"
          y1="14.75"
          y2="14.75"
        />
      </g>
    </svg>
  );
}
function FolderMoveIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...a
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...a}
    >
      <g fill="currentColor">
        <path
          d="M2.25,8.75V4.75c0-1.105,.895-2,2-2h1.951c.607,0,1.18,.275,1.56,.748l.603,.752h5.386c1.105,0,2,.895,2,2v2.844"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M15.75,9.964v-1.214c0-1.104-.895-2-2-2H4.25c-1.105,0-2,.896-2,2v4.5c0,1.104,.895,2,2,2h5.55"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <polyline
          fill="none"
          points="14.75 12.25 17.25 14.75 14.75 17.25"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="17"
          x2="12.25"
          y1="14.75"
          y2="14.75"
        />
      </g>
    </svg>
  );
}
function DepthView({ depth = 0 }) {
  let [t] = SidebarThemeHook(FOLLOW_APP_THEME);
  return (
    <ReactJsxRuntime.Fragment>
      {Array.from({
        length: depth,
      }).map((e, s) => (
        <div
          className={joinClassNames(
            "always-dark" === t
              ? "bg-gray-700"
              : "bg-slate-300 dark:bg-gray-700",
            "absolute top-0 bottom-0 w-px -mt-2",
          )}
          style={{
            insetInlineStart: `calc(0.75rem + ${16 * s}px)`,
          }}
          key={s}
        />
      ))}
    </ReactJsxRuntime.Fragment>
  );
}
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
function DataView({ id: e, data, children, className }) {
  let { isOver, setNodeRef } = useDroppable({
    id: e,
    data,
  });
  return (
    <div
      ref={setNodeRef}
      className={(function (...e) {
        return e.filter(Boolean).join(" ");
      })(isOver && "bg-blue-500/30", className)}
    >
      {children}
    </div>
  );
}
function GemIcon({ className = "", width = "18px", height = "18px", ...a }) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...a}
    >
      <g fill="currentColor">
        <path
          d="M16.277,5.61l-2.404-2.556c-.332-.352-.799-.554-1.284-.554H5.411c-.485,0-.953,.202-1.285,.554L1.723,5.61c-.581,.618-.633,1.557-.123,2.234l5.993,7.956c.335,.445,.848,.7,1.407,.7s1.072-.255,1.407-.7l5.993-7.956c.51-.677,.458-1.617-.123-2.234Zm-3.497-1.528l1.804,1.918h-2.187l-1.042-2h1.233c.073,0,.143,.03,.192,.082Zm-1.847,3.418l-1.934,6.405-1.934-6.405h3.867Zm-5.715-3.418c.049-.052,.119-.082,.192-.082h1.233l-1.042,2H3.415l1.804-1.918Z"
          fill="currentColor"
        />
      </g>
    </svg>
  );
}
var ChatStorageSection2 = ChatStorageSection2Import;
let useDismissedUpgradeOfferPromotionIDs = LocalState(
  "useDismissedUpgradeOfferPromotionIDs",
);
import "./ChatPageParts/UpgradeOfferBadgeView.jsx";
let useSentFirstMessage = LocalState("useSentFirstMessage");
let useDismissedOnboarding = LocalState("useDismissedOnboarding");
let joinClassNames5 = (...e) => e.filter(Boolean).join(" ");
import "./ChatPageParts/OnboardingChecklist.jsx";
import "./ChatPageParts/ApiKeysUnlockButtonView.jsx";
import { handleEnabled } from "./ChatPageParts/handleEnabled.jsx";
function NavSecuritySectionView({ hostConfig, onOpen, isAlwaysDark = false }) {
  let { user } = useHostedUser(),
    n = user || hostConfig?.currentUser,
    i =
      hostConfig?.managed &&
      !hostConfig.allowGuests &&
      !!n &&
      "anonymous" !== n.externalUserID,
    r = handleEnabled({
      enabled: i,
    });
  return i && (r?.available || r?.enabled) ? (
    <div data-element-id="nav-security-section" className="px-2 pb-2">
      <button
        type="button"
        data-element-id="nav-security-button"
        onClick={onOpen}
        className={joinClassNames(
          isAlwaysDark
            ? "text-white/80 hover:bg-white/10 hover:text-white active:bg-white/15"
            : "text-slate-900/80 hover:bg-slate-900/10 hover:text-slate-900 active:bg-slate-900/15 dark:text-white/80 dark:hover:bg-white/10 dark:hover:text-white dark:active:bg-white/15",
          "cursor-default flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
        )}
      >
        <ShieldIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>
          <Trans id="a3LDKx" />
        </span>
      </button>
    </div>
  ) : null;
}
let FillSecondaryfillView7 = function ({
  fill = "currentColor",
  secondaryfill,
  width = "1em",
  height = "1em",
  ...n
}) {
  secondaryfill = secondaryfill || fill;
  return (
    <svg
      height={height}
      width={width}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...n}
    >
      <g fill={fill}>
        <polyline
          fill="none"
          points="5.75 5 9 1.75 12.25 5"
          stroke={fill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <polyline
          fill="none"
          points="12.25 13 9 16.25 5.75 13"
          stroke={secondaryfill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <line
          fill="none"
          stroke={fill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="9"
          x2="9"
          y1="1.75"
          y2="7.25"
        />
        <line
          fill="none"
          stroke={secondaryfill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="9"
          x2="9"
          y1="16.25"
          y2="10.75"
        />
      </g>
    </svg>
  );
};
let FillSecondaryfillView8 = function ({
  fill = "currentColor",
  secondaryfill,
  width = "1em",
  height = "1em",
  ...n
}) {
  secondaryfill = secondaryfill || fill;
  return (
    <svg
      height={height}
      width={width}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...n}
    >
      <g fill={fill}>
        <polyline
          fill="none"
          points="12.25 4 9 7.25 5.75 4"
          stroke={fill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <polyline
          fill="none"
          points="5.75 14 9 10.75 12.25 14"
          stroke={secondaryfill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <line
          fill="none"
          stroke={fill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="9"
          x2="9"
          y1="7.25"
          y2="1.75"
        />
        <line
          fill="none"
          stroke={secondaryfill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="9"
          x2="9"
          y1="10.75"
          y2="16.25"
        />
      </g>
    </svg>
  );
};
import "./ChatPageParts/IconIconPositionView.jsx";
function WidthHeightView21({
  className = "",
  width = "18px",
  height = "18px",
  ...a
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...a}
    >
      <g fill="currentColor">
        <polygon
          fill="none"
          points="10.5 14.75 7.5 16.25 7.5 9 2.75 2.75 15.25 2.75 10.5 9 10.5 14.75"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
}
let useChatUniqeTags = LocalState("useChatUniqeTags");
let SORT_RECENT_FIRST = "opt-recent-chats-first";
let uu = "opt-oldest-chats-first";
let um = "opt-title-a-z";
let uh = "opt-title-z-a";
let chatSortOptions = [
  {
    id: SORT_RECENT_FIRST,
    name: {
      id: "XjIdIw",
    },
  },
  {
    id: uu,
    name: {
      id: "RDPWcT",
    },
  },
  {
    id: um,
    name: {
      id: "mZ8cE_",
    },
  },
  {
    id: uh,
    name: {
      id: "MUnptd",
    },
  },
];
let chatFilterRowClasses =
  "w-full rounded-[10px] flex items-center gap-2 px-2 py-1.5 sm:text-sm text-base cursor-pointer hover:bg-slate-900/10 dark:hover:bg-white/20 active:bg-slate-900/[15%] dark:active:bg-white/25 transition-colors";
let chatFilterSectionHeaderClasses =
  "flex w-full items-center justify-between py-2 px-2 text-start text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300";
let chatFilterButtonClasses = "!h-9 !px-3 !rounded-lg !text-sm";
import "./ChatPageParts/ChatFilterSort.jsx";
import "./ChatPageParts/FolderDeleteDialogView.jsx";
function FolderOptionIcon(e) {
  return GenIcon({
    tag: "svg",
    attr: {
      viewBox: "0 0 24 24",
      fill: "currentColor",
    },
    child: [
      {
        tag: "path",
        attr: {
          d: "M12.4142 5H21C21.5523 5 22 5.44772 22 6V20C22 20.5523 21.5523 21 21 21H3C2.44772 21 2 20.5523 2 20V4C2 3.44772 2.44772 3 3 3H10.4142L12.4142 5ZM12 12H8V14H12V17L16 13L12 9V12Z",
        },
        child: [],
      },
    ],
  })(e);
}
import "./ChatPageParts/FolderSelectDialogView.jsx";
function SidebarThemeContainer({ children }) {
  let [t] = SidebarThemeHook(FOLLOW_APP_THEME);
  return (
    <Root className="w-full h-full overflow-hidden relative">
      <Viewport className="w-full h-full relative">
        <div className="max-w-[calc(100vw)] md:max-w-[calc(var(--sidebar-width)-var(--workspace-width))] p-2">
          {children}
        </div>
      </Viewport>
      <ScrollAreaScrollbar
        className={joinClassNames(
          "always-dark" === t
            ? "hover:bg-white/30"
            : "dark:hover:bg-white/30 hover:bg-slate-900/10",
          "flex select-none touch-none p-0.5 transition-colors duration-[160ms] ease-out data-[orientation=vertical]:w-2 data-[orientation=horizontal]:flex-col data-[orientation=horizontal]:h-2",
        )}
        orientation="vertical"
      >
        <ScrollAreaThumb
          className={joinClassNames(
            "always-dark" === t
              ? "bg-white/50"
              : "bg-slate-900/20 dark:bg-white/50",
            "flex-1 rounded-[10px] relative before:content-[''] before:absolute before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 before:w-full before:h-full before:min-w-[20px] before:min-h-[44px] z-10",
          )}
        />
      </ScrollAreaScrollbar>
    </Root>
  );
}
let useLastRemindedUnsyncedChats = LocalState("useLastRemindedUnsyncedChats");
import "./ChatPageParts/RemindUnsyncedChatsReviewButtonView.jsx";
let useFolderList4 = LocalState("useFolderList");
let useSidebarColorHue = LocalState("useSidebarColorHue");
let useDeletedFolderIDs = LocalState("useDeletedFolderIDs");
let useCompactSidebarLine = LocalState("useCompactSidebarLine");
let useSelectedChatSortOption = LocalState("useSelectedChatSortOption");
let useFolderCategoryExpanded = LocalState("useFolderCategoryExpanded");
let useSavedFolderOpenState = LocalState("useSavedFolderOpenState");
let sortChatsBySelectedOption = (e, t) => {
  let s = (e, t) =>
      !e && t
        ? 1
        : e && !t
          ? -1
          : new Date(t).getTime() - new Date(e).getTime(),
    a = (e, t) => (e || "").localeCompare(t || "");
  return [...e].sort((e, n) => {
    if (!e.favoritedAt && n.favoritedAt) return 1;
    if (e.favoritedAt && !n.favoritedAt) return -1;
    let i = e.lastMessageCreatedAt ?? e.updatedAt,
      r = n.lastMessageCreatedAt ?? n.updatedAt;
    switch (t) {
      case SORT_RECENT_FIRST:
        return s(i, r);
      case uu:
        return s(r, i);
      case um:
        return a(e.title, n.title);
      case uh:
        return a(n.title, e.title);
      default:
        return s(i, r);
    }
  });
};
let getChatModelIds = (e) =>
  e.selectedMultimodelIDs?.length > 1 ? e.selectedMultimodelIDs : [e.model];
import { createChatSidebar } from "./ChatPageParts/ChatSidebar.jsx";
let ChatSidebar = createChatSidebar();
import "./ChatPageParts/FirstSyncScreenView.jsx";
import "./ChatPageParts/AdminSessionExpiredDialogView.jsx";
import "./ChatPageParts/AdminAuthDialog.jsx";
let useEnabledPluginsMap4 = LocalState("useEnabledPluginsMap");
import "./ChatPageParts/PluginsDialogView.jsx";
function joinClassNames6(...e) {
  return e.filter(Boolean).join(" ");
}
import "./ChatPageParts/AgentSelector.jsx";
let useSyncSettingsEnabledMap2 = LocalState("useSyncSettingsEnabledMap");
let useMemorySettings2 = LocalState("useMemorySettings");
let revokeBlobUrls = (e) => {
  e.forEach((e) => {
    let t = "string" == typeof e ? e : e.metadata?.memoryBlobURL;
    t?.startsWith("blob:") && URL.revokeObjectURL(t);
  });
};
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
let mn = {
  id: "fWsBTs",
};
import "./ChatPageParts/ShareAgent.jsx";
let guidePagePatterns = [
  "/guide",
  "/guide/[provider]/[modelID]",
  "/self-hosted-ai",
  "/self-hosted-ai/[tool]",
  "/self-hosted-ai/[tool]/[model]",
  "/skills",
  "/skills/[skill]",
  "/mcp",
  "/mcp/[mcp]",
];
let DYNAMIC_ROUTE_SEGMENT_PATTERN = /^\[[^\]/]+\]$/;
function splitRouteSegments(e) {
  return e.split("?")[0].split("#")[0].split("/").filter(Boolean);
}
var SiteLocaleAndPathUtilitiesApi = SiteLocaleAndPathUtilitiesApiImport;
import "./ChatPageParts/PageMetadata.jsx";
let useSidebarColorHue2 = LocalState("useSidebarColorHue");
import "./ChatPageParts/SidebarColorDialogView.jsx";
function SpeechSettingsDialogView({ open, setOpen }) {
  let s = useChatRuntimeContext();
  return (
    <AppDialog
      data-element-id="speech-settings-dialog"
      wide={true}
      open={open}
      setOpen={setOpen}
      showCloseButton={false}
      delayMount={true}
    >
      <h2 className="text-center text-xl font-bold">
        <Trans id="CZer2q" />
      </h2>
      <hr className="my-4" />
      <SpeechVolumeSettings
        showOpenAI={
          !s.serverHostConfig?.managed ||
          isChatFeatureEnabled(
            "useOpenAITextToSpeech",
            s.serverHostConfig?.chatFeatures,
          )
        }
        showElevenLabs={
          !s.serverHostConfig?.managed ||
          isChatFeatureEnabled(
            "useElevenLabsTextToSpeech",
            s.serverHostConfig?.chatFeatures,
          )
        }
      />
      <div className="text-center mt-4">
        <button
          data-element-id="speech-settings-done-button"
          onClick={() => setOpen(false)}
          type="submit"
          className="inline-flex items-center px-4 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2"
        >
          <span>
            <Trans id="DPfwMq" />
          </span>
        </button>
      </div>
    </AppDialog>
  );
}
let useLastDismissedSyncErrorAt = LocalState("useLastDismissedSyncErrorAt");
import "./ChatPageParts/SyncErrorDialogView.jsx";
let useInstallMobileTipDismissed = LocalState("useInstallMobileTipDismissed");
import "./ChatPageParts/MobileAppTipDismissButtonView.jsx";
function ProfileLeafIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...a
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...a}
    >
      <g fill="currentColor">
        <path
          d="M9 7.25049C10.519 7.25049 11.75 6.01949 11.75 4.50049C11.75 2.98149 10.519 1.75049 9 1.75049C7.481 1.75049 6.25 2.98149 6.25 4.50049C6.25 6.01949 7.481 7.25049 9 7.25049Z"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M10.75 17.2505C10.75 17.2505 11.432 11.2595 17.25 10.7505C15.82 12.4405 17.25 15.7505 13.5 15.7505"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M11.2464 10.1799C10.5491 9.9079 9.79449 9.75049 8.99999 9.75049C6.44899 9.75049 4.26099 11.2805 3.29099 13.4705C2.92599 14.2955 3.37799 15.2444 4.23799 15.5157C5.21209 15.8233 6.46019 16.0853 7.88779 16.1856"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
}
let useUserProfiles5 = LocalState("useUserProfiles");
let mO = {
  id: "MLMCnb",
};
import "./ChatPageParts/ProfileSettings.jsx";
function NewVersionAlertView({ children }) {
  let [t, s] = React.useState(false);
  return (
    <div
      data-element-id="new-version-alert"
      className="flex items-center gap-3 rounded-xl bg-blue-50 p-2.5 ring-1 ring-inset ring-blue-100 dark:bg-blue-500/10 dark:ring-blue-400/20"
    >
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white">
        <RefreshIcon className="h-4 w-4" aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-slate-900 dark:text-white">
          <Trans id="XXMPw3" />
        </p>
        {children}
      </div>
      <ThemedButton
        data-element-id="new-version-reload-button"
        disabled={t}
        onClick={() => {
          s(true);
          setTimeout(() => {
            window.location.reload();
          }, 100);
        }}
        className="!h-8 shrink-0 !rounded-lg !px-3 !text-xs"
      >
        {t ? <LoadingSpinner className="h-3.5 w-3.5" /> : null}
        <Trans id="9OQ7v2" />
      </ThemedButton>
    </div>
  );
}
let changelogLabelClasses = {
  New: "bg-green-600/10 text-green-700 dark:bg-green-400/10 dark:text-green-400",
  Improved: "bg-sky-600/10 text-sky-700 dark:bg-sky-400/10 dark:text-sky-400",
  Fixed:
    "bg-purple-600/10 text-purple-700 dark:bg-purple-400/10 dark:text-purple-400",
};
let changelogLabelMessages = {
  New: {
    id: "isRobC",
  },
  Improved: {
    id: "5j51A1",
  },
  Fixed: {
    id: "TpqW74",
  },
};
import "./ChatPageParts/WorkspaceChangelogUpdateLinkView.jsx";
let changelogSkeletonRows = [
  {
    id: "first",
    titleWidth: "w-4/5",
    summaryWidth: "w-3/4",
  },
  {
    id: "second",
    titleWidth: "w-3/5",
    summaryWidth: "w-2/3",
  },
  {
    id: "third",
    titleWidth: "w-2/3",
    summaryWidth: "w-5/6",
  },
  {
    id: "fourth",
    titleWidth: "w-3/4",
    summaryWidth: "w-3/5",
  },
  {
    id: "fifth",
    titleWidth: "w-1/2",
    summaryWidth: "w-4/5",
  },
];
import "./ChatPageParts/VisibleView.jsx";
function ArrowUpRightIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...a
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...a}
    >
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <line x1="14.25" y1="3.75" x2="3.75" y2="14.25" />
        <path d="M14.25,9.76c-1.562-3.388,0-6.01,0-6.01,0,0-2.622,1.562-6.01,0" />
      </g>
    </svg>
  );
}
function NewspaperIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...a
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...a}
    >
      <g fill="currentColor">
        <path
          d="M3.25 15.25H14.75C15.578 15.25 16.25 14.578 16.25 13.75V2.75H4.75V13.75C4.75 14.578 4.078 15.25 3.25 15.25Z"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M3.25 15.25C2.422 15.25 1.75 14.578 1.75 13.75V6.75"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M7.75 7.25H13.25"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M7.75 10.25H13.25"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
}
import "./ChatPageParts/WorkspaceUpdates.jsx";
let CHANGELOG_URL = "https://feedback.typingmind.com/changelog/";
let mF = `${CHANGELOG_URL}feed.json`;
let mB = {
  dx: "de",
};
let mq = (e) => {
  try {
    let uRL = new URL(e);
    if (
      "https://feedback.typingmind.com" === uRL.origin &&
      uRL.pathname.startsWith("/changelog/")
    )
      return uRL.href;
  } catch {}
  return CHANGELOG_URL;
};
let mW = (e) => (Array.isArray(e) ? e.filter((e) => "string" == typeof e) : []);
let mH = async (e) => {
  let t = await fetch(e, {
    signal: AbortSignal.timeout(15e3),
  });
  if (!t.ok) throw Error("Could not load changelog");
  let s = await t.json();
  if (!Array.isArray(s.items)) throw Error("Invalid changelog feed");
  let a = s.items
    .filter((e) => "string" == typeof e?.title && e.title.trim())
    .map((e) => {
      let t = mW(e.tags).slice(0, 2),
        s = mW(e._typingmind?.tag_labels).slice(0, 2),
        a = s.length === t.length;
      return {
        id: e.id || e.url || e.title,
        title: e.title,
        summary: "string" == typeof e.summary ? e.summary : "",
        url: mq(e.url),
        publishedAt: Date.parse(e.date_published) || 0,
        tags: t,
        tagLabels: a ? s : t,
      };
    })
    .sort((e, t) => t.publishedAt - e.publishedAt);
  return {
    homeURL: mq(s.home_page_url),
    updates: a,
  };
};
let mG = async (e) => {
  let t = await mH(e);
  if (!t.updates.length) throw Error("Empty changelog feed");
  return t;
};
let mK = new Map();
let mV = ({ feedURL, fetchFeed }) => {
  if (!mK.has(feedURL)) {
    let s = fetchFeed(feedURL).catch((t) => {
      mK.get(feedURL) === s && mK.delete(feedURL);
      throw t;
    });
    mK.set(feedURL, s);
  }
  return mK.get(feedURL);
};
let m$ = async () => ({
  ...(await mV({
    feedURL: mF,
    fetchFeed: mH,
  })),
  isFallback: false,
});
let fetchChangelogFeed = async ({ locale } = {}) => {
  let t,
    s =
      ((t = mB[locale] || locale),
      SiteLocaleAndPathUtilities.PREFIXED_SITE_LOCALES.includes(t) ? t : null);
  if (!s) return m$();
  try {
    return {
      ...(await mV({
        feedURL: `${CHANGELOG_URL}feed.${s}.json`,
        fetchFeed: mG,
      })),
      isFallback: false,
    };
  } catch {
    return {
      ...(await m$()),
      isFallback: true,
    };
  }
};
let LAST_VERSION_DATE_KEY = "TM_LAST_VERSION_DATE";
import "./ChatPageParts/ChangelogButton.jsx";
function SyncStatusIndicator() {
  let { syncStatus } = useSession();
  return "scheduled" === syncStatus ? (
    <div className="w-2 h-2 rounded-full bg-orange-500" />
  ) : "started" === syncStatus ? (
    <div className="bg-green-600 w-3 h-3 rounded-full flex items-center justify-center">
      <div className="animate-spin ">
        <SyncIcon className=" text-white scale-x-[-1] " />
      </div>
    </div>
  ) : "error" === syncStatus ? (
    <div className="w-2 h-2 rounded-full bg-red-500">
      {" "}
      <div className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
    </div>
  ) : null;
}
import "./ChatPageParts/LicenseUserUpgradeButtonView.jsx";
function UserView({ user }) {
  return user ? (
    <div className="text-sm text-start pt-1 pb-1">
      <div className="block font-semibold mb-0.5 text-white/80">
        <span className={""}>
          {user.profile?.firstName && user.profile?.lastName ? (
            `${[user.profile?.firstName, user.profile?.lastName].join(" ")}`
          ) : (
            <Trans id="qhwV2C" />
          )}
        </span>
      </div>
      <div className="break-all text-xs text-white/50">
        {user?.externalUserData?.provider ? (
          <span className="text-sm">
            <Trans
              id="twilsj"
              values={{
                0: user.externalUserData?.provider,
              }}
              components={{
                0: <span className="capitalize" />,
              }}
            />
          </span>
        ) : (
          user.email || user.externalUserID
        )}
      </div>
    </div>
  ) : null;
}
import { SystemThemeIcon } from "./ChatPageParts/SystemThemeIcon.jsx";
function DarkModeButtonView() {
  let { themeMode, setThemeMode } = Theme();
  return (
    <button
      onClick={() =>
        setThemeMode(
          "light" === themeMode
            ? "dark"
            : "dark" === themeMode
              ? "system"
              : "light",
        )
      }
      type="button"
      data-element-id="dark-mode-button"
      className="cursor-default bg-white/20 text-white group flex items-center justify-center rounded-md px-2 py-1 text-xs hover:bg-white/40 transition-all space-x-2"
    >
      {"dark" === themeMode ? (
        <MoonIcon
          data-tooltip-id="global"
          data-tooltip-content={i18n._({
            id: "WhnWdJ",
          })}
          className="h-4 w-4"
        />
      ) : "light" === themeMode ? (
        <SunIcon
          data-tooltip-id="global"
          data-tooltip-content={i18n._({
            id: "yTmIDf",
          })}
          className="w-4 h-4"
        />
      ) : "system" === themeMode ? (
        <SystemThemeIcon
          data-tooltip-id="global"
          data-tooltip-content={i18n._({
            id: "ide_cZ",
          })}
          className="w-4 h-4"
        />
      ) : null}
    </button>
  );
}
function SendFeedbackButtonView({
  link: link2 = "mailto:feedback@typingmind.com",
}) {
  let [t, s] = React.useState(false);
  return (
    <div>
      <button
        data-element-id="send-feedback-button"
        onClick={() => s(true)}
        type="button"
        className="cursor-default px-4 py-2 w-full text-white/80 rounded-md text-start hover:bg-white/20 transition-colors bg-white/10 flex items-center justify-start gap-2"
      >
        <FeedbackIcon className="h-4 w-4" aria-hidden="true" />
        <span>
          <Trans id="PDCXEl" />
        </span>
      </button>
      <AppDialog data-element-id="feedback-dialog" open={t} setOpen={s}>
        <div className="text-center">
          <h2 className="text-xl font-semibold text-center">
            <Trans id="PDCXEl" />
          </h2>
          <p className="my-4">
            <Trans id="OZbbiL" />
          </p>
          <p className="my-4">
            <a
              data-element-id="feedback-link"
              href={link2}
              className="text-blue-600 hover:underline"
              target="_blank"
              rel="noreferrer noopener"
            >
              {link2.startsWith("mailto:") ? link2.slice(7) : link2}
            </a>
          </p>
        </div>
      </AppDialog>
    </div>
  );
}
import { createLocaleFlags } from "./ChatPageParts/localeFlags.jsx";
let localeFlags = createLocaleFlags();
function getLocaleFlag(e) {
  return localeFlags[e] || null;
}
let he = {
  small: "w-5",
  medium: "w-6",
};
function LocaleView({ locale, size = "medium", className }) {
  let _Viewa4 = getLocaleFlag(locale);
  return _Viewa4 ? (
    <_Viewa4
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMidYMid slice"
      className={joinClassNames(
        "block aspect-[3/2] h-auto shrink-0 rounded-sm outline outline-1 -outline-offset-1 outline-black/15",
        he[size],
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
function AdminSupportButtonView({ link: link2, compact }) {
  let [s, a] = React.useState(false);
  return (
    <div>
      <button
        data-element-id="admin-support-button"
        onClick={() => a(true)}
        type="button"
        className="cursor-default px-4 py-2 w-full text-white/80 rounded-md text-start hover:bg-white/20 transition-colors bg-white/10 flex items-center justify-start gap-2"
      >
        <HelpCircleIcon className="h-4 w-4" aria-hidden="true" />
        {compact ? null : (
          <span>
            <Trans id="GNJ1kd" />
          </span>
        )}
      </button>
      <AppDialog
        data-element-id="admin-support-dialog"
        open={s}
        setOpen={a}
        max={true}
      >
        <h2 className="text-2xl mb-10 text-center font-bold">
          <Trans id="GNJ1kd" />
        </h2>
        <iframe
          src={link2}
          style={{
            height: 600,
          }}
          className="w-full"
        />
      </AppDialog>
    </div>
  );
}
function WorkspaceQuickSyncButtonView() {
  let { sync, syncLoading, syncStatus } = useSession();
  return syncLoading ||
    "started" === syncStatus ||
    "scheduled" === syncStatus ||
    "error" === syncStatus ? null : (
    <button
      data-element-id="workspace-quick-sync-button"
      onClick={(t) => {
        t.stopPropagation();
        sync();
      }}
      data-tooltip-id="global"
      data-tooltip-content={i18n._({
        id: "lb_UU4",
      })}
      className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-white/20 transition text-white/70 hover:text-white cursor-default"
    >
      <span className="-scale-x-100">
        <SyncIcon className="w-5 h-5" />
      </span>
    </button>
  );
}
import "./ChatPageParts/UserPanel.jsx";
import "./ChatPageParts/WorkspaceProfileButtonView.jsx";
function BlocksIcon({ className = "", width = "18px", height = "18px", ...a }) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...a}
    >
      <g fill="currentColor">
        <path
          d="M7.75,10.25V4.75h-3.5c-1.105,0-2,.895-2,2v7c0,1.105,.895,2,2,2h7c1.105,0,2-.895,2-2v-3.5H7.75Z"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M10.75,1.75h3.5c1.104,0,2,.896,2,2v3.5h-5.5V1.75h0Z"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="2.25"
          x2="7.75"
          y1="10.25"
          y2="10.25"
        />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="7.75"
          x2="7.75"
          y1="15.75"
          y2="10.25"
        />
      </g>
    </svg>
  );
}
function MirrorInRtlWidthView2({
  className = "",
  mirrorInRtl = true,
  width = "18px",
  height = "18px",
  ...n
}) {
  return (
    <svg
      className={mirrorInRtl ? `rtl:-scale-x-100 ${className}` : className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...n}
    >
      <g fill="currentColor">
        <polyline
          fill="none"
          points="12.5 12.25 15.75 9 12.5 5.75"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="15.75"
          x2="2.25"
          y1="9"
          y2="9"
        />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="9.25"
          x2="2.25"
          y1="14.75"
          y2="14.75"
        />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="9.25"
          x2="2.25"
          y1="3.25"
          y2="3.25"
        />
      </g>
    </svg>
  );
}
function ProcessorChipIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...a
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...a}
    >
      <g fill="currentColor">
        <rect
          height="6"
          width="6"
          fill="currentColor"
          rx=".75"
          ry=".75"
          x="6"
          y="6"
        />
        <path
          d="M16.25,9.75c.414,0,.75-.336,.75-.75s-.336-.75-.75-.75h-1.25v-1.75h1.25c.414,0,.75-.336,.75-.75s-.336-.75-.75-.75h-1.367c-.26-.911-.972-1.623-1.883-1.883V1.75c0-.414-.336-.75-.75-.75s-.75,.336-.75,.75v1.25h-1.75V1.75c0-.414-.336-.75-.75-.75s-.75,.336-.75,.75v1.25h-1.75V1.75c0-.414-.336-.75-.75-.75s-.75,.336-.75,.75v1.367c-.911,.26-1.623,.972-1.883,1.883H1.75c-.414,0-.75,.336-.75,.75s.336,.75,.75,.75h1.25v1.75H1.75c-.414,0-.75,.336-.75,.75s.336,.75,.75,.75h1.25v1.75H1.75c-.414,0-.75,.336-.75,.75s.336,.75,.75,.75h1.367c.26,.911,.972,1.623,1.883,1.883v1.367c0,.414,.336,.75,.75,.75s.75-.336,.75-.75v-1.25h1.75v1.25c0,.414,.336,.75,.75,.75s.75-.336,.75-.75v-1.25h1.75v1.25c0,.414,.336,.75,.75,.75s.75-.336,.75-.75v-1.367c.911-.26,1.623-.972,1.883-1.883h1.367c.414,0,.75-.336,.75-.75s-.336-.75-.75-.75h-1.25v-1.75h1.25Zm-4,3.75H5.75c-.689,0-1.25-.561-1.25-1.25V5.75c0-.689,.561-1.25,1.25-1.25h6.5c.689,0,1.25,.561,1.25,1.25v6.5c0,.689-.561,1.25-1.25,1.25Z"
          fill="currentColor"
        />
      </g>
    </svg>
  );
}
let FillSecondaryfillView9 = function ({
  fill = "currentColor",
  secondaryfill,
  width = "1em",
  height = "1em",
  ...n
}) {
  secondaryfill = secondaryfill || fill;
  return (
    <svg
      height={height}
      width={width}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...n}
    >
      <g fill={fill}>
        <path
          d="M9 1C7.48079 1 6.25 2.23079 6.25 3.75C6.25 5.26921 7.48079 6.5 9 6.5C10.1247 6.5 11.0914 5.82539 11.5176 4.85858C12.7917 5.51622 13.7764 6.65755 14.228 8.03861C14.3568 8.4323 14.7803 8.64709 15.174 8.51835C15.5677 8.38961 15.7825 7.96609 15.6537 7.57239C15.0216 5.63925 13.5721 4.07776 11.7126 3.2951C11.4959 1.9925 10.3642 1 9 1Z"
          fill={fill}
          fillRule="evenodd"
        />
        <path
          d="M4.90392 6.07739C5.1805 5.76904 5.15474 5.29487 4.84639 5.01829C4.53804 4.74172 4.06387 4.76747 3.78729 5.07582C2.42908 6.59007 1.80174 8.62671 2.05401 10.6283C1.44318 11.1326 1.05399 11.8957 1.05399 12.75C1.05399 14.2692 2.28477 15.5 3.80399 15.5C5.3232 15.5 6.55399 14.2692 6.55399 12.75C6.55399 11.2308 5.3232 10 3.80399 10C3.70312 10 3.60352 10.0054 3.50547 10.016C3.43752 8.58356 3.93345 7.15935 4.90392 6.07739Z"
          fill={fill}
          fillRule="evenodd"
        />
        <path
          d="M14.196 10C12.6768 10 11.446 11.2308 11.446 12.75C11.446 13.3586 11.6435 13.9209 11.978 14.3763C10.7705 15.1522 9.28811 15.4343 7.86466 15.1337C7.45939 15.0481 7.06146 15.3073 6.97587 15.7125C6.89028 16.1178 7.14944 16.5157 7.55471 16.6013C9.54641 17.022 11.6253 16.5477 13.2339 15.3271C13.5333 15.4389 13.8575 15.5 14.196 15.5C15.7152 15.5 16.946 14.2692 16.946 12.75C16.946 11.2308 15.7152 10 14.196 10Z"
          fill={secondaryfill}
          fillRule="evenodd"
        />
      </g>
    </svg>
  );
};
function UserGroupIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...a
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...a}
    >
      <g fill="currentColor">
        <circle cx="9" cy="7" fill="currentColor" r="2.75" />
        <circle cx="4.25" cy="3.25" fill="currentColor" r="2.25" />
        <circle cx="13.75" cy="3.25" fill="currentColor" r="2.25" />
        <path
          d="M13.64,14.481c-.472-2.162-2.424-3.731-4.64-3.731s-4.168,1.569-4.64,3.731c-.189,.864,.348,1.749,1.224,2.013,1.108,.335,2.258,.506,3.416,.506s2.308-.17,3.416-.506c.876-.265,1.413-1.149,1.224-2.013Z"
          fill="currentColor"
        />
        <path
          d="M6.018,10.022c-.782-.771-1.268-1.84-1.268-3.022,0-.166,.03-.323,.049-.484-.132-.007-.262-.015-.406-.019l-.143-.003C2.266,6.494,.538,7.835,.05,9.757c-.224,.881,.331,1.81,1.236,2.072,.613,.178,1.434,.373,2.394,.404,.575-.929,1.386-1.689,2.338-2.21Z"
          fill="currentColor"
        />
        <path
          d="M11.982,10.022c.782-.771,1.268-1.84,1.268-3.022,0-.166-.03-.323-.049-.484,.132-.007,.262-.015,.406-.019l.143-.003c1.984,0,3.712,1.341,4.2,3.263,.224,.881-.331,1.81-1.236,2.072-.613,.178-1.434,.373-2.394,.404-.575-.929-1.386-1.689-2.338-2.21Z"
          fill="currentColor"
        />
      </g>
    </svg>
  );
}
let workspaceTabTextOverrides = {
  ja: {
    "workspace-tab-prompts": "text-[11px]",
    "workspace-tab-plugins": "text-[11px]",
  },
};
import "./ChatPageParts/WorkspaceBar.jsx";
function hC(e) {
  for (var t = 1; t < arguments.length; t++) {
    var s = arguments[t];
    for (var a in s) e[a] = s[a];
  }
  return e;
}
var h_ = (function e(t, s) {
  function a(e, a, n) {
    if (!(typeof document > "u")) {
      "number" == typeof (n = hC({}, s, n)).expires &&
        (n.expires = new Date(Date.now() + 864e5 * n.expires));
      n.expires && (n.expires = n.expires.toUTCString());
      e = encodeURIComponent(e)
        .replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent)
        .replace(/[()]/g, escape);
      var i = "";
      for (var r in n)
        if (n[r]) {
          i += "; " + r;
          true !== n[r] && (i += "=" + n[r].split(";")[0]);
        }
      return (document.cookie = e + "=" + t.write(a, e) + i);
    }
  }
  return Object.create(
    {
      set: a,
      get: function (e) {
        if (!(typeof document > "u" || (arguments.length && !e))) {
          for (
            var s = document.cookie ? document.cookie.split("; ") : [],
              a = {},
              n = 0;
            n < s.length;
            n++
          ) {
            var i = s[n].split("="),
              r = i.slice(1).join("=");
            try {
              var l = decodeURIComponent(i[0]);
              a[l] = t.read(r, l);
              if (e === l) break;
            } catch {}
          }
          return e ? a[e] : a;
        }
      },
      remove: function (e, t) {
        a(
          e,
          "",
          hC({}, t, {
            expires: -1,
          }),
        );
      },
      withAttributes: function (t) {
        return e(this.converter, hC({}, this.attributes, t));
      },
      withConverter: function (t) {
        return e(hC({}, this.converter, t), this.attributes);
      },
    },
    {
      attributes: {
        value: Object.freeze(s),
      },
      converter: {
        value: Object.freeze(t),
      },
    },
  );
})(
  {
    read: function (e) {
      '"' === e[0] && (e = e.slice(1, -1));
      return e.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
    },
    write: function (e) {
      return encodeURIComponent(e).replace(
        /%(2[346BF]|3[AC-F]|40|5[BDE]|60|7[BCD])/g,
        decodeURIComponent,
      );
    },
  },
  {
    path: "/",
  },
);
function hO() {
  return "u" > typeof window;
}
function isMobileDevice() {
  if (hO())
    return (
      window.matchMedia("(hover: none)").matches ||
      navigator.userAgent.toLowerCase().includes("mobile")
    );
}
function isDesktopDevice() {
  if (hO()) return !isMobileDevice();
}
function runContextualHandler(e) {
  var t, s;
  let a = null == (t = e.context) ? void 0 : t.includes("onDesktop"),
    n = null == (s = e.context) ? void 0 : s.includes("onMobile");
  a || n || e.handler();
  a && isDesktopDevice() && e.handler();
  n && isMobileDevice() && e.handler();
}
function addActivityListeners(e) {
  removeActivityListeners(e);
  window.addEventListener("load", e, true);
  window.addEventListener("mousemove", e, true);
  window.addEventListener("mousedown", e, true);
  window.addEventListener("keydown", e, true);
  window.addEventListener("touchstart", e, true);
  window.addEventListener("click", e, true);
  window.addEventListener("scroll", e, true);
}
function removeActivityListeners(e) {
  window.removeEventListener("load", e, true);
  window.removeEventListener("mousemove", e, true);
  window.removeEventListener("mousedown", e, true);
  window.removeEventListener("keydown", e, true);
  window.removeEventListener("touchstart", e, true);
  window.removeEventListener("click", e, true);
  window.removeEventListener("scroll", e, true);
}
function createDebouncedTrigger(e, t = 200) {
  let s;
  return {
    execute(a) {
      clearTimeout(s);
      s = setTimeout(() => e(a), t);
    },
    abort() {
      clearTimeout(s);
    },
  };
}
let exitIntentSettings = {
  cookie: {
    daysToExpire: 30,
    key: "exit-intent",
  },
  desktop: {
    triggerOnIdle: false,
    useBeforeUnload: false,
    triggerOnMouseLeave: true,
    delayInSecondsToTrigger: 10,
  },
  mobile: {
    triggerOnIdle: true,
    delayInSecondsToTrigger: 10,
  },
};
var defineProperty = Object.defineProperty;
var defineProperties = Object.defineProperties;
var getOwnPropertyDescriptors = Object.getOwnPropertyDescriptors;
var getOwnPropertySymbols = Object.getOwnPropertySymbols;
var hasOwnProperty = Object.prototype.hasOwnProperty;
var propertyIsEnumerable = Object.prototype.propertyIsEnumerable;
var hB = (e, t, s) =>
  t in e
    ? defineProperty(e, t, {
        enumerable: true,
        configurable: true,
        writable: true,
        value: s,
      })
    : (e[t] = s);
var hq = (e, t) => {
  for (var s in t || (t = {})) hasOwnProperty.call(t, s) && hB(e, s, t[s]);
  if (getOwnPropertySymbols)
    for (var s of getOwnPropertySymbols(t))
      propertyIsEnumerable.call(t, s) && hB(e, s, t[s]);
  return e;
};
var EventEmitterAdapterApi = EventEmitterAdapterApiImport;
let toPositiveNumber = (e) => (Number.isFinite(e) && e > 0 ? e : 0);
import { createChatController } from "./ChatPageParts/ChatController.jsx";
const ChatController = createChatController();
t = new Map();
s = Promise.resolve();
let chatControllers = {
  has: (e) => t.has(e),
  addChats: async (e) => {
    for (let s of e)
      t.set(s.id, {
        ...s,
        chatID: s.id,
      });
  },
  getChatData: async (e) => t.get(e),
  getChatDataWithLock: (e, a) => {
    let n = s.then(() => a(t.get(e)));
    s = n.catch(() => {});
    return n;
  },
  bulkUpdateChatFields: (e) => {
    let a = s.then(async () => {
      let s = {};
      for (let [a, n] of Object.entries(e)) {
        let e = t.get(a);
        if (!e) continue;
        let i = "function" == typeof n ? await n(e) : n,
          r = {
            ...e,
            ...i,
          };
        t.set(a, r);
        s[a] = r;
      }
      return s;
    });
    s = a.catch(() => {});
    return a;
  },
  deleteChatsByIDs: async (e) => {
    for (let s of e) t.delete(s);
  },
};
var ToolboxSection4 = ToolboxSection4Import;
let hY = "tm_cookie_samesite_migrated";
let hJ = [
  {
    name: "typingmindcloud_token",
    expires: 180,
  },
  {
    name: "org_token",
    expires: 30,
  },
  {
    name: "org_owner_token",
    expires: 30,
  },
];
let useLastRemindedUnsyncedChats2 = LocalState("useLastRemindedUnsyncedChats");
import "./ChatPageParts/UnsyncedChatsDialog.jsx";
import "./ChatPageParts/ModelComparisonDemo.jsx";
let languageSwitcherToneClasses = {
  light:
    "text-slate-700 hover:text-slate-900 hover:bg-slate-900/5 focus-visible:outline-blue-600",
  dark: "text-gray-300 hover:text-white hover:bg-white/10 focus-visible:outline-white",
};
let dropdownAnchorClasses = {
  "bottom end": "top-full end-0 mt-1",
  "bottom start": "top-full start-0 mt-1",
  "top start":
    "bottom-full mb-1 max-md:left-1/2 max-md:-translate-x-1/2 md:start-0",
  top: "bottom-full left-1/2 -translate-x-1/2 mb-1",
};
import "./ChatPageParts/MarketingLanguageSwitcherView.jsx";
let h3 = [
  {
    icon: function ({ className = "", width = "18px", height = "18px", ...a }) {
      return (
        <svg
          className={className}
          width={width}
          height={height}
          viewBox="0 0 18 18"
          xmlns="http://www.w3.org/2000/svg"
          {...a}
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
let footerToolLinks = [
  {
    name: "Model Icons",
    nameMsg: {
      id: "pXB2kb",
    },
    link: "https://custom.typingmind.com/tools/model-icons",
  },
  {
    name: "Generative AI Quiz",
    nameMsg: {
      id: "-blaAK",
    },
    link: "https://custom.typingmind.com/tools/gen-ai-quiz",
  },
  {
    name: "LLM API Cost Estimation",
    nameMsg: {
      id: "ufjBXV",
    },
    link: "https://custom.typingmind.com/tools/estimate-llm-usage-costs",
  },
];
import { createGuideLinks } from "./ChatPageParts/guideLinks.jsx";
let guideLinks = createGuideLinks();
let footerCaseStudyLinks = [
  {
    id: "innogames",
    name: "InnoGames",
    link: "https://custom.typingmind.com/case-studies/innogames",
  },
  {
    id: "agentiiv",
    name: "Agentiiv",
    link: "https://custom.typingmind.com/case-studies/agentiiv",
  },
  {
    id: "traffic-builders",
    name: "Traffic Builders",
    link: "https://custom.typingmind.com/case-studies/traffic-builders",
  },
  {
    id: "atomicobject",
    name: "Atomic Object",
    link: "https://custom.typingmind.com/case-studies/atomicobject",
  },
  {
    id: "mention-me",
    name: "Mention Me",
    link: "https://custom.typingmind.com/case-studies/mention-me",
  },
  {
    id: "pixelmechanics",
    name: "PixelMechanics",
    link: "https://custom.typingmind.com/case-studies/pixelmechanics",
  },
  {
    id: "entrepreneurs-circle",
    name: "Entrepreneurs Circle",
    link: "https://custom.typingmind.com/case-studies/entrepreneurs-circle",
  },
  {
    id: "eugeniuses",
    name: "Eugeniuses",
    link: "https://custom.typingmind.com/case-studies/eugeniuses",
  },
  {
    id: "ask-alpha",
    name: "Mill Pond Research",
    link: "https://custom.typingmind.com/case-studies/ask-alpha",
  },
  {
    id: "ithq",
    name: "ITHQ",
    link: "https://custom.typingmind.com/case-studies/ithq",
  },
  {
    id: "i22",
    name: "i22",
    link: "https://custom.typingmind.com/case-studies/i22",
  },
];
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
let footerCompanyLinks = [
  {
    name: "Company",
    nameMsg: {
      id: "7i8j3G",
    },
    link: "https://custom.typingmind.com/about-us",
  },
  {
    name: "Careers",
    nameMsg: {
      id: "V-D_YP",
    },
    link: "https://custom.typingmind.com/careers",
  },
  {
    name: "Contact",
    nameMsg: {
      id: "jfC_xh",
    },
    link: "/contact",
  },
  {
    name: "Pricing",
    nameMsg: {
      id: "aHCEmh",
    },
    link: "/buy",
  },
  {
    name: "FAQs",
    nameMsg: {
      id: "aJ4pMe",
    },
    link: "/faqs",
  },
  {
    name: "Reseller Program",
    nameMsg: {
      id: "3PpO-2",
    },
    link: "https://custom.typingmind.com/reseller",
  },
  {
    name: "Service Status",
    nameMsg: {
      id: "w4JyzQ",
    },
    link: "https://status.typingmind.ai",
  },
];
let footerLegalLinks = [
  {
    name: "Privacy Policy",
    nameMsg: {
      id: "LcET2C",
    },
    link: "/privacy",
  },
  {
    name: "Terms of Service",
    nameMsg: {
      id: "xowcRf",
    },
    link: "/terms",
  },
  {
    name: "GDPR",
    link: "https://custom.typingmind.com/GDPR",
    newTab: true,
  },
  {
    name: "Data Processing Agreement",
    nameMsg: {
      id: "_qrjU8",
    },
    link: "https://custom.typingmind.com/data-processing-agreement",
  },
  {
    name: "Trust Center",
    nameMsg: {
      id: "tdZpCd",
    },
    link: "https://trust.typingmind.com",
    newTab: true,
  },
  {
    name: "Vulnerability Disclosure Policy",
    nameMsg: {
      id: "v003rO",
    },
    link: "/security",
  },
];
let LandingSpacer = () => <div className="py-16" />;
let currentYear = new Date().getFullYear();
import "./ChatPageParts/PageFooterLinkView.jsx";
import "./ChatPageParts/MarketingFooter.jsx";
import { LandingStatusIcon } from "./ChatPageParts/LandingStatusIcon.jsx";
function DatabaseKeyIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...a
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...a}
    >
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <ellipse cx={9} cy="4.25" rx="6.25" ry="2.25" />
        <line x1="15.25" y1="12.634" x2="15.25" y2="4.25" />
        <path d="M2.75,4.25V13.75c0,1.151,2.402,2.101,5.501,2.234" />
        <path d="M2.75,9c0,1.243,2.798,2.25,6.25,2.25s6.25-1.007,6.25-2.25" />
        <circle cx="12.25" cy="15.25" r="1.5" />
        <line x1="13.75" y1="15.25" x2="17.25" y2="15.25" />
        <line x1="16.25" y1="15.25" x2="16.25" y2="16.5" />
      </g>
    </svg>
  );
}
function SparkleQuillIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...a
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...a}
    >
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <path
          d="M4.493,3.492l-.946-.315-.316-.947c-.102-.306-.609-.306-.711,0l-.316,.947-.946,.315c-.153,.051-.257,.194-.257,.356s.104,.305,.257,.356l.946,.315,.316,.947c.051,.153,.194,.256,.355,.256s.305-.104,.355-.256l.316-.947,.946-.315c.153-.051,.257-.194,.257-.356s-.104-.305-.257-.356Z"
          fill="currentColor"
          data-stroke="none"
          stroke="none"
        />
        <path
          d="M17.658,12.99l-1.263-.421-.421-1.263c-.137-.408-.812-.408-.949,0l-.421,1.263-1.263,.421c-.204,.068-.342,.259-.342,.474s.138,.406,.342,.474l1.263,.421,.421,1.263c.068,.204,.26,.342,.475,.342s.406-.138,.475-.342l.421-1.263,1.263-.421c.204-.068,.342-.259,.342-.474s-.138-.406-.342-.474Z"
          fill="currentColor"
          data-stroke="none"
          stroke="none"
        />
        <circle
          cx="6.75"
          cy="1.75"
          r=".75"
          fill="currentColor"
          data-stroke="none"
          stroke="none"
        />
        <path d="M4.25,13.75v-4.268c0-.53,.211-1.039,.586-1.414L9.72,3.184c1.407-1.407,3.689-1.407,5.096,0h0c1.407,1.407,1.407,3.689,0,5.096l-4.884,4.884c-.375,.375-.884,.586-1.414,.586h-.733" />
        <line x1={2} y1={16} x2="8.75" y2="9.25" />
      </g>
    </svg>
  );
}
function DocumentBlockedIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...a
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...a}
    >
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <line x1="5.75" y1="6.75" x2="7.75" y2="6.75" />
        <line x1="5.75" y1="9.75" x2="10.25" y2="9.75" />
        <path d="M15.16,6.25h-3.41c-.552,0-1-.448-1-1V1.852" />
        <path d="M15.25,8.391v-1.727c0-.265-.105-.52-.293-.707l-3.914-3.914c-.188-.188-.442-.293-.707-.293H4.75c-1.105,0-2,.896-2,2V14.25c0,1.104,.895,2,2,2h3.959" />
        <circle cx={14} cy={14} r="3.25" />
        <line x1="11.702" y1="16.298" x2="16.292" y2="11.708" />
      </g>
    </svg>
  );
}
function PasswordFieldIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...a
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...a}
    >
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <path d="M7.75,13.25H3.75c-1.105,0-2-.895-2-2V6.75c0-1.105,.895-2,2-2H14.25c1.105,0,2,.895,2,2v.25" />
        <circle
          cx="5.5"
          cy={9}
          r={1}
          fill="currentColor"
          data-stroke="none"
          stroke="none"
        />
        <circle
          cx={9}
          cy={9}
          r={1}
          fill="currentColor"
          data-stroke="none"
          stroke="none"
        />
        <rect x="10.75" y="12.25" width={6} height={4} rx={1} ry={1} />
        <path d="M12.25,12.25v-2c0-.828,.672-1.5,1.5-1.5h0c.828,0,1.5,.672,1.5,1.5v2" />
      </g>
    </svg>
  );
}
function SparkleIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...a
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...a}
    >
      <g fill="currentColor">
        <path d="M16.025,8.303l-4.535-1.793-1.793-4.535c-.227-.572-1.168-.572-1.395,0l-1.793,4.535-4.535,1.793c-.286,.113-.475,.39-.475,.697s.188,.584,.475,.697l4.535,1.793,1.793,4.535c.113,.286,.39,.474,.697,.474s.584-.188,.697-.474l1.793-4.535,4.535-1.793c.286-.113,.475-.39,.475-.697s-.188-.584-.475-.697Z" />
      </g>
    </svg>
  );
}
function FadeScaleContainer({ children }) {
  return <div className="mx-auto w-full fade-scale">{children}</div>;
}
function DelayView({ children, className, delay = 1e3, ...a }) {
  let n = React.useMemo(() => React.Children.toArray(children), [children]),
    [i, r] = React.useState(0),
    [l, o] = React.useState(0);
  React.useEffect(() => {
    let e = setTimeout(() => {
      if (i < n.length - 1) r((e) => e + 1);
      else {
        r(0);
        o((e) => e + 1);
      }
    }, delay);
    return () => clearTimeout(e);
  }, [i, delay, n.length]);
  let d = React.useMemo(() => n.slice(0, i + 1).reverse(), [i, n]);
  return (
    <div
      className={joinClassNames("flex flex-col items-center", className)}
      {...a}
    >
      {d.map((e, t) => (
        <FadeScaleContainer key={String(e.key || t) + "-" + l}>
          {e}
        </FadeScaleContainer>
      ))}
    </div>
  );
}
let xv = "Mirel Vasile";
function GradientBackdrop({ className }) {
  return (
    <div
      style={{
        backgroundImage:
          "linear-gradient(239deg,rgba(50,197,255,.08),rgba(224,32,32,.07) 50%,rgba(247,181,0,.07))",
      }}
      className={joinClassNames(
        className,
        "cursor-default flex flex-col items-center gap-6 rounded-3xl max-w-4xl mx-auto p-7 @[1000px]:px-20 @[1000px]:py-16 relative overflow-hidden",
      )}
    >
      <blockquote className="text-lg sm:text-2xl text-slate-900">
        {"❝This is the best ChatGPT client and "}
        <b>I tested so many!</b>
        {" So much better than the OpenAI user interface.❞"}
      </blockquote>
      <div className="items-center justify-center flex gap-3">
        <div className="w-9 sm:w-12 rounded-full overflow-hidden flex-shrink-0 aspect-square">
          <img
            decoding="async"
            src="/assets/landing-page/mirel-vasile.webp"
            alt={xv}
          />
        </div>
        <div className="text-sm sm:text-base flex flex-col text-start text-slate-900">
          <b>{xv}</b>
          <span className="text-xs sm:text-base">
            Co-founder Nextasee and Anticipal
          </span>
        </div>
      </div>
    </div>
  );
}
import "./ChatPageParts/ReversePauseOnHoverView.jsx";
import "./ChatPageParts/IncludeDarkModeView.jsx";
import { createTestimonials } from "./ChatPageParts/testimonials.jsx";
let testimonials = createTestimonials();
import "./ChatPageParts/TestimonialsCarousel.jsx";
let ChatPageView = () => (
  <div className="w-full h-full p-6 flex flex-col justify-center gap-3 mt-5">
    <span className="flex items-center gap-2 text-xs">
      <span className="w-6 h-6 block rounded-full overflow-hidden">
        <img
          loading="lazy"
          decoding="async"
          src="https://custom.typingmind.com/assets/models/claude.webp"
        />
      </span>
      <span className="font-medium">
        <Trans id="mOH1Sj" />
      </span>
    </span>
    <span className="ms-7 flex items-center gap-2 text-xs">
      <LandingStatusIcon />
      <span>
        <Trans id="HSYvAO" />
      </span>
    </span>
    <span className="ps-7 flex flex-col gap-2 w-full">
      <span className="w-2/3 h-2.5 bg-slate-900/5 rounded-full animate-pulse transition-all duration-500" />
      <span className="w-full h-2.5 bg-slate-900/10 rounded-full animate-pulse transition-all duration-500" />
      <span className="w-full h-2.5 bg-slate-900/5 rounded-full animate-pulse transition-all duration-500" />
      <span className="w-3/4 h-2.5 bg-slate-900/10 rounded-full animate-pulse transition-all duration-500" />
      <span className="w-1/2 h-2.5 bg-slate-900/5 rounded-full animate-pulse transition-all duration-500" />
    </span>
  </div>
);
import "./ChatPageParts/DeepResearchDemo.jsx";
let ChatPageView2 = () => (
  <div className="w-full h-full p-6 flex flex-col gap-3 items-center justify-center">
    <span className="bg-slate-900 text-white px-2.5 py-1.5 rounded-full text-xs font-medium">
      <Trans id="fcu9l_" />
    </span>
    <span className="text-xs text-slate-600">
      <Trans id="NXJNUg" />
    </span>
    <span className="flex flex-col gap-2 w-full">
      <span className="w-full h-2.5 bg-slate-900/5 rounded-full animate-pulse transition-all duration-500" />
      <span className="w-2/3 h-2.5 bg-slate-900/10 rounded-full animate-pulse transition-all duration-500" />
      <span className="w-3/4 h-2.5 bg-slate-900/5 rounded-full animate-pulse transition-all duration-500" />
      <span className="w-full h-2.5 bg-slate-900/10 rounded-full animate-pulse transition-all duration-500" />
      <span className="w-1/2 h-2.5 bg-slate-900/5 rounded-full animate-pulse transition-all duration-500" />
    </span>
  </div>
);
let ChatPageView3 = () => (
  <div className="w-full h-full p-6 mt-5 flex items-center justify-center">
    <span className="w-[250px] aspect-[498/160]">
      <img
        loading="lazy"
        decoding="async"
        src="/assets/landing-page/prompt-caching.webp"
      />
    </span>
  </div>
);
import "./ChatPageParts/AlternatingArrows.jsx";
import "./ChatPageParts/ConnectorSetupDemo.jsx";
import { createFeatureGroups } from "./ChatPageParts/featureGroups.jsx";
let featureGroups = createFeatureGroups();
let landingCustomerLogos = [
  {
    name: "Devon Energy",
    src: "/assets/brand-logos/devon-energy.webp",
  },
  {
    name: "Seattle University",
    src: "/assets/brand-logos/seattle-university.webp",
  },
  {
    name: "Gordon Food Service",
    src: "/assets/brand-logos/gordon-food-service.webp",
  },
  {
    name: "Cardone Ventures",
    src: "/assets/brand-logos/cardoneventures.webp",
  },
  {
    name: "StoryTel",
    src: "/assets/brand-logos/storytel.webp",
  },
  {
    name: "InnoGames",
    src: "/assets/brand-logos/innogames.webp",
  },
  {
    name: "MentionMe",
    src: "/assets/brand-logos/mentionme.webp",
  },
  {
    name: "Atomic Object",
    src: "/assets/brand-logos/atomicobject.webp",
  },
  {
    name: "Addi.com",
    src: "/assets/brand-logos/addi.webp",
  },
  {
    name: "DealDash",
    src: "/assets/brand-logos/dealdash-logo.png",
  },
];
let LandingSectionSpacer = () => <div className="py-16" />;
import "./ChatPageParts/LandingSaleBannerButtonView.jsx";
import { LandingPage } from "./ChatPageParts/LandingPage.jsx";
function FeatureGrid({ children, className }) {
  return (
    <div
      className={joinClassNames(
        className,
        "grid max-w-6xl mx-auto w-full auto-rows-[23rem] grid-cols-1 @[1000px]:grid-cols-3 @[600px]:grid-cols-2 gap-3",
      )}
    >
      {children}
    </div>
  );
}
function ContentSectionClassNameTitleSectionClassNameView({
  title: title2,
  className,
  contentSectionClassName,
  titleSectionClassName,
  titleClassName,
  description,
  children,
}) {
  return (
    <div
      className={joinClassNames(
        className,
        "relative bg-white rounded-[23px] group overflow-hidden border border-slate-300 hover:shadow-lg transition-all",
      )}
    >
      <div className="relative z-10 h-full flex flex-col bg-white rounded-2xl ">
        <div className={joinClassNames(contentSectionClassName, "flex-1")}>
          {children}
        </div>
        <div
          className={joinClassNames(
            titleSectionClassName,
            "flex flex-col gap-1 p-4",
          )}
        >
          <div
            className={joinClassNames(
              titleClassName || "text-lg sm:text-xl",
              "text-start font-medium",
            )}
          >
            {title2}
          </div>
          <p className="text-start text-sm text-slate-700">{description}</p>
        </div>
      </div>
    </div>
  );
}
import "./ChatPageParts/ReverseDurationView.jsx";
import "./ChatPageParts/WebSearchDemo.jsx";
let XYView = ({ id: e, x: t, y: s, color, delay, scale }) => (
  <div
    className="pointer-events-none absolute z-20"
    style={{
      left: t,
      top: s,
      opacity: 0,
      animation: `sparkle 0.8s infinite ${delay}s`,
      transform: `scale(${scale}) rotate(75deg)`,
    }}
    key={e}
  >
    <SparkleIcon
      className="w-5 h-5"
      style={{
        color,
      }}
    />
  </div>
);
import "./ChatPageParts/TextColorsView.jsx";
let DATA_URL_PATTERN = /^data:([^,]*),(.*)$/is;
let TEXT_MIME_PATTERN = /^text\/[\w.+-]+$/i;
let PERCENT_ENCODED_BYTE_PATTERN = /^%[0-9a-f]{2}$/i;
let PERCENT_ENCODED_SPLIT_PATTERN = /(%[0-9a-f]{2})/i;
import "./ChatPageParts/InitialContextErrorDialogView.jsx";
import { createSharedLinkSortIcon } from "./ChatPageParts/SharedLinkSortIcon.jsx";
let SharedLinkSortIcon = createSharedLinkSortIcon();
let xY = {
  id: "fWsBTs",
};
import "./ChatPageParts/ManageSharedLinks.jsx";
import "./ChatPageParts/LoginPageBgView.jsx";
import "./ChatPageParts/MfaRequired.jsx";
import "./ChatPageParts/AccountDialogView.jsx";
import "./ChatPageParts/MfaRequiredBannerView.jsx";
function WidthHeightView33({
  className = "",
  width = "18px",
  height = "18px",
  ...a
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...a}
    >
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <circle cx={9} cy={9} r="7.25" />
        <polyline points="9 4.75 9 9 12.25 11.25" />
      </g>
    </svg>
  );
}
let useReviewMetrics = LocalState("useReviewMetrics");
import "./ChatPageParts/ReviewWidget.jsx";
import "./ChatPageParts/ShareFineTuneCopyButtonView.jsx";
import "./ChatPageParts/TextShareCopyButtonView.jsx";
let hiddenToolCallStates = ["respond_to_ai", "hidden"];
import "./ChatPageParts/handleMessagesIsHiddenToolCall.jsx";
let pd = {
  id: "fWsBTs",
};
import "./ChatPageParts/CloudShare.jsx";
let useUserProfiles6 = LocalState("useUserProfiles");
let LazyShareChatHtml = (0, NextDynamic.default)(
  () => import("./chat/ShareChatHtml.jsx").then((m) => m.ShareChatHtmlApi),
  {
    loadableGenerated: {
      modules: [383293],
    },
    loading: DynamicImportReloadButtonView,
  },
);
import { ShareChatLink } from "./ChatPageParts/ShareChatLink.jsx";
function ShareChatDialogView({
  chatID,
  onOpenManageSharedLinks,
  open,
  setOpen,
}) {
  let n = (0, NextRouter.useRouter)();
  return (
    <AppDialog
      data-element-id="share-chat-dialog"
      open={open}
      setOpen={setOpen}
      showCloseButton={false}
      wide={true}
    >
      <ShareChatLink
        onPrint={() => {
          setOpen(false);
          n.push("/share-pdf?id=" + chatID);
        }}
        chatID={chatID}
        onOpenManageSharedLinks={() => {
          setOpen(false);
          onOpenManageSharedLinks();
        }}
        showManageSharedLinks={!!onOpenManageSharedLinks}
      />
      <div className="my-2 text-center">
        <button
          data-element-id="share-chat-close-button"
          onClick={() => setOpen(false)}
          className="text-blue-500 hover:underline disabled:text-gray-500"
        >
          <Trans id="yz7wBu" />
        </button>
      </div>
    </AppDialog>
  );
}
let landingHeroGradient =
  "linear-gradient(45deg, #3b82f6 33%, #2563eb 39%, #1d4ed8 10%, #1d4ed8 45%)";
let landingBenefitMessages = [
  {
    id: "9V4hVS",
  },
  {
    id: "28zCkM",
  },
  {
    id: "8sN1Ws",
  },
  {
    id: "09IGWa",
  },
];
import { LandingHero } from "./ChatPageParts/LandingHero.jsx";
function DescriptionIntroView({
  title: title2,
  description,
  intro,
  ctaText,
  benefits,
}) {
  let [i, r] = React.useState(false);
  return (
    <div className="relative antialiased @container text-center mx-auto">
      <LandingHero
        title={title2}
        description={description}
        intro={intro}
        ctaText={ctaText}
        benefits={benefits}
        onBuyLicense={() => {
          trackVercelEvent("landing-get-lifetime-license-clicked");
          r(true);
        }}
      />
      <LandingPage
        showFooter={false}
        withPopup={false}
        withHero={false}
        open={true}
        setOpen={() => {}}
        onTryNow={() => {}}
        setOpenBuy={() => {
          r(true);
        }}
        showTryFreeButton={false}
        showFloatingTeamAd={false}
        ctaText={ctaText}
      />
      <BuyLicenseDialogView
        setOpenLicenseKey={() => {
          window.location.href = "/#show-license";
        }}
        open={i}
        setOpen={r}
        showAlreadyHasLicense={true}
      />
    </div>
  );
}
import "./ChatPageParts/UnsupportedBrowserDialogView.jsx";
function ThankYouLicenseLinkNotFoundView({ onClose }) {
  return (
    <div data-element-id="thank-you-license-link-not-found">
      <p className="my-2 text-center">
        <Trans id="OcnBBc" />
      </p>
      <p className="my-2 text-center text-slate-600 dark:text-slate-300">
        <Trans id="bHzG7L" />
      </p>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        <ThemedButton
          data-element-id="thank-you-license-link-close-button"
          theme="light-slate"
          onClick={onClose}
        >
          <Trans id="yz7wBu" />
        </ThemedButton>
        <ThemedButton
          as="a"
          href="/license-manager"
          data-element-id="thank-you-license-manager-link"
        >
          <Trans id="PrITul" />
        </ThemedButton>
      </div>
    </div>
  );
}
let pw = {
  id: "UuSE9q",
};
let sleep = (e) => new Promise((t) => setTimeout(t, e));
import "./ChatPageParts/PurchaseConfirmation.jsx";
let LazyAgents = (0, NextDynamic.default)(
  () => import("./Agents.jsx").then((m) => m.AgentsApi),
  {
    loadableGenerated: {
      modules: [843853],
    },
    loading: (e) => <WorkspaceTabSkeletonView {...e} tab="agents" />,
  },
);
let LazyModels = (0, NextDynamic.default)(
  () => import("./Models.jsx").then((m) => m.ModelsApi),
  {
    loadableGenerated: {
      modules: [160591],
    },
    loading: (e) => <WorkspaceTabSkeletonView {...e} tab="models" />,
  },
);
let LazyPlugins = (0, NextDynamic.default)(
  () => import("./Plugins.jsx").then((m) => m.PluginsApi),
  {
    loadableGenerated: {
      modules: [729081],
    },
    loading: (e) => <WorkspaceTabSkeletonView {...e} tab="plugins" />,
  },
);
let LazyFiles = (0, NextDynamic.default)(
  () => import("./Files.jsx").then((m) => m.FilesApi),
  {
    loadableGenerated: {
      modules: [532953],
    },
    loading: (e) => <WorkspaceTabSkeletonView {...e} tab="files" />,
  },
);
let LazyMemories = (0, NextDynamic.default)(
  () => import("./Memories.jsx").then((m) => m.MemoriesApi),
  {
    loadableGenerated: {
      modules: [891765],
    },
    loading: (e) => <WorkspaceTabSkeletonView {...e} tab="memories" />,
  },
);
let LazyTeams = (0, NextDynamic.default)(
  () => import("./Teams.jsx").then((m) => m.TeamsApi),
  {
    loadableGenerated: {
      modules: [103047],
    },
    loading: (e) => <WorkspaceTabSkeletonView {...e} tab="teams" />,
  },
);
let LazyTestPanel = (0, NextDynamic.default)(
  () => import("./TestPanel.jsx").then((m) => m.TestPanelApi),
  {
    loadableGenerated: {
      modules: [269022],
    },
    loading: (e) => <WorkspaceTabSkeletonView {...e} tab="test" />,
  },
);
let LazySettingsPanel = (0, NextDynamic.default)(
  () => import("./SettingsPanel.jsx").then((m) => m.SettingsPanelApi),
  {
    loadableGenerated: {
      modules: [147615],
    },
    loading: (e) => <WorkspaceTabSkeletonView {...e} tab="settings" />,
  },
);
let LazySettings = (0, NextDynamic.default)(
  () => import("./Settings.jsx").then((m) => m.SettingsApi),
  {
    loadableGenerated: {
      modules: [642877],
    },
    loading: (e) => <WorkspaceTabSkeletonView {...e} tab="prompts" />,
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
function ForAdminView({ forAdmin = false }) {
  return (
    <div
      role="alert"
      className={joinClassNames(ERROR_NOTICE_CLASS, "flex items-start gap-2")}
    >
      <ExclamationIcon className="mt-0.5 h-4 w-4 shrink-0" />
      <span>{forAdmin ? <Trans id="5v-u56" /> : <Trans id="1KZwxJ" />}</span>
    </div>
  );
}
function SuspendedOrganization() {
  return (
    <div className="flex items-center justify-center p-4 min-h-screen">
      <div className="w-full max-w-md">
        <ForAdminView />
      </div>
    </div>
  );
}
import { PublicChatGate } from "./ChatPageParts/PublicChatGate.jsx";
if (typeof window !== "undefined") {
  (() => {
    try {
      if (!window.location.href.includes("debug=true")) return;
      window._orginalConsoleDebug ||
        (window._orginalConsoleDebug = window.console.debug);
      window.__DEBUG_LOGS = [];
      window.__DEBUG_WARN_SHOWN = false;
      window.console.debug = (...e) => {
        window.__DEBUG_LOGS.push(e);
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
      if (localStorage.getItem(hY)) return;
      for (let { name, expires } of hJ) {
        let s = JsCookieJsCookie.get(name);
        s &&
          JsCookieJsCookie.set(name, s, {
            expires,
            sameSite: "lax",
            secure: true,
          });
      }
      localStorage.setItem(hY, "1");
    } catch {}
  })();
  removeUnusedOpenRouterImages();
}
export { ChatWorkspace, PublicChatGate, SuspendedOrganization };
export {
  useDontShowStorageLimitPopup,
  ChatUtilitiesApi,
  reviewRatings,
  MirroredView,
  RatingView,
  frequentlyAskedQuestions,
  useLicenseKey,
  eO,
  initializePaddle,
  SharedEnvironmentApi,
  LoadingSpinnerApi,
  testimonialBadgeSources,
  HandleAltView,
  testimonialSourceColorClasses,
  testimonialSourceLogos,
  FillSecondaryfillView,
  useLicenseKey2,
  licensePlans,
  tA,
  AB_LANDING_CTA_KEY,
  readStoredAbVariant,
  AB_PRICING_TIERS_KEY,
  getOrAssignAbVariant,
  pricingLocaleMap,
  paidLicensePlans,
  PercentView,
  discountPercentage,
  PRICING_TOOLTIP_ID,
  NameAltView,
  LocalizedLink,
  LicenseGuarantees,
  KeyIcon,
  WidthHeightView3,
  customerReviews,
  licensePrice,
  pricingSections,
  PricingTooltip,
  WidthHeightView2,
  licenseComparisonRows,
  renderFeatureDescription,
  planFeatures,
  useNewBackgroundBadgeClosed,
  tW,
  ChatRuntimeContextApi,
  smallLabelClasses,
  SpeakerWavesIcon,
  FillSecondaryfillView2,
  iconButtonClasses,
  WidthHeightView5,
  useChatRightPanelWidth,
  Highlight,
  ToolboxSection6,
  ImageIcon,
  joinClassNames2,
  useFinalizeResponseSettings,
  AssistantTypingIcon,
  AnimatedEllipsis,
  FillSecondaryfillView3,
  NarrowResponseIcon,
  WidenResponseIcon,
  PromptView,
  MultiResponseReplyButtonView,
  InputQueueView,
  useWidenMultiResponse,
  useContentWidth,
  BuiltInPluginCatalogApi,
  ToolboxSection3,
  ar,
  TRUST_CONNECTION_EXPIRED_ERRORS,
  handlePathBody,
  MFA_EXPIRED_ERRORS,
  GOOGLE_LOGIN_ERROR_PARAM,
  loginFailedMessage,
  a_,
  CONNECTION_TRUST_DESTINATION_KEY,
  organizationLoginFailedMessage,
  getLoginErrorMessage,
  requestLoginOptions,
  isUserCancelledError,
  ExclamationIcon,
  LoginOauthButtonView,
  keyCodeToKey,
  EMPTY_PINNED_MESSAGES,
  emptyEstimatedCost,
  useKeyboardShortcuts2,
  useHiddenButtons,
  useShowEstimatedCost,
  useShowContextLengthIndicator,
  useShortcutRenderer,
  conversationStartActions,
  ChatVerifiedIcon,
  PinIcon,
  InfoIcon,
  CommentAlertIcon,
  messageActionLabels,
  PlatformShortcut,
  dynamicContextSourceLabels,
  ResultView,
  joinClassNames3,
  useCharacterSettings,
  usePinnedCharacterLayout,
  usePinnedCharacterOrder,
  LayoutSwitcherOptionButtonView,
  Dragging2,
  Dragging,
  LabeledToggleSwitchApi,
  formatTokenCount,
  ClearOutputSettingsButtonView,
  FolderOpenIcon,
  useCustomModels,
  DescriptionActiveView,
  ChatStorageSection8,
  AttachmentContentBuildersApi,
  im,
  FillSecondaryfillView4,
  useFloatingToolbarPosition,
  useEnableFloatingToolbar,
  closestKatexElement,
  FillSecondaryfillView5,
  thinkingEffortOptions,
  CountIconView,
  ChatUploadError,
  PresignedResourceFetchApi,
  useModelsSettings,
  ProviderCatalogApi,
  DocumentExportIcon,
  UsageLimitUtilitiesSection1,
  useFontSize,
  useContentWidth2,
  useCustomNumberMessagesToLoad,
  useProviderSettings,
  ConfettiExplosion,
  useKeyboardShortcuts4,
  compactMessageActions,
  EMPTY_MODEL_IDS,
  useDismissedNewModelIDs,
  useModelPresets,
  ModelPickerSearchInputView,
  UuidUtilitiesApi,
  useKeyboardShortcuts5,
  usePluginPresets,
  useEnabledPluginsMap,
  getEnabledPlugins,
  getPresetPlugins,
  handleEnabledPluginsMapPluginIDs,
  ChatUtilitiesSection1,
  WidthHeightView16,
  usePromptSettings,
  useDraftContent,
  o8,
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
  getAttachmentFiles,
  useOpenEditorClicked,
  useSyncSettingsEnabledMap,
  useShowEstimatedCost2,
  usePinArtifacts,
  hasRoomForSidePanel,
  ChatUploads,
  usePluginOAuthTokens,
  useTitleGenerationSettings,
  o$,
  useEnableBackgroundMode,
  useEnableKB,
  useMemorySettings,
  useContentWidth3,
  useCustomNumberMessagesToLoad2,
  useQueueDelaySeconds,
  useHiddenInputActions,
  useEnableFloatingToolbar2,
  mergeIntoMessageField,
  useDropzone,
  replaceFirstTextPart,
  oy,
  SupportedLocaleCatalogApi,
  handleMessagesMessageUUID,
  joinClassNames4,
  MirrorInRtlWidthView,
  ConversationStart,
  AlignView,
  MemoizedMessageHistory,
  GoogleSearchIcon,
  DuckDuckGoSearchIcon,
  BraveSearchIcon,
  ModelPicker,
  ConversationActions,
  PencilFilledIcon,
  SearchShortcutButtonView,
  composerActionButtonClasses,
  ContentModelView,
  FillSecondaryfillView6,
  LazyCanvas,
  LazyDocumentPreview,
  LazyArtifactsPanel,
  LazyChatFilesPanel,
  WebSearchSourcesDialogView,
  useLicenseKey3,
  DataModeSelectionIcon,
  useUserProfiles2,
  DynamicImportReloadButtonView,
  skeletonBlockClasses,
  NEXT_PUBLIC_NEWSLETTER_CLOUDFLARE_TURNSTILE_SITE_KEY,
  feedbackSupportItems,
  useEnabledPluginsMap3,
  usePluginsFilled,
  useUserPluginSettings2,
  useExampleFilled,
  useFolderList2,
  initialSyncProgress,
  syncPhaseOrder,
  visibleSyncPhases,
  dG,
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
  IMPORT_STEP_PREPARING,
  isEmptyImportData,
  IMPORT_STEP_COMPLETED,
  dQ,
  IMPORT_STEP_ERROR,
  ChatSearchIcon,
  IMPORT_STEP_CONFIRM,
  useSavedSidebarOpen,
  useSavedSidebarWidth,
  useKeyboardShortcuts8,
  c_,
  DepthView,
  FolderPlusIcon,
  FolderMoveIcon,
  normalizeFolderOrder,
  SidebarChatItem,
  folderCollisionDetection,
  c$,
  useUserProfiles4,
  useDismissedUpgradeOfferPromotionIDs,
  ChatStorageSection2,
  GemIcon,
  useSentFirstMessage,
  useDismissedOnboarding,
  joinClassNames5,
  useChatUniqeTags,
  SORT_RECENT_FIRST,
  WidthHeightView21,
  chatFilterSectionHeaderClasses,
  chatFilterRowClasses,
  chatSortOptions,
  chatFilterButtonClasses,
  FolderOptionIcon,
  useLastRemindedUnsyncedChats,
  useFolderCategoryExpanded,
  useFolderList4,
  useDeletedFolderIDs,
  useCompactSidebarLine,
  useSavedFolderOpenState,
  useSelectedChatSortOption,
  useSidebarColorHue,
  sortChatsBySelectedOption,
  getChatModelIds,
  SidebarThemeContainer,
  FillSecondaryfillView7,
  FillSecondaryfillView8,
  DataView,
  NavSecuritySectionView,
  useEnabledPluginsMap4,
  joinClassNames6,
  useSyncSettingsEnabledMap2,
  useMemorySettings2,
  revokeBlobUrls,
  useFolderList5,
  useReferralModalState,
  useRemindBackupDone,
  useLastReminded,
  mn,
  SiteLocaleAndPathUtilitiesApi,
  guidePagePatterns,
  splitRouteSegments,
  DYNAMIC_ROUTE_SEGMENT_PATTERN,
  useSidebarColorHue2,
  useLastDismissedSyncErrorAt,
  useInstallMobileTipDismissed,
  useUserProfiles5,
  mO,
  ProfileLeafIcon,
  changelogLabelMessages,
  changelogLabelClasses,
  changelogSkeletonRows,
  ArrowUpRightIcon,
  NewspaperIcon,
  NewVersionAlertView,
  LAST_VERSION_DATE_KEY,
  fetchChangelogFeed,
  CHANGELOG_URL,
  LocaleView,
  localeNativeNames,
  getLocaleFlag,
  UserView,
  WorkspaceQuickSyncButtonView,
  SyncStatusIndicator,
  AdminSupportButtonView,
  SendFeedbackButtonView,
  DarkModeButtonView,
  workspaceTabTextOverrides,
  MirrorInRtlWidthView2,
  BlocksIcon,
  ProcessorChipIcon,
  FillSecondaryfillView9,
  UserGroupIcon,
  EventEmitterAdapterApi,
  toPositiveNumber,
  useLastRemindedUnsyncedChats2,
  languageSwitcherToneClasses,
  dropdownAnchorClasses,
  LandingSpacer,
  socialLinks,
  h3,
  footerCompanyLinks,
  footerBlogLinks,
  footerLegalLinks,
  teamExamples,
  industryExamples,
  footerCaseStudyLinks,
  footerToolLinks,
  guideLinks,
  currentYear,
  testimonials,
  featureGroups,
  GradientBackdrop,
  LandingSectionSpacer,
  FeatureGrid,
  ContentSectionClassNameTitleSectionClassNameView,
  DelayView,
  landingCustomerLogos,
  ChatPageView3,
  ChatPageView2,
  ChatPageView,
  SparkleQuillIcon,
  DatabaseKeyIcon,
  DocumentBlockedIcon,
  PasswordFieldIcon,
  XYView,
  DATA_URL_PATTERN,
  TEXT_MIME_PATTERN,
  PERCENT_ENCODED_SPLIT_PATTERN,
  PERCENT_ENCODED_BYTE_PATTERN,
  xY,
  SharedLinkSortIcon,
  useReviewMetrics,
  WidthHeightView33,
  hiddenToolCallStates,
  pd,
  useUserProfiles6,
  LazyShareChatHtml,
  landingHeroGradient,
  landingBenefitMessages,
  sleep,
  pw,
  ThankYouLicenseLinkNotFoundView,
  chatControllers,
  useLastOpenedChatID,
  useReopenPreviousChat,
  useLicenseKey4,
  useDeletedChatIDs,
  useLastVerifiedToken,
  useDeletedMemoryIDs,
  defineProperties,
  hq,
  exitIntentSettings,
  getOwnPropertyDescriptors,
  runContextualHandler,
  h_,
  isMobileDevice,
  createDebouncedTrigger,
  removeActivityListeners,
  addActivityListeners,
  isDesktopDevice,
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
  INSTALL_SKILL_PARAM,
  parseGithubSkillUrl,
  PENDING_INSTALL_SKILL_URL_KEY,
  setPendingInstallSkillUrl,
  ToolboxSection4,
  LocalizationApi,
  ReloadAfterDelay,
  DescriptionIntroView,
  ChatSidebar,
  CustomBrandSectionContainerView,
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
  BuyLicenseDialogView,
  BackupSyncDialogView,
  SpeechSettingsDialogView,
  ShareChatDialogView,
  KbWelcomeDialogView,
  TipSlot,
};
