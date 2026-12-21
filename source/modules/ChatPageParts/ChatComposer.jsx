import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { InfoCircleIcon } from "../icons/InfoCircleIcon.jsx";
import { EditPencilIcon } from "../icons/EditPencilIcon.jsx";
import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import { renderChatHeader } from "./ChatComposerViews/ChatHeader.jsx";
import { renderConversationBody } from "./ChatComposerViews/ConversationBody.jsx";
import { renderComposerTextArea } from "./ChatComposerViews/ComposerTextArea.jsx";
import { renderComposerActions } from "./ChatComposerViews/ComposerActions.jsx";
import { renderSendControls } from "./ChatComposerViews/SendControls.jsx";
import {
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
  useShortcutRenderer,
  useEnableFloatingToolbar2,
  mergeIntoMessageField,
  useDropzone,
  replaceFirstTextPart,
  oy,
  ToolboxSection6,
  handleMessagesMessageUUID,
  joinClassNames4,
  ModelPicker,
  ConversationActions,
  PencilFilledIcon,
  composerActionButtonClasses,
  LazyCanvas,
  LazyDocumentPreview,
  LazyArtifactsPanel,
  LazyChatFilesPanel,
  WebSearchSourcesDialogView,
  InputQueueView,
} from "../ChatPage.jsx";
import { AttachmentViewerProvider } from "../chat/AttachmentAndImageViewer.jsx";
import { ImageViewerDialog } from "../chat/AttachmentAndImageViewer.jsx";
import { ModelAndProviderIcons } from "../providers/ModelAndProviderIcons.jsx";
import { fetchPresignedText } from "../attachments/PresignedResourceFetch.jsx";
import { AttachmentAndImageViewer } from "../chat/AttachmentAndImageViewer.jsx";
import {
  CaretDownIcon,
  CloseCircleIcon,
} from "../icons/ReactIconsMediumPack.jsx";
import { ConversationMessages } from "../MessageContent.jsx";
import { AppDialog } from "../Dialog.jsx";
import { getPluginFunctions } from "../ChatStorage.jsx";
import BuiltInPluginCatalog from "../data/BuiltInPluginCatalog.jsx";
import { MEMORY_PLUGIN } from "../agents/MemoryCommandRuntime.jsx";
import { SKILLS_PLUGIN } from "../ChatUtilities.jsx";
import ExampleChatData from "../data/ExampleChatData.jsx";
import SupportedLocaleCatalog from "../data/SupportedLocaleCatalog.jsx";
import { resolveStoredLocale } from "../LocaleCookie.jsx";
import { trackVercelEvent } from "../Account.jsx";
import { createMessageBlock, BLOCK_SOURCE } from "../ChatStorage.jsx";
import { RemoteModelResponseGenerator } from "../ModelResponse.jsx";
import { getBlobPresignTokens } from "../attachments/SyncBlobPresigning.jsx";
import { runPlugin } from "../ModelResponse.jsx";
import { loadSkillResourceFromLocalBlob } from "../ModelResponse.jsx";
import { handleCacheKeyCacheGroup2 } from "../state/ClientCache.jsx";
import { ModelResponseGenerator } from "../ModelResponse.jsx";
import { filterMemoriesByScopes } from "../agents/MemoryCommandRuntime.jsx";
import { uuidv4 } from "../state/UuidUtilities.jsx";
import { getProviderApiType } from "../ProviderCatalog.jsx";
import { LIMIT_BY } from "../providers/UsageLimitUtilities.jsx";
import {
  saveBlob as ChatStorage_y,
  getBlobAsDataURL,
} from "../ChatStorage.jsx";
import {
  filesToAttachments,
  dataUrlToFile,
} from "../attachments/AttachmentContentBuilders.jsx";
import { useClickOutside, useIsFirstRender } from "../ui/InteractionHooks.jsx";
import { OAuthClient } from "../plugins/OAuthClient.jsx";
import { useUserMemories } from "../Session.jsx";
import { DEFAULT_MEMORY_SETTINGS } from "../agents/MemoryCommandRuntime.jsx";
import { SkillArchiveUtilities } from "../agents/SkillArchiveUtilities.jsx";
import { PluginIdentity } from "../plugins/PluginIdentity.jsx";
import { isImageAttachment } from "../attachments/FileFormatAndMimeUtilities.jsx";
import {
  handleContentAttachments,
  ATTACHMENT_REF_TYPE,
  toAttachmentReference,
} from "../chat/AttachmentReferenceResolver.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useSession } from "../Session.jsx";
import {
  CONTEXT_LIMIT_SUMMARY_PROMPT,
  FINALIZE_RESPONSES_PROMPT,
  DEFAULT_CONTENT_WIDTH,
  SEARCH_KB_PLUGIN,
  READ_KB_DOCUMENT_PLUGIN,
  ATTACHMENTS_PLUGIN,
} from "../state/ApplicationConstants.jsx";
import {
  OpenAIChatCompletionsAdapter,
  mergeByName,
} from "../providers/OpenAIChatCompletionsAdapter.jsx";
import { DefaultModelParametersHook } from "../providers/DefaultModelParametersHook.jsx";
import { ProviderSettingsHook } from "../providers/ProviderSettingsHook.jsx";
import { InstalledModelsHook } from "../providers/InstalledModelsHook.jsx";
import {
  getMessageText,
  isChatFeatureEnabled,
  defaultModelId,
  defaultSystemPrompt,
  isAgentPinned,
  getOutputCustomInstructions,
  keyboardShortcuts,
  isHtmlOrMarkdownToolMessage,
  chatTitlePrompt,
  DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD,
  DEFAULT_QUEUE_DELAY_SECONDS,
  DEFAULT_HIDDEN_INPUT_ACTIONS,
  isWideViewport,
  createSyncExecutor,
  parseChatHash,
  defaultExportSelections,
  countOutputSettingsChars,
  _3 as ChatUtilities__3,
  resolveApiOrigin,
  defaultModelParameters as ChatUtilities_defaultModelParameters,
  isSafariBrowser,
  handleHistoryMessagesResponseID,
  pickOutputSettings,
  getToolCallsFromMessage,
} from "../ChatUtilities.jsx";
import { ActivePromotionHook } from "../marketing/ActivePromotionHook.jsx";
import { toast } from "react-hot-toast";
import { i18n as CoreI18n } from "@lingui/core";
import { useLingui, Trans } from "@lingui/react";
import JsCookieJsCookie from "js-cookie";
import { captureMessage, captureException } from "@sentry/browser";
import { Tooltip } from "react-tooltip";
import * as React from "react";
import * as Lodash from "lodash";
import * as NextRouter from "next/router";
import { useKeyboardShortcut } from "./useKeyboardShortcut.jsx";
import { MessageUserAvatarButtonView } from "./MessageUserAvatarButtonView.jsx";
import "react/jsx-runtime";
import "./ProjectInfo.jsx";
import "./ChatTitleMenuContainerView.jsx";
import "./PinnedCharacters.jsx";
import { CurrentCharacter } from "./CurrentCharacter.jsx";
import "./DynamicContextResultsExpandButtonView.jsx";
import "./ContextLengthLimitButtonView.jsx";
import "./BingSearchIcon.jsx";
import "./FallbackSearchIcon.jsx";
import "./ApiKeyProviders.jsx";
import "./CorsErrorEnableProxyButtonView.jsx";
import { BulkChatActions } from "./BulkChatActions.jsx";
import { DelayEnterView } from "./DelayEnterView.jsx";
import { EnabledPlugins } from "./EnabledPlugins.jsx";
import "./ChatSearch.jsx";
import "./AgentCombobox.jsx";
import "./PromptCombobox.jsx";
import "./VoiceInputButtonView.jsx";
import "./ToggleKbButtonView.jsx";
import "./ThinkingEffortButton.jsx";
import "./BackgroundModeButton.jsx";
import { ChatRightPanelView } from "./ChatRightPanelView.jsx";
import { ModelSettingsDialog } from "./ModelSettingsDialog.jsx";
import { ChatLimitsDialog } from "./ChatLimitsDialog.jsx";
import { OutputSettingsDialogView } from "./OutputSettingsDialogView.jsx";
import { ToolCallDetails } from "./ToolCallDetails.jsx";
import { SelectionPanel } from "./SelectionPanel.jsx";
import { SideChat } from "./SideChat.jsx";
import { ChatSnapshotViewerDialogView } from "./ChatSnapshotViewerDialogView.jsx";
import { ShareArtifact } from "./ShareArtifact.jsx";
import { ResponseStatsDialog } from "./ResponseStatsDialog.jsx";
export function ChatComposer({
  chatID,
  overrideBotAvatarURL,
  setOpenBuy,
  onMessagesCountChanged,
  onTemporaryChatStarted = async () => {},
  onNewChatPersisted = async () => {},
  onNewChatRequested = () => {},
  onCreateNewChatInFolder = () => {},
  onNotification = () => {},
  onUnauthorized = () => {},
  sidebarOpen = true,
  sidebarWidth = 0,
  customBrandSection,
  useClientSideModel = true,
  preloadChatData,
  preloadUserData,
  defaultEdittingIndex = -1,
  onChatSelected,
  allowChangeModel,
  orgDefaultModel,
  welcomeMessage,
  showWelcomeMessage,
  chatFeatures,
  orgPrompts,
  footerMessage,
  onSpeechSettingClick,
  allowCustomModel,
  showBuyButton,
  onSidebarMenuClick,
  onCloseDesktopSidebar,
  orgModelSettings,
  systemCharacters,
  systemModels,
  searchTarget,
  authenticated,
  onUserProfileClick,
  defaultSelectedCharacter,
  allowResetCharacter = true,
  requireSelectCharacterBeforeChat,
  onGlobalModelSettingsClick,
  onOpenPluginsSetings,
  onForkChat,
  setOpenCharacterList,
  showNavBar = true,
  onOpenShareChatPopup,
  onExportChat,
  allowToShowCostEstimation,
  showFirstMsgTooltip,
  setShowFirstMsgTooltip,
  orgForcedCharacter,
  initialChatSystemMessage,
  chatController,
  setKBWelcomePopup,
  onRequestCloudLogin,
  onRestoreToNewChat,
  onOpenProjectSettings,
  onEditChatTitle,
  onDeleteChat,
  setCloudStorageExceedPopupData,
  onOpenManageSharedLinks,
}) {
  let ev,
    ew,
    ey,
    ek,
    eN,
    eC,
    e_,
    eO,
    eS = ActivePromotionHook(),
    { percentOff, endDateShort } = eS || {},
    [loading, setLoading] = React.useState(!!chatController?.getIsLoading()),
    [eP, eE] = React.useState(""),
    [eT, eU] = React.useState(""),
    eR = React.useRef(onUnauthorized);
  React.useEffect(() => {
    eR.current = onUnauthorized;
  }, [onUnauthorized]);
  let [draftContent, setDraftContent] = useDraftContent({}),
    eq = preloadChatData ? chatID : "GLOBAL_NEW_CHAT_DRAFT_ID",
    [eW, eH] = React.useState(eq),
    eG = draftContent?.[eW],
    [messages, setMessages] = React.useState(preloadChatData?.messages || []),
    [attachmentRegistry, setAttachmentRegistry] = React.useState(
      preloadChatData?.attachmentRegistry || {},
    ),
    [chatTitle, setChatTitle] = React.useState(
      preloadChatData?.chatTitle || "",
    ),
    [eX, eQ] = React.useState(false),
    [e0, e1] = React.useState(null),
    [e2, e5] = React.useState(false),
    e4 = React.useCallback(
      (e) => {
        chatController.saveMessages(e);
      },
      [chatController],
    ),
    e3 = 0 === messages.length,
    [content, setContent] = React.useState(
      o8(eG) ||
        (defaultEdittingIndex > -1 &&
          getMessageText(messages[defaultEdittingIndex]?.content)) ||
        "",
    ),
    [folderList] = useFolderList([]),
    e8 =
      preloadChatData &&
      folderList.find((e) => e.id === preloadChatData.folderID),
    te = isChatFeatureEnabled("modelSettings", chatFeatures)
      ? e8?.settings?.model
      : null,
    tt = e3 && !te,
    [defaultModel, setDefaultModel] = useDefaultModel(defaultModelId),
    [defaultSystemMessage] = useDefaultSystemMessage(defaultSystemPrompt),
    [customModels2] = useCustomModels2([]),
    [characterSettings2] = useCharacterSettings2({}),
    to = preloadUserData?.userCharacters,
    td =
      0 ===
      React.useMemo(
        () =>
          [...(to || []), ...(systemCharacters || [])]
            .filter(Boolean)
            .filter((e) =>
              isAgentPinned({
                character: e,
                characterSettings: characterSettings2,
              }),
            ),
        [to, systemCharacters, characterSettings2],
      ).length
        ? "center"
        : "top",
    tc = React.useCallback(
      (e) =>
        [...(to || []), ...(systemCharacters || [])].find((t) => t.id === e),
      [to, systemCharacters],
    ),
    {
      getModelInfo,
      getAvailableDefaultModel,
      installedModels,
      setUserInstalledModelIDs,
    } = InstalledModelsHook(),
    {
      getProviderInfoByID,
      getProviderWithSettingsByID,
      checkProviderConfigured,
    } = ProviderSettingsHook(),
    [fallbackCharacter, setFallbackCharacter] = React.useState(() => {
      if (preloadChatData) {
        let e = tc(preloadChatData.character?.id);
        return !e && e3
          ? e8?.settings?.assignedAgentID
            ? tc(e8?.settings?.assignedAgentID)
            : null
          : e;
      }
      return defaultSelectedCharacter || null;
    }),
    ty = () =>
      fallbackCharacter?.isEnforceDefaultModel &&
      fallbackCharacter?.defaultModel
        ? {
            model: fallbackCharacter.defaultModel,
          }
        : allowChangeModel
          ? preloadChatData?.model
            ? {
                model: preloadChatData.model,
                multiModels: preloadChatData?.selectedMultimodelIDs,
              }
            : te
              ? {
                  model: te,
                }
              : {
                  model: getAvailableDefaultModel(),
                  multiModels: Array.isArray(defaultModel)
                    ? defaultModel
                    : null,
                }
          : {
              model: orgDefaultModel,
            },
    [fallbackModel, setFallbackModel] = React.useState(() => ty().model),
    tC = React.useMemo(
      () => customModels2.find((e) => e.id === fallbackModel),
      [customModels2, fallbackModel],
    ),
    t_ = React.useMemo(
      () =>
        tC ||
        getModelInfo(fallbackModel) || {
          ...getModelInfo(getAvailableDefaultModel()),
          isUsingFallbackModel: true,
        },
      [fallbackModel, getModelInfo, tC, getAvailableDefaultModel],
    ),
    [selectedMultimodelIDs, setSelectedMultimodelIDs] = React.useState(() => {
      let { multiModels } = ty(),
        t = (Array.isArray(multiModels) ? multiModels : []).filter((e) =>
          getModelInfo(e),
        );
      return t.length ? t : [t_.id];
    }),
    { defaultModelParameters, setDefaultModelParameters } =
      DefaultModelParametersHook(),
    [streaming] = useStreaming(true),
    [modelsSettings2] = useModelsSettings2({}),
    [thinkingOptions, setThinkingOptions] = useThinkingOptions(null),
    tT = React.useMemo(
      () => ({
        ...defaultModelParameters,
        streaming,
        systemMessage: initialChatSystemMessage || defaultSystemMessage,
        thinkingOptions: thinkingOptions?.enabled
          ? {
              enabled: true,
            }
          : null,
      }),
      [
        defaultModelParameters,
        streaming,
        defaultSystemMessage,
        initialChatSystemMessage,
        thinkingOptions,
      ],
    ),
    tD = React.useCallback(
      (e) => {
        let t = getModelInfo(e),
          s = t?.reasoningSupported || t?.thinkingSupported;
        return {
          ...(t?.streamOutputSupported === false
            ? {
                streaming: false,
              }
            : {}),
          ...(!s
            ? {
                reasoningEffort: null,
              }
            : {}),
          ...(!t?.thinkingSupported
            ? {
                thinkingOptions: null,
              }
            : {}),
        };
      },
      [getModelInfo],
    ),
    tU = React.useCallback(
      ({ model: e, character: t }) => {
        let s = preloadChatData?.chatParams,
          a = OpenAIChatCompletionsAdapter(t),
          n = modelsSettings2[e]?.overrideGlobalParams
            ? modelsSettings2[e].modelParameters
            : null,
          i = tD(e);
        return {
          ...tT,
          ...(s || a || n),
          ...i,
        };
      },
      [tT, tD, modelsSettings2, preloadChatData],
    ),
    {
      streaming: streaming2,
      systemMessage,
      thinkingOptions: thinkingOptions2,
      ...tW
    } = tU({
      model: fallbackModel,
      character: fallbackCharacter,
    }),
    [modelParameters, setModelParameters] = React.useState(tW),
    [streaming3, setStreaming3] = React.useState(streaming2),
    [systemMessage2, setSystemMessage2] = React.useState(systemMessage),
    [estimatedCost, setEstimatedCost] = React.useState(
      preloadChatData?.tokenUsage,
    ),
    [persisted, setPersisted] = React.useState(!!preloadChatData),
    [deltaMessage, setDeltaMessage] = React.useState({}),
    [userProfiles] = useUserProfiles([]),
    st = React.useMemo(
      () => (userProfiles || []).find((e) => e.isCurrent),
      [userProfiles],
    ),
    [enterToSend, setEnterToSend] = useEnterToSend(true),
    [soundMode] = useSoundMode(true),
    [si, sr] = React.useState(
      preloadChatData?.chatParams?.showOutputSettings || "",
    ),
    [outputTone, setOutputTone] = React.useState(
      preloadChatData?.chatParams?.outputTone || "",
    ),
    [outputLanguage, setOutputLanguage] = React.useState(
      preloadChatData?.chatParams?.outputLanguage || "",
    ),
    [outputStyle, setOutputStyle] = React.useState(
      preloadChatData?.chatParams?.outputStyle || "",
    ),
    [outputFormat, setOutputFormat] = React.useState(
      preloadChatData?.chatParams?.outputFormat || "",
    ),
    [outputCustomInstructions, setOutputCustomInstructions] = React.useState(
      getOutputCustomInstructions(preloadChatData?.chatParams),
    ),
    sC = !!(
      outputTone ||
      outputLanguage ||
      outputStyle ||
      outputFormat ||
      outputCustomInstructions
    ),
    [voiceAutoSend] = useVoiceAutoSend(false),
    [sM, sI] = React.useState(false),
    [automaticTitle] = useAutomaticTitle(true),
    [contextSummarySettings] = useContextSummarySettings({
      enabled: true,
      prompt: CONTEXT_LIMIT_SUMMARY_PROMPT,
    }),
    [enhancedRendering] = useEnhancedRendering(true),
    [finalizeResponseSettings2] = useFinalizeResponseSettings2({
      prompt: FINALIZE_RESPONSES_PROMPT,
    }),
    [edittingIndex, setEdittingIndex] = React.useState(defaultEdittingIndex),
    [searchEngine] = useSearchEngine("google"),
    { syncStats } = useSession(),
    [keyboardShortcuts6] = useKeyboardShortcuts6(keyboardShortcuts),
    [skippedMessagesCount, setSkippedMessagesCount] = React.useState(0),
    [showPlayButton] = useShowPlayButton(false),
    [autoSpeech] = useAutoSpeech(false),
    [sY, sJ] = React.useState(false),
    [sZ, sX] = React.useState(false),
    [enabledPluginsMap2] = useEnabledPluginsMap2({}),
    [activatePlugins, setActivatePlugins] = useActivatePlugins(true),
    [userPluginSettings] = useUserPluginSettings({}),
    s5 = useChatRuntimeContext(),
    {
      firstAssistantMessage,
      assistantTitle,
      isAPIKeyOptional,
      exampleChats,
      charactersByMessageLimits = [],
      hasUsageLimits,
      metadata,
      managed,
      allowUserAPIKey,
      showKnowledgeBaseResults,
      currentUser,
    } = s5.serverHostConfig || {},
    ah = currentUser?.externalUserID === "anonymous",
    ax = metadata?.fileUploadMaxTokens,
    ap =
      metadata?.finalizeResponsePrompt?.trim() ||
      finalizeResponseSettings2?.prompt?.trim() ||
      FINALIZE_RESPONSES_PROMPT,
    [af, ag] = React.useState(false),
    [aj, av] = React.useState(false),
    [fontSize2] = useFontSize2("small"),
    [ay, ak] = React.useState(false),
    [aN, aC] = React.useState({
      open: false,
      sources: [],
    }),
    [a_, aO] = React.useState(
      (defaultEdittingIndex > -1 &&
        Array.isArray(messages[defaultEdittingIndex]?.content) &&
        handleContentAttachments({
          content: messages[defaultEdittingIndex].content,
          attachments: attachmentRegistry,
        }).filter((e) => "text" !== e.type)) ||
        getAttachmentFiles(eG) ||
        [],
    ),
    [aS, aL] = React.useState(false),
    [aM, aI] = React.useState(0),
    [aA, aP] = React.useState(new Set()),
    [aE, aT] = React.useState(new Map()),
    aD = React.useMemo(() => {
      let e = 0,
        t = 0;
      for (let s of a_) {
        let a = aE.get(s.id);
        if (a) {
          e += a.progress * a.total;
          t += a.total;
        }
      }
      return t ? Math.floor((e / t) * 100) : 0;
    }, [a_, aE]),
    [inert, setInert] = React.useState(false),
    az = React.useRef(false),
    aF = React.useCallback(() => {
      az.current = false;
      setInert(false);
    }, []),
    [aB, aq] = React.useState(new Set()),
    [aW, aH] = React.useState(false),
    [aG, aK] = React.useState(false),
    aV = !!content && aG,
    [openEditorClicked, setOpenEditorClicked] = useOpenEditorClicked(false),
    [aX, aQ] = React.useState(false),
    [model, setModel] = React.useState(false),
    [syncSettingsEnabledMap] = useSyncSettingsEnabledMap({}),
    [inputQueue, setInputQueue] = React.useState([]),
    [showEstimatedCost2] = useShowEstimatedCost2(false),
    [a6, a7] = React.useState(true),
    [a8, ne] = React.useState(false),
    [pinArtifacts, setPinArtifacts] = usePinArtifacts(true),
    [results, setResults] = React.useState([]),
    ni = isChatFeatureEnabled("allowTemporaryChats", chatFeatures),
    [isTemporaryChat, setIsTemporaryChat] = React.useState(
      () =>
        ni &&
        !preloadChatData &&
        fallbackCharacter?.temporaryChatByDefault === true,
    ),
    { activePanel, openPanel, closePanel } = (function ({
      sidebarOpen: e,
      sidebarWidth: t,
      onCloseDesktopSidebar: s,
    }) {
      let [a, n] = React.useState(null),
        i = React.useCallback(() => n(null), []),
        r = React.useCallback(
          (e) => {
            hasRoomForSidePanel(e, t) || s();
            n(e);
          },
          [s, t],
        );
      React.useEffect(() => {
        let s = () => {
          a && e && !hasRoomForSidePanel(a, t) && i();
        };
        s();
        window.addEventListener("resize", s);
        return () => window.removeEventListener("resize", s);
      }, [a, e, t, i]);
      return {
        activePanel: a,
        openPanel: r,
        closePanel: i,
      };
    })({
      sidebarOpen,
      sidebarWidth,
      onCloseDesktopSidebar,
    }),
    np = activePanel?.type === "draft",
    ng = React.useCallback(() => {
      openPanel({
        type: "draft",
        editingIndex: edittingIndex,
      });
    }, [openPanel, edittingIndex]);
  React.useEffect(() => {
    np && activePanel.editingIndex !== edittingIndex && closePanel();
  }, [np, activePanel, edittingIndex, closePanel]);
  let [nb, nj] = React.useState(null),
    nv = React.useCallback(
      ({ src, alt, name }) =>
        nj({
          src,
          alt,
          name,
        }),
      [],
    ),
    nw = React.useCallback(
      ({ attachment }) => {
        if (isImageAttachment(attachment))
          return void nj({
            attachment,
          });
        let t =
          !!attachment.id && activePanel?.attachment?.id === attachment.id;
        activePanel?.type === "attachment" && t
          ? closePanel()
          : openPanel({
              type: "attachment",
              attachment,
            });
      },
      [activePanel, openPanel, closePanel],
    ),
    ny = activePanel?.type === "chat-info",
    nk = React.useCallback(() => {
      ny
        ? closePanel()
        : openPanel({
            type: "chat-info",
            maxWidth: 450,
          });
    }, [ny, openPanel, closePanel]),
    nN = React.useCallback(
      (e) =>
        openPanel({
          type: "artifacts",
          id: e,
        }),
      [openPanel],
    ),
    {
      selectedArtifact,
      showNextLatestArtifact,
      artifactsGroupsMap,
      artifactVersions,
      selectArtifact,
    } = (function ({
      messages: e,
      selectedArtifactID,
      autoOpenEnabled,
      onSelect,
      onClose,
    }) {
      let i = React.useRef(false),
        r = React.useMemo(
          () =>
            e
              .flatMap((e) =>
                "tm_multi_responses" === e.type
                  ? e.responses.flatMap((e) => e.messages)
                  : e,
              )
              .filter(isHtmlOrMarkdownToolMessage),
          [e],
        ),
        l = React.useMemo(() => {
          let e = new Map();
          for (let t = r.length - 1; t >= 0; t--) {
            let s = r[t],
              a = PluginIdentity(s),
              n = e.get(a);
            n ? n.unshift(s) : e.set(a, [s]);
          }
          return e;
        }, [r]),
        o = React.useMemo(() => {
          let e = new Map();
          for (let t of l.values())
            t.forEach((s, a) => {
              e.set(s.uuid, {
                versionNumber: a + 1,
                versionCount: t.length,
              });
            });
          return e;
        }, [l]),
        d = React.useCallback(
          (e) => {
            r.some((t) => t.uuid === e) && onSelect(e);
          },
          [r, onSelect],
        ),
        c = React.useCallback(() => {
          i.current = true;
        }, []);
      React.useEffect(() => {
        if (i.current) {
          i.current = false;
          r.length &&
            autoOpenEnabled &&
            window.innerWidth >= 1024 &&
            onSelect(r[r.length - 1].uuid);
        }
      }, [r, autoOpenEnabled, onSelect]);
      let u = selectedArtifactID
        ? r.find((e) => e.uuid === selectedArtifactID) || r[r.length - 1]
        : null;
      React.useEffect(() => {
        selectedArtifactID &&
          (u ? u.uuid !== selectedArtifactID && onSelect(u.uuid) : onClose());
      }, [selectedArtifactID, u, onSelect, onClose]);
      return {
        selectedArtifact: u,
        artifactsGroupsMap: l,
        artifactVersions: o,
        selectArtifact: d,
        showNextLatestArtifact: c,
      };
    })({
      messages,
      selectedArtifactID:
        activePanel?.type === "artifacts" ? activePanel.id : null,
      autoOpenEnabled:
        pinArtifacts && (!activePanel || "artifacts" === activePanel.type),
      onSelect: nN,
      onClose: closePanel,
    }),
    nT = React.useRef(
      new ChatUploads({
        chatID,
      }),
    ),
    { allPlugins } = SkillArchiveUtilities({
      preloadedInstalledPlugins: preloadUserData?.installedPlugins,
    }),
    [pluginOAuthTokens, setPluginOAuthTokens] = usePluginOAuthTokens({}),
    [plugin, setPlugin] = React.useState(null),
    [character, setCharacter] = React.useState(() => {
      let e =
        preloadChatData?.messages?.[preloadChatData?.messages?.length - 1]
          ?.inlineCharacterInfo?.id;
      return (e && tc(e)) || null;
    }),
    [titleGenerationSettings] = useTitleGenerationSettings({
      prompt: chatTitlePrompt,
      model: "",
    }),
    [nK, nJ] = o$({
      model: "",
    }),
    [nZ, nX] = React.useState(thinkingOptions2),
    [enableBackgroundMode, setEnableBackgroundMode] =
      useEnableBackgroundMode(false),
    [enableKB, setEnableKB] = useEnableKB(false),
    [memorySettings] = useMemorySettings(DEFAULT_MEMORY_SETTINGS),
    { getLatestUserMemories, getMemoriesByEntity } = useUserMemories(),
    [contentWidth3] = useContentWidth3(DEFAULT_CONTENT_WIDTH),
    [customNumberMessagesToLoad2] = useCustomNumberMessagesToLoad2(
      DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD,
    ),
    [ie, is] = React.useState(null),
    [response, setResponse] = React.useState(null),
    id = React.useRef(new Set()),
    [queueDelaySeconds] = useQueueDelaySeconds(DEFAULT_QUEUE_DELAY_SECONDS),
    [iu, im] = React.useState([]),
    { mcpConnections, getClientSideMCPClient } = OAuthClient(),
    [hiddenInputActions, setHiddenInputActions] = useHiddenInputActions(
      DEFAULT_HIDDEN_INPUT_ACTIONS,
    ),
    [iw, iy] = React.useState(false),
    { renderShortcut } = useShortcutRenderer(),
    [selectMode, setSelectMode] = React.useState(false),
    [selectedMessageUUIDs, setSelectedMessageUUIDs] = React.useState(new Set()),
    iM = React.useMemo(
      () => isChatFeatureEnabled("openInCodePen", chatFeatures),
      [chatFeatures],
    ),
    iI = isChatFeatureEnabled("showMultiResponseInfo", chatFeatures),
    iA =
      chatFeatures?.actionButtons !== false &&
      isChatFeatureEnabled("actionButtons.select-mode", chatFeatures),
    iP = parseInt(customNumberMessagesToLoad2),
    [iE, iR] = React.useState(false),
    [iz, iB] = React.useState(null),
    [enableFloatingToolbar2] = useEnableFloatingToolbar2(true),
    [i0, i1] = React.useState(null),
    [i2, i5] = React.useState(false),
    [snapshotID, setSnapshotID] = React.useState(null),
    i6 = isChatFeatureEnabled("useMemory", chatFeatures),
    i7 = React.useMemo(
      () =>
        i6 && fallbackCharacter
          ? getMemoriesByEntity({
              entity: "agent",
              entityID: fallbackCharacter.id,
            })
          : [],
      [i6, fallbackCharacter, getMemoriesByEntity],
    ),
    i9 = React.useMemo(
      () =>
        i6 && aX?.id
          ? getMemoriesByEntity({
              entity: "agent",
              entityID: aX.id,
            })
          : [],
      [i6, aX?.id, getMemoriesByEntity],
    ),
    i8 = i6 ? memorySettings : null,
    re = React.useCallback(() => {
      setDraftContent((e) => {
        if (!e || !(eW in e)) return e || {};
        let { [eW]: t, ...s } = e;
        return s;
      });
    }, [eW, setDraftContent]),
    rt = React.useCallback(
      (e) => {
        if ("function" == typeof e)
          setContent((t) => {
            let s = e(t);
            "string" != typeof s ||
              -1 !== edittingIndex ||
              isTemporaryChat ||
              setDraftContent((e) =>
                mergeIntoMessageField(e, eW, {
                  content: s,
                }),
              );
            return s;
          });
        else {
          setContent(e);
          "string" != typeof e ||
            -1 !== edittingIndex ||
            isTemporaryChat ||
            setDraftContent((t) =>
              mergeIntoMessageField(t, eW, {
                content: e,
              }),
            );
        }
      },
      [eW, edittingIndex, isTemporaryChat, setDraftContent, setContent],
    );
  React.useEffect(() => {
    -1 !== edittingIndex ||
      isTemporaryChat ||
      setDraftContent((e) =>
        mergeIntoMessageField(e, eW, {
          attachmentFiles: a_,
        }),
      );
  }, [eW, a_, edittingIndex, isTemporaryChat, setDraftContent]);
  React.useEffect(() => {
    isTemporaryChat && re();
  }, [re, isTemporaryChat]);
  React.useEffect(() => {
    if (isTemporaryChat && persisted)
      return () => {
        chatController.stopAllGenerators();
        chatController.destroy();
      };
  }, [chatController, isTemporaryChat, persisted]);
  let divRef = React.useRef(),
    divRef2 = React.useRef(),
    divRef3 = React.useRef(),
    _ViewlSRef = React.useRef(),
    rr = React.useRef(),
    divRef4 = React.useRef(),
    buttonRef = React.useRef(),
    buttonRef2 = React.useRef();
  useClickOutside(divRef, () => sJ(false));
  useClickOutside(divRef2, (e) => {
    buttonRef2.current?.contains(e.target) || sX(false);
  });
  useClickOutside(divRef4, (e) => {
    buttonRef.current?.contains(e.target) || av(false);
  });
  let rc = React.useCallback((e, t = true, s) => {
      if (!divRef3.current) return;
      let a = e;
      a || (a = divRef3.current.scrollHeight);
      divRef3.current.scrollTo({
        top: a,
        behavior:
          (function () {
            try {
              return window.self !== window.top;
            } catch (error) {
              return true;
            }
          })() || !t
            ? void 0
            : "smooth",
      });
    }, []),
    ru = React.useCallback(
      (e, t) => {
        rc(e, false, t);
      },
      [rc],
    ),
    rm = React.useCallback(
      (e = "end", t) => {
        let s = document.querySelectorAll(".response-block")[0];
        rc(
          Math.max(s?.offsetTop - 100 + ("end" === e ? s?.offsetHeight : 0), 0),
          true,
          t,
        );
      },
      [rc],
    ),
    rh = React.useMemo(
      () => Lodash.default.throttle(() => ru(void 0, "throttle_scroll"), 100),
      [ru],
    ),
    rx = React.useCallback(
      ({ model: e, character: t }) => {
        if (!e3) {
          let { streaming: t, reasoningEffort, thinkingOptions: a } = tD(e);
          void 0 !== t && setStreaming3(t);
          void 0 !== reasoningEffort &&
            setModelParameters((e) => ({
              ...e,
              reasoningEffort,
            }));
          void 0 !== a && nX(a);
          return;
        }
        let {
          streaming: s,
          systemMessage: a,
          thinkingOptions: n,
          ...i
        } = tU({
          model: e,
          character: t,
        });
        setModelParameters(i);
        setStreaming3(s);
        nX(n);
        void 0 !== a && setSystemMessage2(a);
      },
      [tD, tU, e3],
    ),
    rp = (e) => {
      setFallbackCharacter(e);
      !persisted && ni && e?.temporaryChatByDefault && setIsTemporaryChat(true);
      let t = fallbackModel;
      if (e?.isEnforceDefaultModel && e?.defaultModel) {
        setFallbackModel((t = e.defaultModel));
        setSelectedMultimodelIDs([t]);
      }
      rx({
        model: t,
        character: e,
      });
    },
    rf = React.useCallback(
      (e) => {
        setFallbackModel(e);
        rx({
          model: e,
          character: fallbackCharacter,
        });
      },
      [fallbackCharacter, rx],
    ),
    rg = {
      ...keyboardShortcuts,
      ...keyboardShortcuts6,
    },
    { getRootProps, isDragActive } = useDropzone({
      onDrop: React.useCallback(
        async (e) => {
          try {
            let t = await filesToAttachments(e, {
                saveBlob: ChatStorage_y,
              }),
              s = t.filter((e) => e instanceof Error).map((e) => e.message);
            if (s.length) {
              let e = s.join(", ");
              toast.error(
                CoreI18n._({
                  id: "n8MJ9m",
                  values: {
                    unsupportedFileNames: e,
                  },
                }),
              );
            }
            let a = [...a_, ...t].filter(Boolean);
            if (ax) {
              let e = a.reduce(
                (e, t) => e + t.metadata?.estimatedTokens || 0,
                0,
              );
              if (a.length > 100)
                throw Error(
                  CoreI18n._({
                    id: "5u-jhV",
                    values: {
                      fileUploadMaxTokens: ax,
                    },
                  }),
                );
              if (e > ax)
                throw Error(
                  CoreI18n._({
                    id: "-mOvod",
                    values: {
                      fileUploadMaxTokens: ax,
                    },
                  }),
                );
            }
            aO(a);
          } catch (error) {
            console.error("error while parsing dropped files:", error);
            let message = error.message;
            toast.error(
              CoreI18n._({
                id: "Uhcg5w",
                values: {
                  errorMessage: message,
                },
              }),
            );
          }
        },
        [a_, ax],
      ),
      noClick: true,
      multiple: true,
      disabled: inert || !isChatFeatureEnabled("uploadDocument", chatFeatures),
    }),
    { i18n } = useLingui(),
    rw = React.useRef(null),
    divRef5 = React.useRef(null),
    divRef6 = React.useRef(null),
    rN = useIsFirstRender(),
    rC = React.useRef(false),
    r_ = (0, NextRouter.useRouter)(),
    query = r_.query,
    rS = isChatFeatureEnabled("communityPrompts", chatFeatures),
    rL = React.useCallback((e) => {
      (e || isWideViewport()) && rw.current?.focus();
    }, []),
    rM = React.useCallback(() => {
      closePanel();
      requestAnimationFrame(() => rL(true));
    }, [closePanel, rL]),
    rI = managed && !allowUserAPIKey,
    rA = !rI,
    rP = !rI,
    rE = messages[messages.length - 1],
    rT = selectedMultimodelIDs.length > 1,
    rD =
      rT &&
      rE &&
      "tm_multi_responses" === rE.type &&
      !rE.primaryResponseID &&
      selectedMultimodelIDs.length === rE.responses.length &&
      Lodash.default.isEmpty(
        Lodash.default.xor(
          selectedMultimodelIDs,
          rE.responses.map((e) => e.model),
        ),
      );
  MountEffectHook(() => {
    let { exec, returnValues } = createSyncExecutor();
    exec(
      () =>
        void (
          defaultModel &&
          orgModelSettings &&
          !orgModelSettings[defaultModel] &&
          !customModels2?.find((e) => e.id === defaultModel) &&
          setDefaultModel(orgDefaultModel)
        ),
    );
    exec(() => {
      let e;
      (e = nT.current).onProgress(aT);
      e.onPendingAttachmentsChanged((e) => {
        aP(new Set(e));
      });
      e.onUploaded(({ attachment, url, blobID }) => {
        aO((a) =>
          a.map((a) =>
            a.id === attachment.id
              ? {
                  ...a,
                  metadata: {
                    ...a.metadata,
                    base64: void 0,
                    localBlobID: void 0,
                  },
                  text: "tm_text_file" === a.type ? void 0 : a.text,
                  sync: {
                    at: new Date(),
                    blobID,
                    url,
                  },
                }
              : a,
          ),
        );
      });
      e.onError((e, t) => {
        t
          ? toast.error(e)
          : toast.error(
              CoreI18n._({
                id: "xC39vd",
                values: {
                  errorMessage: e,
                },
              }),
            );
      });
      e.onUploadFailed(({ attachment, error }) => {
        aF();
        "storage_limit_exceeded" === error &&
          setCloudStorageExceedPopupData?.({
            exceededAttachment: attachment,
          });
        rP
          ? aq((t) => {
              t.add(attachment.id);
              return new Set(t);
            })
          : aO((t) => t.filter((t) => t.id !== attachment.id));
      });
      return () => {
        az.current = false;
        e.clearCallbacks();
      };
    });
    exec(() => {
      rC.current = true;
      return () => {
        rC.current = false;
      };
    });
    exec(() =>
      (function () {
        let e = [],
          t = (t, s) => {
            chatController.on(t, s);
            e.push(() => chatController.off(t, s));
          };
        t("messagesUpdated", (e) => {
          setMessages(e);
        });
        t("attachmentRegistryUpdated", (e) => {
          setAttachmentRegistry(e);
        });
        t("loadingStateUpdated", (e) => {
          setLoading(e);
        });
        t("titleUpdated", (e) => {
          setChatTitle(e);
        });
        t("tokenUsageUpdated", (e) => {
          setEstimatedCost(e);
        });
        if (preloadChatData?.savedControllerState) {
          let { activeResponseGenerators = [] } =
            preloadChatData.savedControllerState;
          activeResponseGenerators.map((e) => {
            if (
              chatController
                .getActiveGenerators()
                .find((t) => t.getID() === e.id)
            )
              return;
            let t = lB({
              generatorID: e.id,
              metadata: e.metadata,
            });
            t.restore(e);
            e.metadata?.type === "GEN_MAIN_CHAT"
              ? chatController.setMainChatGenerator(t)
              : e.metadata?.type === "GEN_MULTI_RESPONSE" &&
                chatController.setMultiResponseGenerator({
                  generator: t,
                  responseID: e.metadata?.responseID,
                  messageUUID: e.metadata?.messageUUID,
                  getErrorMessage: lH,
                });
          });
        }
        chatController.getActiveGenerators().forEach((e) => {
          e.getMetadata()?.type === "GEN_MAIN_CHAT" && lK(e);
        });
        return () => {
          e.forEach((e) => e());
          0 === chatController.getActiveGenerators().length &&
            chatController.destroy();
        };
      })(),
    );
    exec(() => {
      var e;
      let t, s, a, n;
      t = true;
      s = (e) => {
        if (e && e.length) {
          if (t) {
            t = false;
            return;
          }
          lk();
        }
      };
      a = null;
      e = function (e, t) {
        var s;
        return function () {
          clearTimeout(s);
          var a = Array.prototype.slice.call(arguments);
          a.unshift(this);
          s = setTimeout(t.bind.apply(t, a), e);
        };
      };
      n = setTimeout(() => {
        (a = new ResizeObserver(e(500, s))).observe(divRef5.current);
        a.observe(divRef6.current);
      }, 1e3);
      return () => {
        a?.disconnect();
        clearTimeout(n);
      };
    });
    exec(
      () =>
        void (
          content?.length &&
          rw.current?.setSelectionRange(
            content.length,
            content.length,
            "forward",
          )
        ),
    );
    exec(
      () => void (preloadChatData && !dv() && ru(null, "preload_chat_data")),
    );
    exec(() =>
      (function () {
        let { messageId } = parseChatHash(window.location.href);
        if (messageId) {
          let t = messages.findIndex((t) => t.uuid === messageId),
            s = messages[t];
          s && _ViewlSRef.current?.scrollToMessageUUID(s.uuid);
        }
      })(),
    );
    exec(
      () =>
        void setTimeout(() => {
          rL();
        }, 300),
    );
    exec(() => () => id.current.forEach((e) => e()));
    return () => {
      returnValues.forEach((e) => e());
    };
  });
  React.useEffect(() => {
    if (query.message && chatID) {
      rt(query.message);
      r_.replace(
        {
          pathname: "/",
        },
        void 0,
        {
          shallow: true,
        },
      );
    }
  }, [chatID, query.message, r_, rt]);
  let rU =
    t_?.thinkingSupported &&
    isChatFeatureEnabled("showThinkingProcess", chatFeatures);
  React.useEffect(() => {
    rU || nX(null);
  }, [rU, nX]);
  React.useEffect(() => {
    !modelParameters.reasoningEffort && nZ && nX(null);
  }, [modelParameters.reasoningEffort, nZ]);
  let rR =
    syncSettingsEnabledMap.attachments ?? defaultExportSelections.attachments;
  React.useEffect(() => {
    (!isTemporaryChat || rI) &&
      syncStats?.apis?.blobv2 &&
      rR &&
      JsCookieJsCookie.get("typingmindcloud_token") &&
      a_
        .filter(
          (e) =>
            !e.sync &&
            e.type !== ATTACHMENT_REF_TYPE &&
            !attachmentRegistry[e.id] &&
            !aA.has(e.id) &&
            !aB.has(e.id),
        )
        .forEach((e) => {
          nT.current.queueUpload(e, {
            temporary: true,
          });
        });
  }, [a_, attachmentRegistry, rR, syncStats, aA, aB, isTemporaryChat, rI]);
  let rz = searchTarget?.messageIndex ?? -1;
  React.useEffect(() => {
    if (iP && preloadChatData?.messages && -1 !== rz) {
      let e = preloadChatData.messages;
      _ViewlSRef.current?.setVisibleMessagesRange({
        start: Math.max(rz - parseInt(iP / 2), 0),
        end: Math.min(rz + parseInt(iP / 2), e.length - 1),
      });
      setTimeout(() => {
        document.getElementById("highlighted-message")?.scrollIntoView({
          behavior: "smooth",
        });
      }, 100);
    }
  }, [preloadChatData, rz, iP]);
  let rB = React.useMemo(
      () =>
        fallbackCharacter?.avatarURL ||
        t_.iconUrl ||
        overrideBotAvatarURL ||
        void 0,
      [fallbackCharacter?.avatarURL, t_.iconUrl, overrideBotAvatarURL],
    ),
    rq = React.useMemo(() => {
      let e = charactersByMessageLimits
          .filter((e) => e.entity === LIMIT_BY.MODEL && e.entityID === t_.id)
          .map((e) => e.rule.quantity),
        t = charactersByMessageLimits
          .filter(
            (e) =>
              e.entity === LIMIT_BY.CHARACTER &&
              e.entityID === fallbackCharacter?.id,
          )
          .map((e) => e.rule.quantity),
        s = charactersByMessageLimits
          .filter((e) => e.entity === LIMIT_BY.USER)
          .map((e) => e.rule.quantity),
        a = [
          ...e,
          ...t,
          ...charactersByMessageLimits
            .filter((e) => e.entity === LIMIT_BY.ORG)
            .map((e) => e.rule.quantity),
          ...s,
        ];
      return a.length ? Math.min(...a) : 0;
    }, [fallbackCharacter, charactersByMessageLimits, t_]),
    r1 = rq > 0,
    r5 = r1
      ? Math.max(
          rq -
            countOutputSettingsChars({
              outputTone,
              outputLanguage,
              outputStyle,
              outputFormat,
              outputCustomInstructions,
            }),
          0,
        )
      : void 0,
    lh = React.useMemo(
      () =>
        Object.keys(enabledPluginsMap2)
          .filter((e) => enabledPluginsMap2[e]?.enabled)
          .filter(Boolean)
          .map((e) => allPlugins.find((t) => t.id === e))
          .filter(Boolean),
      [enabledPluginsMap2, allPlugins],
    ),
    lx = React.useMemo(() => {
      let e = getProviderInfoByID(t_?.providerID),
        t = getProviderApiType({
          providerInfo: e,
          apiType: t_?.apiType,
        }),
        s = mergeByName(
          t?.supportedParameters || [],
          t_?.supportedParameters || [],
        ).find((e) => "reasoningEffort" === e.name);
      return Array.isArray(s?.options) ? s.options : null;
    }, [getProviderInfoByID, t_]),
    lp = rU && (!lx || lx.some((e) => "none" !== e)),
    lg = React.useCallback(
      (e) => {
        let t = e?.reasoningEffort || null,
          s = e?.enabled
            ? {
                enabled: true,
              }
            : null;
        nX(s);
        setModelParameters((e) => ({
          ...e,
          reasoningEffort: t,
        }));
        if (e3) {
          setThinkingOptions(s);
          setDefaultModelParameters((e) => ({
            ...e,
            reasoningEffort: t,
          }));
        }
      },
      [e3, setDefaultModelParameters, setThinkingOptions],
    ),
    lb = React.useMemo(
      () => (t_.pluginSupported && activatePlugins ? lh : []),
      [t_, activatePlugins, lh],
    ),
    lw = React.useMemo(
      () =>
        messages
          .filter((e) => e.tool_calls?.length)
          .map((e) => e.tool_calls)
          .flat()
          .map((e) => e?.function?.name)
          .filter(Boolean)
          .map((e) => allPlugins.find((t) => t.id === e))
          .map((e) =>
            Lodash.default.pick(e, ["id", "uuid", "title", "emoji", "iconURL"]),
          ),
      [messages, allPlugins],
    ),
    ly = React.useMemo(
      () => ({
        ...modelParameters,
        streaming: streaming3,
        outputTone,
        outputLanguage,
        outputStyle,
        outputFormat,
        outputCustomInstructions,
        showOutputSettings: si,
        systemMessage: systemMessage2,
        thinkingOptions: nZ,
      }),
      [
        modelParameters,
        streaming3,
        outputTone,
        outputLanguage,
        outputStyle,
        outputFormat,
        outputCustomInstructions,
        si,
        systemMessage2,
        nZ,
      ],
    ),
    lk = () => {
      let e = document.querySelectorAll(".dynamic-chat-content-container > *");
      if (0 === e.length) return void aI(1);
      let t = divRef6.current?.offsetHeight || 0,
        s = divRef3.current?.clientHeight || 0,
        a = e[e.length - 1];
      aI(
        Math.max(
          1,
          Math.min(s - t - (a?.offsetHeight || 0) - 100, window.innerHeight),
        ),
      );
    };
  useKeyboardShortcut(
    "/",
    () => {
      rL();
    },
    {
      enableOnFormTags: false,
      preventDefault: true,
    },
  );
  useKeyboardShortcut(
    `mod+alt+${rg.togglePlugins}`,
    () => {
      setActivatePlugins((e) => !e);
    },
    {
      enabled: !inert && !!rg.togglePlugins,
      enableOnFormTags: true,
      preventDefault: true,
    },
  );
  useKeyboardShortcut(
    `mod+alt+${rg.toggleTempChat}`,
    () => {
      setIsTemporaryChat((e) => !e);
      re();
    },
    {
      enabled: !!(
        ni &&
        !inert &&
        rg.toggleTempChat &&
        !isTemporaryChat &&
        !persisted &&
        !e8
      ),
      enableOnFormTags: true,
      preventDefault: true,
    },
  );
  useKeyboardShortcut(
    `mod+alt+${rg.copyLastMessage}`,
    () => {
      let e = getMessageText(rE?.content);
      e && navigator.clipboard.writeText(e);
    },
    {
      enabled: !!rg.copyLastMessage,
      enableOnFormTags: true,
      preventDefault: true,
    },
  );
  useKeyboardShortcut(
    `mod+alt+${rg.openVoiceInput}`,
    () => {
      iy(true);
    },
    {
      enabled: !inert && !!rg.openVoiceInput,
      enableOnFormTags: true,
      preventDefault: true,
    },
  );
  React.useEffect(() => {
    if (!(rN || !chatID || !persisted || isTemporaryChat)) {
      ChatUtilities__3("saveChat");
      chatController.saveChat((e) => ({
        createdAt: e.createdAt || new Date(),
        model: fallbackModel,
        modelInfo: Lodash.default.pick(t_, ["title", "id", "iconUrl"]),
        character: fallbackCharacter
          ? {
              id: fallbackCharacter.id,
              title: fallbackCharacter.title,
              avatarURL: fallbackCharacter.avatarURL,
            }
          : null,
        linkedPlugins: lw,
        chatParams: ly,
        selectedMultimodelIDs,
        updatedAt: new Date(),
        syncedAt: null,
      }));
    }
  }, [ly, fallbackCharacter, t_, fallbackModel, selectedMultimodelIDs, nZ]);
  let lN = React.useCallback(() => {
      iP &&
        _ViewlSRef.current?.setVisibleMessagesRange({
          start: Math.max(messages.length - iP, 0),
          end: 1 / 0,
        });
    }, [iP, messages]),
    lC = (e) =>
      !!e &&
      !!installedModels.find((t) => t.id === e.id) &&
      (!orgModelSettings || !!orgModelSettings[e.id]),
    l_ = lC((ev = getModelInfo(t_.fastCheapFallback))) ? ev : t_,
    lO =
      ((ew = getModelInfo(
        metadata?.chatTitleGenerationModel || titleGenerationSettings?.model,
      )),
      rI ? (lC(ew) ? ew : l_) : ew || l_),
    lL =
      isChatFeatureEnabled("showSideChatModel", chatFeatures) &&
      isChatFeatureEnabled("modelSettings", chatFeatures),
    lM = (() => {
      if (!lL) return t_;
      let e = getModelInfo(nK?.model);
      return rI ? (lC(e) ? e : t_) : e || t_;
    })(),
    lI = async ({ prompt, content: t }) => {
      let s;
      if (-1 === edittingIndex)
        s = messages.concat({
          role: "user",
          content: t,
        });
      else {
        let e = messages[edittingIndex];
        if (!e) return;
        s = messages.slice(0, edittingIndex).concat({
          ...e,
          content: replaceFirstTextPart(e.content, t),
        });
      }
      s = s.concat({
        role: "user",
        content: prompt,
      });
      return await lB({
        metadata: {
          type: "GEN_CANVAS_RESPONSE",
        },
      }).getFirstResponseMessage({
        model: t_.id,
        historyMessages: s,
      });
    },
    lA = () => [
      ...(fallbackCharacter && fallbackCharacter.welcomeMessage
        ? [
            {
              role: "assistant",
              type: "character-welcome-message",
              content: fallbackCharacter.welcomeMessage,
              model: fallbackModel,
              uuid: uuidv4(),
              createdAt: new Date(),
            },
          ]
        : []),
      ...(firstAssistantMessage
        ? [
            {
              role: "assistant",
              type: "org-first-assistant-message",
              content: firstAssistantMessage,
              model: fallbackModel,
            },
          ]
        : []),
    ],
    lP = React.useCallback(
      (e) =>
        [...(to || []), ...(systemCharacters || [])].find((t) => t.title === e),
      [to, systemCharacters],
    ),
    lE = async ({ tags = [] } = {}) => {
      let t = JsCookieJsCookie.get("typingmindcloud_token");
      if (!t) return "Knowledge base is not enabled";
      let s = resolveApiOrigin() || window.location.origin,
        a = await fetch(
          `${s}/api/cloud/knowledge/context?tags=${encodeURIComponent(tags)}`,
          {
            headers: {
              Authorization: `Bearer ${t}`,
            },
          },
        );
      return await a.text();
    },
    lT = async ({ query: e, tags = [] } = {}) => {
      let s = JsCookieJsCookie.get("typingmindcloud_token");
      if (!s) return "Error: Knowledge base is not enabled";
      let a = resolveApiOrigin() || window.location.origin,
        n = await fetch(a + "/api/cloud/knowledge/query", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + s,
          },
          body: JSON.stringify({
            query: e,
            tags,
          }),
        });
      return await n.text();
    },
    lD = async ({ documentID, chunkIndex, chunkCount = 1 } = {}) => {
      let a = JsCookieJsCookie.get("typingmindcloud_token");
      if (!a) return "Error: Knowledge base is not enabled";
      let n = resolveApiOrigin() || window.location.origin,
        i = await fetch(n + "/api/cloud/knowledge/read", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + a,
          },
          body: JSON.stringify({
            documentID,
            chunkIndex,
            chunkCount,
          }),
        });
      return await i.text();
    },
    lU = React.useCallback(
      async ({ entity, entityID }) => {
        let s = await getLatestUserMemories();
        return filterMemoriesByScopes({
          store: s,
          scopes: [
            {
              scope: entity,
              entityID,
            },
          ],
        });
      },
      [getLatestUserMemories],
    ),
    lR = React.useCallback(
      async (e) => {
        let t = [],
          s = e.map((e) => {
            if (!e.metadata?.base64) return e;
            let { base64, ...a } = e.metadata,
              n = dataUrlToFile(base64, a.name);
            t.push({
              id: e.id,
              blob: n,
            });
            return {
              ...e,
              metadata: {
                ...a,
                localBlobID: e.id,
                size: a.size || n.size,
              },
            };
          });
        await chatController.saveAttachments(s);
        try {
          await Promise.all(t.map((e) => ChatStorage_y(e)));
        } catch (error) {
          for (let { id: e } of t)
            await chatController.deleteAttachment({
              attachmentID: e,
              localBlobID: e,
            });
          throw error;
        }
        return s;
      },
      [chatController],
    ),
    lz = !!tC,
    lF = useClientSideModel || lz,
    lB = React.useCallback(
      ({ generatorID, metadata: s = {}, customSystemPrompt } = {}) => {
        let n,
          i = generatorID || uuidv4(),
          { getAttachmentRegistry } = chatController;
        n = lF
          ? new ModelResponseGenerator({
              id: i,
              metadata: s,
              getModelByID: (e) => {
                let t = getModelInfo(e);
                if (!t) return null;
                let s = modelsSettings2[e];
                return s?.useTypingMindProxy
                  ? {
                      ...t,
                      useTypingMindProxy: true,
                      expireTypingMindProxyAt: s.expireTypingMindProxyAt,
                    }
                  : t;
              },
              getProviderWithSettingsByID: (e) =>
                getProviderWithSettingsByID(e, {
                  chatID,
                }),
              getAgentByID: (e) => tc(e),
              getAgentByName: (e) => lP(e),
              getPluginByUUID: (e) => allPlugins.find((t) => t.uuid === e),
              getPluginByFunctionName: (e) =>
                allPlugins.find((t) => t.id === e),
              getPluginSettingValuesByUUID: (e) => {
                let t = allPlugins.find((t) => t.uuid === e);
                return (t && userPluginSettings[t.id]) || {};
              },
              getPluginUserCredentialsByUUID: (e) => pluginOAuthTokens?.[e],
              getSystemPrompt: () => customSystemPrompt ?? ly.systemMessage,
              getKnowledgeBaseIndex: lE,
              getKnowledgeBaseQueryResult: lT,
              getKnowledgeBaseChunksContent: lD,
              getMemoriesByEntity: lU,
              getContextSummarySettings: async () => ({
                enabled: contextSummarySettings?.enabled ?? true,
                prompt:
                  contextSummarySettings?.prompt ||
                  CONTEXT_LIMIT_SUMMARY_PROMPT,
              }),
              cacheController: handleCacheKeyCacheGroup2,
              blobStorageController: {
                getBlobBase64: getBlobAsDataURL,
              },
              loadSkillResource: loadSkillResourceFromLocalBlob,
              pluginRunner: {
                runPlugin,
              },
              pluginExecutionTimeout: 0x3b9ac9ff,
              saveChatAttachments: lR,
              backgroundRequestTimeout: 0x3b9ac9ff,
              getMCPClientWithLock: async (e, s) => {
                let a = mcpConnections.find((t) => t.id === e);
                return await getClientSideMCPClient({
                  mcpConnection: a,
                  key: `chat:${chatID}`,
                  fn: s,
                });
              },
              createPresignedBlobURLs: async ({ syncedAttachments }) =>
                await getBlobPresignTokens(
                  syncedAttachments.map((e) => e.sync),
                ),
              getChatAttachmentRegistry: getAttachmentRegistry,
            })
          : new RemoteModelResponseGenerator({
              id: i,
              metadata: s,
              getChatAttachmentRegistry: getAttachmentRegistry,
              saveChatAttachments: lR,
              getClientPluginSettings: () => {
                let e = {};
                Object.entries(userPluginSettings).forEach(([t, s]) => {
                  let a = allPlugins.find((e) => e.id === t);
                  a && (e[a.uuid] = s);
                });
                return e;
              },
              getClientPluginCredentials: () => pluginOAuthTokens,
            });
        chatController.addGenerator(n);
        return n;
      },
      [
        getClientSideMCPClient,
        mcpConnections,
        chatID,
        allPlugins,
        tc,
        lP,
        getModelInfo,
        pluginOAuthTokens,
        userPluginSettings,
        lR,
        chatController,
        ly.systemMessage,
        lF,
        getProviderWithSettingsByID,
        modelsSettings2,
        contextSummarySettings,
        lU,
      ],
    ),
    lq = React.useCallback(
      ({ modelID }) => {
        if (OpenAIChatCompletionsAdapter(fallbackCharacter)) return ly;
        let t = modelsSettings2[modelID];
        if (t?.overrideGlobalParams) {
          let e = t.modelParameters || {};
          return {
            ...ChatUtilities_defaultModelParameters,
            ...e,
            outputTone: ly.outputTone,
            outputLanguage: ly.outputLanguage,
            outputStyle: ly.outputStyle,
            outputFormat: ly.outputFormat,
            outputCustomInstructions: ly.outputCustomInstructions,
            streaming: e.streaming ?? true,
            systemMessage: e.systemMessage ?? defaultSystemPrompt,
          };
        }
        return ly;
      },
      [fallbackCharacter, ly, modelsSettings2],
    ),
    lW = React.useCallback(() => {
      e4((e) => {
        let t = e.findLastIndex((e) => "user" === e.role || "tool" === e.role);
        return e.slice(0, t + 1);
      });
    }, [e4]),
    lH = React.useCallback(
      (e) =>
        "model_not_found" === e.code
          ? rI
            ? CoreI18n._({
                id: "U3Uwvd",
              })
            : CoreI18n._({
                id: "wzJYHg",
              })
          : e.message,
      [rI],
    ),
    lG = React.useCallback(
      ({ response: e, messageUUID, historyMessages, queuedMessages } = {}) => {
        let i = lq({
            modelID: e.model,
          }),
          r = lB({
            metadata: {
              type: "GEN_MULTI_RESPONSE",
              responseID: e.id,
              messageUUID,
            },
            customSystemPrompt: i.systemMessage,
          });
        chatController.setMultiResponseGenerator({
          generator: r,
          responseID: e.id,
          messageUUID,
          getErrorMessage: lH,
        });
        r.run({
          model: e.model,
          agentID: fallbackCharacter?.id,
          pluginUUIDs: lb.map((e) => e.uuid),
          generationParams: i,
          historyMessages,
          contextVariables: {
            chatID,
          },
          project: e8,
          userProfile: st,
          thinkingOptions: nZ,
          runInBackground: enableBackgroundMode,
          queuedMessages: queuedMessages || [],
          queueDelaySeconds,
          enableKnowledgeBase: rA && enableKB,
          memorySettings: i8,
          enableEnhancedRendering: enhancedRendering,
        });
      },
      [
        rA,
        fallbackCharacter,
        chatID,
        lB,
        e8,
        st,
        enableKB,
        lb,
        lq,
        lH,
        nZ,
        enableBackgroundMode,
        chatController,
        queueDelaySeconds,
        i8,
        enhancedRendering,
      ],
    ),
    lK = React.useCallback(
      (s, { currentMessageCount } = {}) => {
        let i = currentMessageCount,
          r = false,
          l = [],
          o = (e, t) => {
            s.on(e, t);
            l.push(() => {
              s.off(e, t);
            });
          },
          c = () => {
            l.forEach((e) => e());
          };
        id.current.add(c);
        o("closed", () => {
          c();
          id.current.delete(c);
        });
        o("finished", () => {
          if (window.document.hidden) {
            soundMode &&
              import("../NotificationSound.jsx")
                .then((m) => m.NotificationSoundApi)
                .then(({ playDing }) => playDing());
            onNotification?.(true);
          }
          !r && autoSpeech && ot();
        });
        o("messagesAdded", (e) => {
          i += e.length;
          onMessagesCountChanged && onMessagesCountChanged(i);
          e.some((e) => isHtmlOrMarkdownToolMessage(e)) &&
            showNextLatestArtifact();
        });
        o("playAudioRequested", () => {
          r = true;
          ot();
        });
        o("pluginAuthRequired", (e) => {
          setPlugin(e);
        });
        o(
          "pluginOAuthTokenRefreshed",
          ({ pluginUUID, refreshedTokenPayload }) => {
            setPluginOAuthTokens((s) => ({
              ...s,
              [pluginUUID]: {
                ...s[pluginUUID],
                accessToken: refreshedTokenPayload.access_token,
                expiresIn: refreshedTokenPayload.expires_in,
                refreshTokenExpiresIn:
                  refreshedTokenPayload.refresh_token_expires_in,
                createdAtUnixTime: refreshedTokenPayload.createdAtUnixTime,
              },
            }));
          },
        );
        o("streamTextChunk", (e) => {
          isSafariBrowser() && !e
            ? setTimeout(() => {
                setDeltaMessage({});
              }, 100)
            : setDeltaMessage({
                ...e,
              });
        });
        o("contextSkipped", (e) => {
          setSkippedMessagesCount(e);
        });
        o("toolAborted", () => {
          lW();
        });
        o("aborted", () => {
          lW();
        });
        o("error", (e) => {
          e.message?.match(
            "type 'reasoning' was provided without its required following item",
          ) &&
            captureMessage("OpenAI reasoning response error", {
              extra: {
                message: e.message,
                chatID,
              },
            });
          e.message && eE(lH(e));
          e.code && eU(e.code);
          "free_messages_exhausted" === e.code && eR.current?.();
          rh();
        });
        o("clientFetchFailed", (e) => {
          i1(e);
          rh();
        });
        o("streamError", (e) => {
          e.message && eE(e.message);
          e.code && eU(e.code);
          rh();
        });
        o("maxTokensReached", () => {
          rh();
        });
        o("queuedMessagesChanged", (e) => {
          setInputQueue(e);
        });
        o("dynamicContextEndpointsUpdated", (e) => {
          setResults(e);
        });
      },
      [
        autoSpeech,
        lW,
        onMessagesCountChanged,
        onNotification,
        setPluginOAuthTokens,
        showNextLatestArtifact,
        soundMode,
        rh,
        chatID,
        lH,
      ],
    ),
    lY = React.useCallback(
      () =>
        chatController
          .getActiveGenerators()
          ?.filter((e) => e.getMetadata()?.type === "GEN_MULTI_RESPONSE")
          .reduce((e, t) => {
            let s = t.getMetadata()?.responseID;
            s && (e[s] = t);
            return e;
          }, {}),
      [chatController],
    ),
    lJ = React.useCallback(
      (e, { queuedMessages = [] } = {}) => {
        let s,
          a = e[e.length - 1];
        if ("tm_multi_responses" === a.type) s = a;
        else {
          s = {
            uuid: uuidv4(),
            type: "tm_multi_responses",
            responses: selectedMultimodelIDs.map((e) => ({
              id: uuidv4(),
              model: e,
              messages: [],
            })),
            createdAt: new Date(),
          };
          e4((e) => [...e, s]);
        }
        let n = lY(),
          i = [...(inputQueue || []), ...queuedMessages];
        for (let t of (setInputQueue([]),
        chatController.setLoading(true),
        s.responses))
          n[t.id] ||
            lG({
              response: t,
              messageUUID: s.uuid,
              historyMessages: handleHistoryMessagesResponseID({
                historyMessages: e,
                responseID: t.id,
              }),
              queuedMessages: i,
            });
      },
      [e4, lG, chatController, lY, selectedMultimodelIDs, inputQueue],
    ),
    lX = React.useCallback(
      async (e, { queuedMessages = [] } = {}) => {
        try {
          l2();
          chatController.setLoading(true);
          setPlugin(null);
          let a = lB({
            metadata: {
              type: "GEN_MAIN_CHAT",
            },
          });
          chatController.setMainChatGenerator(a);
          lK(a, {
            currentMessageCount: e.length,
          });
          a.run({
            model: t_.id,
            agentID: fallbackCharacter?.id,
            pluginUUIDs: lb.map((e) => e.uuid),
            generationParams: ly,
            historyMessages: e,
            contextVariables: {
              chatID,
            },
            project: e8,
            userProfile: st,
            thinkingOptions: nZ,
            runInBackground: enableBackgroundMode,
            queuedMessages: [...(inputQueue || []), ...(queuedMessages || [])],
            queueDelaySeconds,
            enableKnowledgeBase: rA && enableKB,
            memorySettings: i8,
            enableEnhancedRendering: enhancedRendering,
          });
        } catch (error) {
          if (!("The user aborted a request." === error.message)) {
            if (window.navigator.onLine) {
              console.error(error);
              eE(
                i18n._(oy) +
                  CoreI18n._({
                    id: "bTghXz",
                  }) +
                  error.message,
              );
              captureException(error, {
                extra: {
                  source: "model-response-generator-error",
                },
              });
            } else
              eE(
                CoreI18n._({
                  id: "-Obvhr",
                }),
              );
            setTimeout(() => {
              rc(void 0, true, "last_message_failed");
            }, 300);
          }
          chatController.setLoading(false);
        }
      },
      [
        lK,
        rA,
        fallbackCharacter,
        chatID,
        ly,
        lB,
        e8,
        st,
        enableKB,
        lb,
        i18n,
        inputQueue,
        rc,
        nZ,
        enableBackgroundMode,
        chatController,
        queueDelaySeconds,
        t_?.id,
        i8,
        enhancedRendering,
      ],
    ),
    l0 = React.useMemo(
      () => !t_.providerID || checkProviderConfigured(t_.providerID),
      [t_?.providerID, checkProviderConfigured],
    ),
    l1 = ({ allowPendingAttachments = false } = {}) => {
      if (!aA.size || allowPendingAttachments)
        return !authenticated && onUnauthorized
          ? void onUnauthorized()
          : !!l0 ||
              void (!authenticated && onUnauthorized
                ? onUnauthorized()
                : (window.document.getElementById("enter-api-key-btn")?.click(),
                  eE(
                    CoreI18n._({
                      id: "rvyFY9",
                    }),
                  ),
                  rc(void 0, true, "after_enter_apikey")));
    },
    l2 = () => {
      eE("");
      eU("");
    },
    l5 = () =>
      (l2(),
      aL(false),
      fallbackCharacter &&
        fallbackCharacter.premium &&
        !s5.userCanUse("premiumCharacters"))
        ? (eE(
            CoreI18n._({
              id: "QJz_m1",
            }),
          ),
          aL(true),
          setTimeout(() => {
            rc(void 0, true, "after_premium_character_error");
          }, 300),
          false)
        : a_.some((e) => "image_url" === e.type) && !s5.userCanUse("vision")
          ? (eE(
              CoreI18n._({
                id: "tb6hYw",
              }),
            ),
            aL(true),
            setTimeout(() => {
              rc(void 0, true, "after_vision_error");
            }, 300),
            false)
          : !(a_.length > 0) ||
            !!s5.userCanUse("uploadDocuments") ||
            (eE(
              CoreI18n._({
                id: "k39Ghd",
              }),
            ),
            aL(true),
            setTimeout(() => {
              rc(void 0, true, "after_upload_documents_error");
            }, 300),
            false),
    l4 = (e) => {
      if (!e || -1 === e.indexOf("\n----\n"))
        return {
          content: e,
          queueItems: [],
        };
      let t = e.split("\n----\n"),
        s = t
          .slice(1)
          .filter((e) => e.trim())
          .map((e) => ({
            content: e.trim(),
          }));
      return {
        content: t[0].trim(),
        queueItems: s,
      };
    },
    l3 = async ({
      edittingIndex: e,
      content: t,
      attachmentFiles = [],
      regenerate = false,
    }) => {
      let n,
        i = [...messages],
        r = i[e];
      if ("assistant" === r.role && Array.isArray(r.content))
        n = replaceFirstTextPart(r.content, t);
      else {
        let e = [],
          a = attachmentFiles.map((t) => {
            let s = r.content?.find?.(
              (e) => e === t || (t.id && e.id === t.id),
            );
            if (s) return s.type === ATTACHMENT_REF_TYPE ? s : t;
            let a = createMessageBlock({
              block: t,
              source: {
                kind: BLOCK_SOURCE.USER_UPLOAD,
              },
            });
            e.push(a);
            return toAttachmentReference(a);
          });
        await chatController.saveAttachments(e);
        n = a.length
          ? [
              {
                type: "text",
                text: t,
              },
              ...a,
            ]
          : t;
      }
      if (regenerate && "user" === r.role)
        oc({
          index: e,
          updatedContent: n,
        });
      else {
        i[e].content = n;
        i[e].updatedAt = new Date();
        e4(i);
      }
      setEdittingIndex(-1);
      rt("");
      aO([]);
    },
    l6 = async () => {
      let e;
      if (
        az.current ||
        (!content && !a_.length) ||
        !l1({
          allowPendingAttachments: true,
        }) ||
        !l5() ||
        (loading && !lF)
      )
        return;
      if (aA.size || nT.current.pendingAttachmentSet.size) {
        az.current = true;
        setInert(true);
        np && rM();
        return;
      }
      if (edittingIndex > -1)
        return void l3({
          edittingIndex,
          content,
          attachmentFiles: a_,
          regenerate: true,
        });
      let t = [],
        s = content,
        a = a_.map((e) =>
          createMessageBlock({
            block: e,
            source: {
              kind: BLOCK_SOURCE.USER_UPLOAD,
            },
          }),
        ),
        n = a.map(toAttachmentReference),
        i = l4(content);
      if (a6 && i.queueItems.length) {
        t = i.queueItems.map((e) => ({
          content: [
            {
              type: "text",
              text: e.content,
            },
          ],
          role: "user",
        }));
        e = {
          role: "user",
          content: [
            {
              type: "text",
              text: i.content,
            },
            ...n,
          ],
        };
        s = i.content;
      } else
        e = {
          role: "user",
          content: [
            {
              type: "text",
              text: content,
            },
            ...n,
          ],
        };
      let r = s.match(/@\[([^\]]+)\]/)?.[1],
        l = r ? lP(r) : character;
      l &&
        (e.inlineCharacterInfo = {
          id: l.id,
          title: l.title,
        });
      l9(e, {
        queuedMessages: t,
        attachments: a,
      });
      np && rM();
      rt("");
      aO([]);
      setShowFirstMsgTooltip?.(false);
      trackVercelEvent("send-message");
      l && trackVercelEvent("inline-agent-message-sent");
      enableBackgroundMode && trackVercelEvent("background_mode_message_sent");
    },
    l7 = React.useEffectEvent(() => {
      if (az.current && !nT.current.pendingAttachmentSet.size) {
        aF();
        l6();
      }
    });
  React.useEffect(() => {
    inert && 0 === aA.size && l7();
  }, [inert, aA.size]);
  let l9 = async (e, { queuedMessages, attachments } = {}) => {
      let n;
      if (!persisted) {
        setPersisted(true);
        if (isTemporaryChat) await onTemporaryChatStarted(chatID);
        else {
          re();
          eH(chatID);
          await onNewChatPersisted({
            id: chatID,
            model: fallbackModel,
            modelInfo: Lodash.default.pick(t_, ["title", "id", "iconUrl"]),
            character: fallbackCharacter
              ? Lodash.default.pick(fallbackCharacter, [
                  "id",
                  "title",
                  "avatarURL",
                ])
              : null,
            chatParams: ly,
            selectedMultimodelIDs,
            messages: [],
            createdAt: new Date(),
            updatedAt: new Date(),
            syncedAt: null,
          });
        }
      }
      await chatController.saveAttachments(attachments);
      let l = pickOutputSettings(ly) || {},
        o = (e) => ({
          ...e,
          outputSettings: l,
        }),
        d = o({
          ...("string" == typeof e
            ? {
                role: "user",
                content: e,
              }
            : e),
          uuid: uuidv4(),
          createdAt: new Date(),
        });
      queuedMessages = queuedMessages?.map(o);
      let c = chatController.getMainChatGenerator();
      if (c) {
        if (c.canQueueDuringGeneration) {
          [d, ...(queuedMessages || [])].forEach((e) => {
            c.addToQueue(e);
          });
          trackVercelEvent("queue-message");
        }
        return;
      }
      let u = [...(persisted ? [] : lA()), ...messages];
      lN();
      if (rT) {
        if (rD) {
          let e = lY();
          for (let t of (n = structuredClone([...u]))[n.length - 1].responses) {
            if (e[t.id]) {
              [d, ...(queuedMessages || [])].forEach((s) => {
                e[t.id].addToQueue(s);
              });
              continue;
            }
            t.messages = [
              ...(t.messages || []),
              {
                ...d,
                uuid: uuidv4(),
              },
            ];
          }
        } else n = [...u, d];
        e4(n);
        lJ(n, {
          queuedMessages,
        });
      } else {
        e4((n = [...u, d]));
        lX(n, {
          queuedMessages,
        });
      }
      !chatTitle && automaticTitle && oe(n);
      if (rD) rh();
      else {
        var m;
        m = n;
        setTimeout(() => {
          let e = m[m.length - 1]?.role;
          ("user" !== e && streaming3) ||
            ((e = "end", t) => {
              let s = document.querySelectorAll(".response-block"),
                a = s[s.length - 1];
              rc(
                Math.max(
                  a?.offsetTop - 100 + ("end" === e ? a?.offsetHeight : 0),
                  0,
                ),
                true,
                t,
              );
            })(
              "user" === e ? "end" : "beginning",
              "after_non_streaming_message_" + e,
            );
          rL();
        }, 200);
      }
    },
    oe = React.useCallback(
      async (e) => {
        let t = resolveStoredLocale() || "en",
          s = SupportedLocaleCatalog.find((e) => e.locale === t),
          a = titleGenerationSettings?.prompt,
          n = !!a && a !== chatTitlePrompt,
          i = metadata?.chatTitleGenerationPrompt || (n ? a : ""),
          r = i || !s ? "" : `Answer in ${s.name}`;
        chatController.updateCreateGenerator(lB);
        return await chatController.generateChatTitle({
          messages: e,
          modelID: lO.id,
          prompt: [i || chatTitlePrompt, r].join("\n"),
        });
      },
      [chatController, lO, metadata, titleGenerationSettings, lB],
    ),
    ot = () => {
      setTimeout(() => {
        let e = document.querySelectorAll(".tts-play-button");
        if (!e.length) return;
        let t = e[e.length - 1];
        t && t.click();
      }, 200);
    },
    os = async () => {
      rp(null);
    },
    oa = async () => {
      l1() &&
        0 !== messages.length &&
        oc({
          index: messages.length - 1,
        });
    };
  React.useEffect(() => {
    setTimeout(() => {
      lk();
    }, 0);
  }, [messages]);
  let on = () => {
      if (!az.current) {
        rt("");
        aO([]);
        setEdittingIndex(-1);
      }
    },
    oi = async () => {
      try {
        chatController.stopAllGenerators();
      } catch (error) {}
      chatController.setLoading(false);
    },
    or = React.useCallback(() => {
      chatController.clearContext();
      setSkippedMessagesCount(0);
      rh();
      lN();
      setTimeout(() => {
        rL();
      }, 200);
    }, [chatController, rL, lN, rh]),
    ol = (e) => {
      let {
        content: t,
        promptStart,
        promptEnd,
      } = (function ({ draft, prompt, selectionStart, selectionEnd }) {
        let n = draft || "",
          i = prompt || "",
          r = "/" === n.trim();
        if (!n.trim() || r)
          return {
            content: i,
            promptStart: 0,
            promptEnd: i.length,
          };
        let l = n.length,
          o = (e) => Number.isInteger(e) && e >= 0 && e <= l,
          d = o(selectionStart) ? selectionStart : l,
          c = o(selectionEnd) && selectionEnd >= d ? selectionEnd : d,
          u = n.slice(0, d),
          m = n.slice(c),
          h = u && !/\s$/.test(u) ? "\n\n" : "",
          x = m && !/^\s/.test(m) ? "\n\n" : "",
          p = u.length + h.length,
          f = p + i.length;
        return {
          content: u + h + i + x + m,
          promptStart: p,
          promptEnd: f,
        };
      })({
        draft: content,
        prompt: e.prompt,
        selectionStart: rw.current?.selectionStart,
        selectionEnd: rw.current?.selectionEnd,
      });
      rt(t);
      setTimeout(() => {
        rL(true);
        oo({
          promptRange: {
            start: promptStart,
            end: promptEnd,
          },
        }) || rw.current?.setSelectionRange(promptEnd, promptEnd);
      }, 600);
    },
    oo = ({ promptRange } = {}) => {
      let t = rw.current?.value || "",
        s = promptRange
          ? promptRange.start
          : (rw.current?.selectionStart || 0) + 1,
        a = promptRange ? promptRange.end : t.length,
        n = t.indexOf("{{", s),
        i = -1 === n ? -1 : t.indexOf("}}", n);
      return (
        -1 !== n &&
        -1 !== i &&
        i + 2 <= a &&
        (rw.current.setSelectionRange(n, i + 2, "forward"), true)
      );
    },
    od = React.useCallback(
      (e) => {
        chatController.deleteMessageByUUID(e);
      },
      [chatController],
    ),
    oc = React.useCallback(
      ({ index, updatedContent }) => {
        if (loading)
          return void toast.error(
            CoreI18n._({
              id: "wNB7kz",
            }),
          );
        let s = messages.slice(0, index + 1),
          a = s[index],
          n = !!("tool" === a.role || a.tool_calls?.length),
          i = (e) =>
            !!(
              "tm_multi_responses" === e.type &&
              e.responses.some((e) => e.messages.find((e) => "user" === e.role))
            ) ||
            (n ? "user" === e.role || "tool" === e.role : "user" === e.role);
        for (; s.length > 0; ) {
          if (!i(s[s.length - 1])) {
            s.pop();
            continue;
          }
          break;
        }
        if (0 === s.length)
          return void toast.error(
            CoreI18n._({
              id: "b4ICwD",
            }),
          );
        let r = s.length - 1,
          l = structuredClone(s.pop());
        if ("tm_multi_responses" === l.type)
          for (let e of l.responses)
            for (; e.messages.length > 0; ) {
              if (!i(e.messages[e.messages.length - 1])) {
                e.messages.pop();
                continue;
              }
              break;
            }
        if (
          "user" !== l.role &&
          "tool" !== l.role &&
          "tm_multi_responses" !== l.type
        )
          return void toast.error(
            CoreI18n._({
              id: "pYWUg-",
            }),
          );
        let o = messages.slice(r + 1),
          d = [
            ...s,
            {
              ...l,
              updatedAt: new Date(),
              ...(updatedContent
                ? {
                    content: updatedContent,
                  }
                : {}),
              ...(updatedContent && "user" === l.role
                ? {
                    outputSettings: pickOutputSettings(ly) || {},
                  }
                : {}),
              ...(o.length
                ? {
                    createdAt: new Date(),
                    threads: [
                      ...(l.threads || []),
                      {
                        messages: o,
                        createdAt: l.createdAt,
                        userMessageContent: l.content,
                        userMessageOutputSettings: l.outputSettings ?? null,
                      },
                    ].sort(
                      (e, t) => new Date(e.createdAt) - new Date(t.createdAt),
                    ),
                  }
                : {}),
            },
          ];
        e4(d);
        rT ? lJ(d) : lX(d);
      },
      [lX, rT, lJ, messages, loading, e4, ly],
    ),
    ou = React.useCallback(
      (e) => {
        let t = messages.findIndex((t) => t.uuid === e.uuid);
        -1 !== t &&
          oc({
            index: t,
          });
      },
      [oc, messages],
    ),
    om = React.useCallback(
      ({ messageUUID, exclude }) => {
        chatController.excludeMessagesFromContext({
          messageUUIDs: [messageUUID],
          exclude,
        });
      },
      [chatController],
    ),
    oh = React.useCallback(
      ({ message, threadIndex }) => {
        e4((s) => {
          let a = s.findIndex((t) => t.uuid === message.uuid),
            n = s[a];
          if (!n?.threads?.length) return s;
          let i = n.threads[threadIndex];
          if (!i) return s;
          let r = s.slice(a + 1),
            l = s.slice(0, a),
            o =
              "userMessageOutputSettings" in i
                ? i.userMessageOutputSettings
                : n.outputSettings;
          return [
            ...l,
            {
              ...Lodash.default.omit(n, "outputSettings"),
              ...(o
                ? {
                    outputSettings: o,
                  }
                : {}),
              updatedAt: new Date(),
              createdAt: i.createdAt,
              content: i.userMessageContent || n.content,
              threads: [
                ...n.threads.filter((e, s) => s !== threadIndex),
                {
                  messages: r,
                  createdAt: n.createdAt,
                  userMessageContent: n.content,
                  userMessageOutputSettings: n.outputSettings ?? null,
                },
              ].sort((e, t) => new Date(e.createdAt) - new Date(t.createdAt)),
            },
            ...i.messages,
          ];
        });
      },
      [e4],
    ),
    op = React.useCallback(
      (e) => {
        az.current ||
          e4((t) => {
            let s = t[e];
            s &&
              setTimeout(() => {
                if (!az.current) {
                  setEdittingIndex(e);
                  aO([]);
                  if ("system" === s.role && s.originalContent)
                    setContent(s.originalContent);
                  else if ("string" == typeof s.content) setContent(s.content);
                  else {
                    setContent(
                      s.content?.find?.((e) => "text" === e.type)?.text || "",
                    );
                    "assistant" !== s.role &&
                      aO(
                        handleContentAttachments({
                          content: s.content,
                          attachments: attachmentRegistry,
                        })?.filter?.((e) => "text" !== e.type) || [],
                      );
                  }
                  rL(true);
                  rw.current?.setSelectionRange(
                    rw.current?.value?.length || 0,
                    rw.current?.value?.length || 0,
                  );
                }
              }, 200);
            return t;
          });
      },
      [attachmentRegistry, rL, e4],
    ),
    dn = React.useCallback(() => {
      op(messages.findIndex((e) => "user" === e.role));
      rm();
    }, [messages, op, rm]),
    di = React.useCallback(
      (e) => {
        onOpenPluginsSetings(e);
      },
      [onOpenPluginsSetings],
    ),
    dr = React.useCallback(({ toolCall, message }) => {
      is({
        toolCall,
        message,
      });
    }, []),
    dl = React.useCallback((e) => {
      setResponse(e);
    }, []),
    dd = React.useMemo(
      () =>
        new Map(
          messages
            .flatMap((e) =>
              "tm_multi_responses" === e.type
                ? e.responses.flatMap((e) => e.messages)
                : e,
            )
            .filter((e) => "tool" === e.role && e.tool_call_id)
            .map((e) => [e.tool_call_id, e]),
        ),
      [messages],
    ),
    dc = React.useCallback((e) => dd.get(e?.id), [dd]),
    du = React.useCallback(
      (e) => {
        e4((t) => {
          let s = [...t];
          if (t[e].isPinned) {
            let t = {
              ...s[e],
            };
            delete t.isPinned;
            s[e] = t;
          } else
            s[e] = {
              ...t[e],
              isPinned: true,
            };
          s.filter((e) => e.isPinned).length || ak(false);
          return s;
        });
      },
      [e4],
    ),
    dm = React.useCallback((e) => {
      setSelectMode((t) => {
        t
          ? setSelectedMessageUUIDs(new Set())
          : e && setSelectedMessageUUIDs(new Set([e]));
        return !t;
      });
    }, []),
    dh = React.useCallback(() => {
      setSelectedMessageUUIDs(
        new Set(messages.map((e) => e.uuid).filter(Boolean)),
      );
    }, [messages]),
    dx = React.useCallback(() => {
      setSelectedMessageUUIDs(new Set());
    }, []),
    dp = React.useCallback(() => {
      let e = new Set(messages.map((e) => e.uuid).filter(Boolean));
      setSelectedMessageUUIDs((t) => {
        let s = new Set();
        e.forEach((e) => {
          t.has(e) || s.add(e);
        });
        return s;
      });
    }, [messages]),
    df = React.useCallback(() => {
      let e = Array.from(selectedMessageUUIDs);
      if (0 !== e.length) {
        chatController.excludeMessagesFromContext({
          messageUUIDs: e,
          exclude: false,
        });
        setSelectedMessageUUIDs(new Set());
        dm();
      }
    }, [selectedMessageUUIDs, chatController, dm]),
    dg = React.useCallback(() => {
      let e = Array.from(selectedMessageUUIDs);
      if (0 !== e.length) {
        chatController.excludeMessagesFromContext({
          messageUUIDs: e,
          exclude: true,
        });
        setSelectedMessageUUIDs(new Set());
        dm();
      }
    }, [selectedMessageUUIDs, chatController, dm]),
    db = React.useCallback(() => {
      let e = Array.from(selectedMessageUUIDs);
      if (0 !== e.length) {
        chatController.deleteMessagesByUUIDs(e);
        setSelectedMessageUUIDs(new Set());
        dm();
      }
    }, [selectedMessageUUIDs, chatController, dm]),
    dj = (e) => {
      aO([...a_, ...e]);
      rL();
    },
    dv = () =>
      (exampleChats?.length ? exampleChats : ExampleChatData.chats)
        .map((e) => e.chatID)
        .includes(chatID),
    dw = React.useCallback(() => {
      setTimeout(() => {
        l2();
        rL();
      }, 500);
    }, [rL]),
    dy = React.useMemo(
      () =>
        isChatFeatureEnabled("textToSpeech", chatFeatures) &&
        fallbackCharacter?.speechSettings?.speechSource !== "disabled",
      [chatFeatures, fallbackCharacter],
    ),
    dk = async (e, t) => {
      if (e?.type === "model") {
        rf(e.id);
        setSelectedMultimodelIDs([e.id]);
        setTimeout(() => {
          rL();
        }, 400);
        return;
      }
      if (e?.action) {
        "/" === content && rt("");
        "open-prompt-library" === e.action
          ? av(true)
          : "open-ai-characters" === e.action
            ? sX(true)
            : "open-output-settings" === e.action
              ? sr(true)
              : "upload-files" === e.action
                ? rr.current?.click()
                : "voice-input" === e.action
                  ? iy(true)
                  : "open-editor" === e.action && ng();
        return;
      }
      "prompt" === e.type
        ? ol(e)
        : "character" === e.type
          ? onNewChatRequested({
              character: e,
            })
          : setTimeout(() => {
              onChatSelected(e, {
                search: t,
              });
            }, 100);
    },
    dN = React.useCallback(
      (e) => {
        let t = messages[e];
        t && _ViewlSRef.current?.scrollToMessageUUID(t.uuid);
      },
      [messages],
    ),
    dC =
      deltaMessage?.content ||
      deltaMessage?.reasoning_content ||
      deltaMessage?.function_call ||
      deltaMessage?.tool_calls,
    d_ =
      ((ey =
        rE?.role === "assistant" &&
        "length" === rE.finish &&
        !getToolCallsFromMessage(rE)?.length),
      (eN =
        (ek = rE?.usage?.total_tokens) > 0 &&
        t_.contextLength > 0 &&
        ek < t_.contextLength),
      !loading && !dC && ey && eN),
    dO = React.useMemo(
      () => [
        ...allPlugins,
        SEARCH_KB_PLUGIN,
        READ_KB_DOCUMENT_PLUGIN,
        ATTACHMENTS_PLUGIN,
        ToolboxSection6.f,
        SKILLS_PLUGIN,
        MEMORY_PLUGIN,
        ...BuiltInPluginCatalog,
      ],
      [allPlugins],
    ),
    dS = React.useCallback(
      (e) =>
        dO.find((t) =>
          Array.isArray(t.mcpDetails?.tools)
            ? t.mcpDetails.tools.some((t) => t === e)
            : t.id === e ||
              getPluginFunctions(t).some((t) => t.openaiSpec?.name === e),
        ),
      [dO],
    ),
    dL = React.useCallback(
      (e) =>
        e.pluginUUID
          ? dO.find((t) => t.uuid === e.pluginUUID)
          : e.function
            ? dO.find((t) =>
                Array.isArray(t.mcpDetails?.tools)
                  ? t.mcpDetails.tools.some((t) => t === e.function.name)
                  : !!getPluginFunctions(t).some(
                      (t) => t.openaiSpec?.name === e.function.name,
                    ) || t.id === e.function.name,
              )
            : void 0,
      [dO],
    ),
    dM = React.useCallback(
      (e) => (
        <MessageUserAvatarButtonView
          message={e}
          fallbackCharacter={fallbackCharacter}
          fallbackModel={fallbackModel}
          fallbackAvatarURL={rB}
          findCharacterByID={tc}
          getModelInfo={getModelInfo}
          userProfilePicURL={st?.picURL}
          lookupPluginByCallParam={dL}
          onUserProfileClick={onUserProfileClick}
          onCharacterAvatarClick={aQ}
          onBotAvatarClick={setModel}
          onPluginClick={di}
        />
      ),
      [
        fallbackCharacter,
        fallbackModel,
        rB,
        tc,
        getModelInfo,
        st?.picURL,
        dL,
        onUserProfileClick,
        aQ,
        setModel,
        di,
      ],
    ),
    dI = (e, t) => ({
      ...e,
      role: "assistant",
      primaryResponseID: t.id,
      model: t?.model,
      usage: (t?.messages || []).slice(-1)?.[0]?.usage,
    }),
    dA = React.useCallback(
      ({ messageUUID, responseID }) => {
        e4((s) =>
          s.map((s) => {
            if (s.uuid === messageUUID)
              if (!responseID)
                return {
                  ...s,
                  primaryResponseID: null,
                };
              else {
                let e = s.responses.find((e) => e.id === responseID);
                return dI(s, e);
              }
            return s;
          }),
        );
      },
      [e4],
    ),
    dP = React.useCallback(
      ({ messageUUID, modelID, finalizePrompt }) => {
        let n = finalizePrompt?.trim() || ap,
          i = {
            id: uuidv4(),
            model: modelID,
            messages: [],
            combined: true,
            finalizePrompt: n,
          };
        chatController.setLoading(true);
        e4((t) =>
          t.map((t) =>
            t.uuid === messageUUID
              ? dI(
                  {
                    ...t,
                    responses: [i, ...(t.responses || [])],
                    primaryResponseID: i.id,
                  },
                  i,
                )
              : t,
          ),
        );
        let r = lq({
            modelID: i.model,
          }),
          l = lB({
            metadata: {
              type: "GEN_MULTI_RESPONSE",
              responseID: i.id,
              messageUUID,
            },
            customSystemPrompt: r.systemMessage,
          });
        chatController.setMultiResponseGenerator({
          generator: l,
          responseID: i.id,
          messageUUID,
          getErrorMessage: lH,
        });
        let o = handleMessagesMessageUUID({
          messages,
          messageUUID,
          finalizePrompt: n,
        });
        l.run({
          model: i.model,
          agentID: fallbackCharacter?.id,
          pluginUUIDs: lb.map((e) => e.uuid),
          generationParams: r,
          historyMessages: o,
          contextVariables: {
            chatID,
          },
          project: e8,
          userProfile: st,
          memorySettings: i8,
          enableEnhancedRendering: enhancedRendering,
        });
        return i;
      },
      [
        lb,
        chatController,
        lB,
        fallbackCharacter,
        e8,
        st,
        lq,
        lH,
        ap,
        chatID,
        messages,
        e4,
        i8,
        enhancedRendering,
      ],
    ),
    dE = React.useCallback(
      ({ messageUUID, modelID }) => {
        let a = {
          id: uuidv4(),
          model: modelID,
          messages: [],
        };
        chatController.setLoading(true);
        e4((t) =>
          t.map((t) =>
            t.uuid === messageUUID
              ? {
                  ...t,
                  responses: [...(t.responses || []), a],
                }
              : t,
          ),
        );
        let n = lq({
            modelID: a.model,
          }),
          i = lB({
            metadata: {
              type: "GEN_MULTI_RESPONSE",
              responseID: a.id,
              messageUUID,
            },
            customSystemPrompt: n.systemMessage,
          });
        chatController.setMultiResponseGenerator({
          generator: i,
          responseID: a.id,
          messageUUID,
          getErrorMessage: lH,
        });
        let r = [];
        for (let t of messages) {
          if (t.uuid === messageUUID) break;
          r.push(t);
        }
        i.run({
          model: a.model,
          agentID: fallbackCharacter?.id,
          pluginUUIDs: lb.map((e) => e.uuid),
          generationParams: n,
          historyMessages: r,
          contextVariables: {
            chatID,
          },
          project: e8,
          userProfile: st,
          memorySettings: i8,
          enableEnhancedRendering: enhancedRendering,
        });
        return a;
      },
      [
        lb,
        chatController,
        lB,
        fallbackCharacter,
        e8,
        st,
        lq,
        lH,
        chatID,
        messages,
        e4,
        i8,
        enhancedRendering,
      ],
    ),
    dT = React.useCallback(
      ({ messageUUID, responseID, replyContent }) => {
        let n =
          "string" == typeof replyContent
            ? [
                {
                  type: "text",
                  text: replyContent,
                },
              ]
            : Array.isArray(replyContent)
              ? replyContent
              : null;
        if (!n) return;
        let i = messages
          .find((t) => t.uuid === messageUUID)
          ?.responses.find((e) => e.id === responseID);
        if (!i) return;
        chatController.setLoading(true);
        let r = messages.map((t) =>
          t.uuid === messageUUID
            ? {
                ...t,
                responses: t.responses?.map((e) =>
                  e.id === responseID
                    ? {
                        ...e,
                        messages: [
                          ...(e.messages || []),
                          {
                            role: "user",
                            content: n,
                            uuid: uuidv4(),
                            createdAt: new Date(),
                            outputSettings: pickOutputSettings(ly) || {},
                          },
                        ],
                      }
                    : e,
                ),
              }
            : t,
        );
        e4(r);
        let l = lq({
            modelID: i.model,
          }),
          o = lB({
            metadata: {
              type: "GEN_MULTI_RESPONSE",
              responseID,
              messageUUID,
            },
            customSystemPrompt: l.systemMessage,
          });
        chatController.setMultiResponseGenerator({
          generator: o,
          responseID,
          messageUUID,
          getErrorMessage: lH,
        });
        let d = [];
        for (let t of r) {
          if (t.uuid === messageUUID) {
            d.push(
              ...(t.responses?.find((e) => e.id === responseID)?.messages ||
                []),
            );
            break;
          }
          d.push(t);
        }
        o.run({
          model: i.model,
          agentID: fallbackCharacter?.id,
          pluginUUIDs: lb.map((e) => e.uuid),
          generationParams: l,
          historyMessages: d,
          contextVariables: {
            chatID,
          },
          project: e8,
          userProfile: st,
          memorySettings: i8,
          enableEnhancedRendering: enhancedRendering,
        });
        return i;
      },
      [
        lb,
        chatController,
        lB,
        fallbackCharacter,
        ly,
        e8,
        st,
        lq,
        lH,
        chatID,
        messages,
        e4,
        i8,
        enhancedRendering,
      ],
    ),
    dD = React.useCallback(
      ({ messageUUID, responseID, responseMessageUUID }) => {
        let a = messages
          .find((t) => t.uuid === messageUUID)
          ?.responses.find((e) => e.id === responseID);
        if (!a) return;
        let n = (a.messages || []).findIndex(
          (e) => e.uuid === responseMessageUUID,
        );
        if (-1 === n) return;
        chatController.setLoading(true);
        let i = messages.map((s) =>
          s.uuid === messageUUID
            ? {
                ...s,
                responses: s.responses?.map((e) => {
                  if (e.id === responseID) {
                    let t = (e.messages || []).slice(0, n + 1);
                    for (; t.length > 0 && "user" !== t[t.length - 1].role; )
                      t.pop();
                    return {
                      ...e,
                      messages: t,
                      error: null,
                    };
                  }
                  return e;
                }),
              }
            : s,
        );
        e4(i);
        let r =
            i
              .find((t) => t.uuid === messageUUID)
              ?.responses.find((e) => e.id === responseID)?.messages || [],
          l =
            a.combined && !r.some((e) => "user" === e.role)
              ? handleMessagesMessageUUID({
                  messages: i,
                  messageUUID,
                  finalizePrompt: a.finalizePrompt?.trim() || ap,
                })
              : [];
        if (!l.length)
          for (let s of i) {
            if (s.uuid === messageUUID) {
              l.push(
                ...(s.responses?.find((e) => e.id === responseID)?.messages ||
                  []),
              );
              break;
            }
            l.push(s);
          }
        lG({
          response: a,
          messageUUID,
          historyMessages: l,
        });
        return a;
      },
      [chatController, lG, ap, messages, e4],
    ),
    dU = React.useCallback(
      ({ messageUUID, responseID }) => {
        chatController.deleteResponseItem({
          messageUUID,
          responseID,
        });
      },
      [chatController],
    ),
    dR = React.useCallback(
      (e) =>
        chatController
          .getActiveGenerators()
          .find((t) => t.getMetadata()?.responseID === e),
      [chatController],
    ),
    dz =
      isChatFeatureEnabled("pickCharacters", chatFeatures) &&
      !orgForcedCharacter,
    dF = !!(content.length || a_.length),
    dB = React.useMemo(() => {
      let e = (selectedMultimodelIDs || [])
        .map((e) => getModelInfo(e))
        .filter(Boolean);
      return e.length
        ? e
            .map((e) => (Array.isArray(e.providerTools) ? e.providerTools : []))
            .reduce((e, t) => e.filter((e) => t.includes(e)))
        : [];
    }, [selectedMultimodelIDs, getModelInfo]),
    dq = React.useMemo(
      () =>
        (selectedMultimodelIDs || [])
          .map((e) => getModelInfo(e))
          .filter(Boolean),
      [selectedMultimodelIDs, getModelInfo],
    ),
    dW = React.useCallback(
      async (...e) => {
        onForkChat(...e);
      },
      [onForkChat],
    ),
    dH = React.useCallback(({ sources }) => {
      aC({
        open: true,
        sources: sources || [],
      });
    }, []),
    dG = React.useCallback((e) => {
      _ViewlSRef.current?.scrollToMessageUUID(e);
    }, []),
    dK = React.useMemo(() => messages.filter((e) => e.isPinned), [messages]),
    dV = React.useCallback(() => oe(messages), [oe, messages]),
    d$ = React.useCallback(() => {
      ak(true);
    }, []),
    dY = React.useCallback(() => {
      onOpenShareChatPopup?.(chatID);
    }, [chatID, onOpenShareChatPopup]),
    dJ = React.useCallback(({ source, inputParams }) => {
      e1({
        source,
        inputParams,
      });
    }, []),
    dZ = React.useCallback(
      (e) => {
        setIsTemporaryChat(e);
        e && re();
        setTimeout(() => {
          rL();
        }, 200);
      },
      [re, rL, setIsTemporaryChat],
    ),
    dX = React.useCallback((e) => {
      setSnapshotID(e);
      i5(true);
    }, []),
    dQ = React.useCallback(() => {
      sI(true);
    }, []);
  function d0(e) {
    JsCookieJsCookie.get("typingmindcloud_token")
      ? setEnableKB(e)
      : enableKB
        ? setEnableKB(false)
        : setKBWelcomePopup(true);
  }
  let d1 = React.useCallback(
      (e) => {
        let t = (Array.isArray(e) ? e : []).filter((e) => getModelInfo(e));
        if (t.length) {
          setUserInstalledModelIDs((e) => {
            let s = e || [],
              a = t.filter((e) => !s.includes(e));
            return a.length ? [...a, ...s] : s;
          });
          setSelectedMultimodelIDs(t);
          rf(t[0]);
          tt && setDefaultModel(1 === t.length ? t[0] : t);
          setTimeout(() => {
            rL();
          }, 400);
        }
      },
      [
        rL,
        getModelInfo,
        setSelectedMultimodelIDs,
        setDefaultModel,
        setUserInstalledModelIDs,
        tt,
        rf,
      ],
    ),
    d2 = (
      <div
        className="resize-container relative @container dark:bg-[--main-dark-color] flex h-full min-h-0 flex-1"
        data-element-id="chat-space-background"
        key={chatID}
      >
        <div className="h-full flex flex-col flex-1 min-w-0">
          {renderChatHeader({
            chatFeatures,
            onSidebarMenuClick,
            sidebarOpen,
            e8,
            i6,
            tc,
            onOpenProjectSettings,
            onCreateNewChatInFolder,
            e3,
            persisted,
            chatTitle,
            eQ,
            onDeleteChat,
            chatID,
            onOpenShareChatPopup,
            onExportChat,
            eX,
            setChatTitle,
            preloadChatData,
            onEditChatTitle,
            e2,
            e5,
            oe,
            messages,
            showBuyButton,
            eS,
            setOpenBuy,
            ag,
            af,
            percentOff,
            endDateShort,
            showNavBar,
            ny,
            nk,
            dV,
            t_,
            allowToShowCostEstimation,
            dK,
            d$,
            estimatedCost,
            dG,
            st,
            selectedMultimodelIDs,
            dY,
            dn,
            or,
            isTemporaryChat,
            dZ,
            ni,
            selectMode,
            iA,
            dm,
          })}
          {renderConversationBody({
            divRef3,
            isTemporaryChat,
            fallbackCharacter,
            e3,
            customBrandSection,
            td,
            welcomeMessage,
            showWelcomeMessage,
            contentWidth3,
            chatFeatures,
            orgForcedCharacter,
            systemCharacters,
            persisted,
            onNewChatRequested,
            rp,
            setOpenCharacterList,
            messages,
            allowResetCharacter,
            r_,
            l2,
            allPlugins,
            dq,
            i7,
            setModel,
            fallbackModel,
            initialChatSystemMessage,
            sI,
            results,
            lA,
            dM,
            t_,
            dH,
            dy,
            fontSize2,
            iM,
            _ViewlSRef,
            loading,
            deltaMessage,
            installedModels,
            edittingIndex,
            rz,
            searchTarget,
            showPlayButton,
            pinArtifacts,
            artifactVersions,
            showKnowledgeBaseResults,
            assistantTitle,
            selectMode,
            selectedMessageUUIDs,
            setSelectedMessageUUIDs,
            iA,
            dm,
            dR,
            getModelInfo,
            tc,
            dL,
            od,
            op,
            du,
            dU,
            dP,
            dE,
            dT,
            dW,
            onSpeechSettingClick,
            ou,
            dD,
            oh,
            om,
            dr,
            dc,
            dl,
            iI,
            dA,
            selectArtifact,
            setPinArtifacts,
            ah,
            dJ,
            divRef6,
            plugin,
            setPlugin,
            lX,
            skippedMessagesCount,
            searchEngine,
            dv,
            useClientSideModel,
            dw,
            dC,
            d_,
            l1,
            l5,
            rE,
            l9,
            eP,
            l0,
            aS,
            rI,
            i0,
            eT,
            os,
            oa,
            setOpenBuy,
            aM,
          })}
          {requireSelectCharacterBeforeChat && !fallbackCharacter && e3 ? (
            <div
              className={joinClassNames4(
                "z-30 w-full transition-all duration-300",
              )}
            >
              <div className="p-4 text-center text-gray-500 bg-white dark:bg-gray-950">
                <Trans id="rSHV7E" />
              </div>
            </div>
          ) : null}
          {selectMode ? (
            <BulkChatActions
              selectedCount={selectedMessageUUIDs.size}
              contentWidth={contentWidth3}
              onSelectAll={dh}
              onDeselectAll={dx}
              onInvertSelections={dp}
              onIncludeInContext={df}
              onExcludeFromContext={dg}
              onDelete={db}
              onExit={dm}
            />
          ) : null}
          <div
            ref={divRef5}
            className={joinClassNames4(
              "z-30 transition-all duration-300 px-4",
              dv() ||
                (requireSelectCharacterBeforeChat && !fallbackCharacter && e3)
                ? "hidden"
                : "",
              selectMode || np ? "hidden" : "",
            )}
          >
            <div
              className={joinClassNames4(
                "@container/chat-composer mx-auto w-full hide-when-print transition-all pt-2.5",
              )}
              style={{
                maxWidth: contentWidth3,
              }}
            >
              {e3 &&
              fallbackCharacter &&
              fallbackCharacter.conversationStarters?.length &&
              !dF ? (
                <div
                  className={joinClassNames4(
                    "grid grid-cols-1 sm:grid-cols-2 gap-2 mb-1",
                    fallbackCharacter.conversationStarters.length > 4 ||
                      (fallbackCharacter.conversationStarters.length > 2 &&
                        window.innerWidth < 768)
                      ? "max-h-[148px] overflow-auto custom-scrollbar"
                      : "",
                  )}
                >
                  <div className="col-span-full text-xs font-medium text-slate-500 dark:text-slate-400">
                    <Trans id="eP1iDc" />
                  </div>
                  {fallbackCharacter.conversationStarters.map((e, t) => (
                    <DelayEnterView
                      style={{
                        transitionDelay: `${t / 10}s`,
                      }}
                      className="flex"
                      enter="ease-out duration-300"
                      enterFrom="opacity-0 translate-y-4"
                      enterTo="opacity-100 translate-y-0"
                      leave="ease-in duration-200"
                      leaveFrom="opacity-100 translate-y-0"
                      leaveTo="opacity-0 translate-y-4 h-0"
                      key={e.id}
                    >
                      <div
                        data-element-id="chat-conversation-starter-item"
                        data-element-key={e.id}
                        onClick={() => {
                          l1() && l9(e.text || "");
                        }}
                        className="text-slate-900 dark:text-white bg-slate-900/5 hover:bg-slate-900/10 dark:hover:bg-white/10 dark:bg-white/5 transition-colors w-full rounded-lg line-clamp-2 py-2 px-3 text-sm text-start flex items-center justify-between gap-2 cursor-pointer group"
                      >
                        <div className=" flex items-center justify-center gap-2">
                          <span className="line-clamp-2">{e.text}</span>
                        </div>
                        <button
                          data-element-id="chat-conversation-starter-edit-button"
                          aria-label={CoreI18n._({
                            id: "_t9Hiz",
                          })}
                          onClick={(t) => {
                            t.stopPropagation();
                            t.preventDefault();
                            rt(e.text);
                            rL(true);
                          }}
                          data-tooltip-id="starter-tooltip"
                          className="group-hover:opacity-100 opacity-0 ring-1 ring-slate-400 dark:ring-white/20 justify-center items-center inline-flex focus-visible:outline-blue-600 aspect-square transition-colors p-2 md:p-1 rounded-lg md:rounded-md active:bg-slate-900/25 hover:bg-slate-900/20  text-slate-900 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25"
                        >
                          <EditPencilIcon className="w-4 h-4" />
                        </button>
                      </div>
                    </DelayEnterView>
                  ))}
                  <Tooltip id="starter-tooltip" place="top">
                    <Trans id="MMcsI2" />
                  </Tooltip>
                </div>
              ) : null}
              <div inert={inert} className={inert ? "opacity-50" : ""}>
                {a_.length ? (
                  <div
                    data-element-id="chat-input-attachment-list"
                    className={joinClassNames4(
                      "flex items-center justify-start gap-2 flex-wrap mb-2",
                    )}
                  >
                    {a_.map((e, t) => (
                      <AttachmentAndImageViewer
                        attachmentFile={e}
                        allowPreview={false}
                        loading={e.id && aA.has(e.id)}
                        showError={aB.has(e.id)}
                        uploadProgress={aE.get(e.id)?.progress}
                        onRemove={() => {
                          nT.current.cancelUpload(e);
                          aO(a_.filter((e, s) => s !== t));
                        }}
                        onPasteAsText={async () => {
                          let s = e.text || "";
                          if (!s && e.sync?.url)
                            try {
                              aP((t) => {
                                let s = new Set(t);
                                s.add(e.id);
                                return s;
                              });
                              s = await fetchPresignedText(e.sync.url);
                            } catch (error) {
                              console.error("error fetching attachment", error);
                              toast.error(
                                CoreI18n._({
                                  id: "RR2vNF",
                                }),
                              );
                              return;
                            } finally {
                              aP((t) => {
                                let s = new Set(t);
                                s.delete(e.id);
                                return s;
                              });
                            }
                          if (
                            rw.current?.selectionStart !== void 0 &&
                            rw.current?.selectionEnd !== void 0
                          ) {
                            let e = rw.current?.selectionStart,
                              a = rw.current?.selectionEnd;
                            rt(content.slice(0, e) + s + content.slice(a));
                            aO(a_.filter((e, s) => s !== t));
                            setTimeout(() => {
                              rL(true);
                              rw.current?.setSelectionRange(e, e + s.length);
                            }, 300);
                            return;
                          }
                          rt(s);
                          aO(a_.filter((e, s) => s !== t));
                          rw.current &&
                            setTimeout(() => {
                              rL(true);
                              rw.current?.setSelectionRange(
                                rw.current.value.length,
                                rw.current.value.length,
                              );
                              rw.current?.scrollTo?.(
                                0,
                                rw.current.scrollHeight,
                              );
                            }, 300);
                        }}
                        onRename={
                          -1 === edittingIndex
                            ? (e) => {
                                aO(
                                  a_.map((s, a) =>
                                    a === t
                                      ? {
                                          ...s,
                                          metadata: {
                                            ...s.metadata,
                                            name: e,
                                          },
                                        }
                                      : s,
                                  ),
                                );
                              }
                            : void 0
                        }
                        model={fallbackModel}
                        showEstimatedCost={
                          isChatFeatureEnabled("showChatInfo", chatFeatures) &&
                          allowToShowCostEstimation &&
                          showEstimatedCost2
                        }
                        modelInfo={t_}
                        key={e.id || e.metadata?.localBlobID || t}
                      />
                    ))}
                  </div>
                ) : null}
                {a6 && (content || "").indexOf("\n----") > -1 ? (
                  <div className="w-full antialiased dark:text-white text-slate-900 p-3 mb-2 bg-white dark:bg-[--main-dark-color] rounded-xl ring-inset ring-1 ring-slate-400 dark:ring-slate-600 justify-start inline-flex gap-2">
                    <InfoCircleIcon className="w-5 h-5 flex-shrink-0" />
                    <div className="flex flex-col gap-1">
                      <div className="text-sm font-semibold leading-5">
                        <Trans
                          id="A8sVYP"
                          values={{
                            0: l4(content).queueItems?.length + 1 || 0,
                          }}
                        />{" "}
                        <button
                          data-element-id="chat-input-queue-disable-button"
                          onClick={() => a7(false)}
                          className="dark:text-red-500 text-red-600 font-semibold hover:underline"
                        >
                          (<Trans id="cO9-2L" />)
                        </button>
                      </div>
                      <div className="text-sm font-normal leading-5">
                        <Trans id="7fH3I5" />
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>
              <div
                inert={inert}
                className={joinClassNames4(
                  "pb-1 flex flex-wrap items-center gap-x-4 gap-y-1 justify-between",
                  inert ? "opacity-50 grayscale" : "",
                )}
              >
                {isChatFeatureEnabled("modelSettings", chatFeatures) ||
                isChatFeatureEnabled("usePlugins", chatFeatures) ? (
                  <div className="flex items-center gap-1">
                    {isChatFeatureEnabled("modelSettings", chatFeatures) ? (
                      <ModelPicker
                        onModelSettingsClick={dQ}
                        onGlobalModelSettingsClick={onGlobalModelSettingsClick}
                        fallbackModelIcon={t_?.iconUrl}
                        allowChangeModel={
                          allowChangeModel &&
                          !fallbackCharacter?.isEnforceDefaultModel
                        }
                        isNewChat={e3}
                        selectedMultimodelIDs={selectedMultimodelIDs}
                        showMultiModelSelection={isChatFeatureEnabled(
                          "multiModels",
                          chatFeatures,
                        )}
                        disabled={loading}
                        onModelsSelected={d1}
                      />
                    ) : null}
                    {isChatFeatureEnabled("usePlugins", chatFeatures) ? (
                      <EnabledPlugins
                        allowModifyPlugins={
                          !fallbackCharacter?.isEnforceAssignedPlugins
                        }
                        onOpenPluginSettings={(e) => {
                          onOpenPluginsSetings(e);
                        }}
                        hidePluginsOnMobile={showBuyButton}
                        characterAssignedPlugins={
                          fallbackCharacter?.assignedPlugins
                        }
                        availableProviderToolIDs={dB}
                        selectedMultimodelIDs={selectedMultimodelIDs}
                        getModelInfo={getModelInfo}
                        inactive={
                          selectedMultimodelIDs.length <= 1 &&
                          !t_.pluginSupported
                        }
                      />
                    ) : null}
                  </div>
                ) : null}
                <div
                  className={joinClassNames4(
                    "transition-all ms-auto shrink-0",
                    dF || loading || -1 !== edittingIndex
                      ? "opacity-0 pointer-events-none"
                      : "opacity-100",
                    selectMode ? "hidden" : "",
                  )}
                >
                  <ConversationActions
                    messages={messages}
                    onRegenerate={oa}
                    onNewChatRequested={onNewChatRequested}
                    appendReplyAndSubmit={l9}
                  />
                </div>
              </div>
              <div data-element-id="chat-space-end-part" className="pb-safe">
                {edittingIndex > -1 ? (
                  <div
                    data-element-id="edit-message-label"
                    className="text-white text-xs font-normal px-3 py-1 bg-blue-600 rounded-ss-lg rounded-se-lg justify-center items-center gap-1 inline-flex leading-4 w-fit truncate"
                  >
                    <span>
                      <Trans id="QjH-ZX" />
                    </span>
                    <PencilFilledIcon className="w-3 h-3 shrink-0" />
                  </div>
                ) : null}
                <div
                  {...getRootProps()}
                  className={joinClassNames4(
                    "transition-colors rounded-xl pt-0 mb-4",
                    inert
                      ? "bg-gray-200 dark:bg-neutral-900"
                      : "bg-slate-100 dark:bg-slate-950",
                    edittingIndex > -1
                      ? "border border-blue-600 rounded-ss-none"
                      : "",
                    showFirstMsgTooltip
                      ? "outline-2 outline-blue-500 outline"
                      : "",
                  )}
                >
                  {isDragActive ? (
                    <div className="border-dashed border-2 border-gray-500 rounded-lg p-4 text-center text-gray-500 font-medium flex items-center justify-center gap-2">
                      <CaretDownIcon className="w-6 h-6 animate-bounce" />
                      <span>
                        <Trans id="jZbL7w" />
                      </span>
                    </div>
                  ) : null}
                  <div data-element-id="message-input" className="w-full">
                    <div
                      data-element-id="input-row"
                      className={joinClassNames4("relative w-full")}
                    >
                      {showFirstMsgTooltip ? (
                        <div className="up-down-animation absolute -top-14 start-1/3 z-[100]">
                          <div className="relative rounded-xl bg-blue-600 px-5 py-3 text-white z-50">
                            <p className="text-sm font-medium">
                              <Trans id="irQm94" />
                            </p>
                            <div className="absolute -bottom-1 left-1/2 h-3 w-3 -translate-x-1/2 transform rotate-45 bg-blue-600" />
                          </div>
                        </div>
                      ) : null}
                      {renderComposerTextArea({
                        inert,
                        character,
                        setCharacter,
                        edittingIndex,
                        sY,
                        divRef,
                        sJ,
                        rt,
                        rL,
                        dk,
                        systemCharacters,
                        orgPrompts,
                        systemModels,
                        orgModelSettings,
                        allowChangeModel,
                        fallbackCharacter,
                        chatFeatures,
                        orgForcedCharacter,
                        sC,
                        hiddenInputActions,
                        setHiddenInputActions,
                        rA,
                        lp,
                        t_,
                        enableKB,
                        d0,
                        nZ,
                        lx,
                        lg,
                        enableBackgroundMode,
                        setEnableBackgroundMode,
                        renderShortcut,
                        sZ,
                        divRef2,
                        sX,
                        aj,
                        divRef4,
                        ol,
                        av,
                        iB,
                        iR,
                        rw,
                        aK,
                        onNotification,
                        aH,
                        dj,
                        aO,
                        a_,
                        l6,
                        l3,
                        content,
                        enterToSend,
                        dF,
                        loading,
                        op,
                        messages,
                        on,
                        e3,
                        onNewChatRequested,
                        oi,
                        oo,
                        sidebarOpen,
                        dz,
                        aW,
                        fontSize2,
                        r5,
                      })}
                      <div
                        className={joinClassNames4(
                          "flex items-center justify-between gap-2 w-full px-1 py-1",
                        )}
                        data-element-id="chat-input-actions"
                      >
                        {renderComposerActions({
                          inert,
                          edittingIndex,
                          rS,
                          dk,
                          sJ,
                          systemCharacters,
                          orgPrompts,
                          orgModelSettings,
                          systemModels,
                          rf,
                          chatFeatures,
                          orgForcedCharacter,
                          allowChangeModel,
                          fallbackCharacter,
                          hiddenInputActions,
                          buttonRef2,
                          sX,
                          buttonRef,
                          av,
                          sr,
                          sC,
                          rr,
                          dj,
                          messages,
                          az,
                          content,
                          voiceAutoSend,
                          loading,
                          rt,
                          rw,
                          rL,
                          l1,
                          l9,
                          iy,
                          iw,
                          renderShortcut,
                          rA,
                          enableKB,
                          d0,
                          lp,
                          nZ,
                          modelParameters,
                          lx,
                          lg,
                          t_,
                          enableBackgroundMode,
                          setEnableBackgroundMode,
                          aV,
                          ng,
                          setOpenEditorClicked,
                          openEditorClicked,
                          fallbackModel,
                          allowToShowCostEstimation,
                          showEstimatedCost2,
                        })}
                        {renderSendControls({
                          loading,
                          edittingIndex,
                          dF,
                          oi,
                          inert,
                          aD,
                          aF,
                          rL,
                          lF,
                          l6,
                          messages,
                          enterToSend,
                          setEnterToSend,
                          rt,
                          rw,
                          l3,
                          content,
                          a_,
                          on,
                        })}
                      </div>
                    </div>
                  </div>
                  {dF &&
                  ((e) => {
                    let t =
                      "string" == typeof e
                        ? e
                        : Array.isArray(e)
                          ? e.find((e) => "text" === e.type)?.text
                          : "";
                    if (!t) return false;
                    let s = t.match(/{{(.*?)}}/g);
                    return !!s && !!(s.length > 1);
                  })(content) ? (
                    <div className="text-xs p-2">
                      {"💡"} <Trans id="PeRQRx" />
                    </div>
                  ) : null}
                </div>
                {rq ||
                footerMessage ||
                isChatFeatureEnabled("showUsageLimitsMessage", chatFeatures) ? (
                  <div className="flex items-center justify-center flex-wrap text-gray-500 gap-2 px-4 pb-2">
                    {dF && rq ? (
                      <div className="text-xs text-center">
                        ({content?.length || 0}/{r5})
                      </div>
                    ) : null}
                    {footerMessage ? (
                      <div className="text-xs text-center">{footerMessage}</div>
                    ) : isChatFeatureEnabled(
                        "showUsageLimitsMessage",
                        chatFeatures,
                      ) && hasUsageLimits ? (
                      <span className="text-xs text-center">
                        <Trans
                          id="SaOL3y"
                          components={{
                            0: (
                              <button
                                data-element-id="chat-input-usage-limits-details-button"
                                onClick={() => {
                                  ne(true);
                                }}
                                className="underline font-bold"
                              />
                            ),
                          }}
                        />
                      </span>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
        <ChatRightPanelView
          open={null !== activePanel}
          maxWidth={activePanel?.maxWidth}
        >
          {np ? (
            <LazyCanvas
              value={content}
              maxLength={r5}
              onMessageContentUpdate={rt}
              onGetAIResponse={lI}
              onClose={rM}
              key={`draft-${chatID}-${edittingIndex}`}
            />
          ) : activePanel?.type === "attachment" ? (
            <LazyDocumentPreview
              attachment={activePanel.attachment}
              onClose={closePanel}
              key={activePanel.attachment.id}
            />
          ) : selectedArtifact ? (
            <LazyArtifactsPanel
              onClose={closePanel}
              toolInfoLookup={dS}
              selectedArtifact={selectedArtifact}
              artifactsGroupsMap={artifactsGroupsMap}
              selectArtifact={selectArtifact}
              onUnpinArtifacts={() => {
                setPinArtifacts(false);
                closePanel();
              }}
              onShareArtifact={ah ? void 0 : dJ}
              isExampleChat={dv()}
            />
          ) : ny ? (
            <LazyChatFilesPanel
              chatID={chatID}
              modelInfo={t_}
              messages={messages}
              estimatedCost={estimatedCost}
              promptCachingEnabled={modelParameters.promptCachingEnabled}
              chatTitle={chatTitle}
              attachmentRegistry={attachmentRegistry}
              onDeleteAttachment={chatController.deleteAttachment}
              selectedMultimodelIDs={selectedMultimodelIDs}
              isTemporaryChat={isTemporaryChat}
              onRegenerateTitleClicked={dV}
              currentFolder={e8}
              showCostEstimation={allowToShowCostEstimation}
              onMessageSelected={dG}
              onRequestCloudLogin={onRequestCloudLogin}
              onViewSnapshot={dX}
              onClose={closePanel}
              key={chatID}
            />
          ) : null}
        </ChatRightPanelView>
        {isChatFeatureEnabled("modelSettings", chatFeatures) && (
          <ModelSettingsDialog
            showSystemMessage={isChatFeatureEnabled(
              "systemMessage",
              chatFeatures,
            )}
            systemMessage={systemMessage2}
            setSystemMessage={setSystemMessage2}
            open={sM}
            setOpen={sI}
            modelInfo={t_}
            setModel={(e) => {
              rf(e);
              setSelectedMultimodelIDs([e]);
              setTimeout(() => {
                rL();
              }, 400);
            }}
            modelParameters={modelParameters}
            onUpdateModelParameters={setModelParameters}
            streaming={streaming3}
            setStreaming={setStreaming3}
            allowChangeModel={
              allowChangeModel && !fallbackCharacter?.isEnforceDefaultModel
            }
            allowCustomModel={allowCustomModel}
            modelEnabledMap={orgModelSettings}
            systemModels={systemModels}
            isMultiModelMode={selectedMultimodelIDs.length > 1}
          />
        )}
        <AppDialog
          data-element-id="chat-pinned-messages-dialog"
          open={ay}
          setOpen={ak}
          wide={true}
        >
          <h3 className="text-lg font-semibold text-center">
            <Trans id="AURbCJ" />
          </h3>
          <div className="mt-6 mb-8 ">
            {messages
              .map((e, t) => ({
                ...e,
                index: t,
              }))
              .filter((e) => e.isPinned)
              .map((e) => (
                <div
                  data-element-id="chat-pinned-message-item"
                  data-element-key={e.uuid}
                  className={
                    "my-4 relative hover:first:[&>div]:bg-[unset] bg-gray-50 hover:bg-gray-100 rounded-md cursor-pointer\n                    dark:bg-zinc-800 dark:hover:bg-zinc-600\n                  "
                  }
                  onClick={() => {
                    ak(false);
                    dN(e.index);
                  }}
                  key={e.index}
                >
                  <ConversationMessages
                    showActions={false}
                    message={e}
                    onWebSearchSourcesClick={dH}
                    lookupPluginByCallParam={dL}
                    functionInfo={
                      e.function_call || "function" === e.role
                        ? allPlugins.find(
                            (t) =>
                              t.id === e.function_call?.name || t.id === e.name,
                          )
                        : null
                    }
                    fontSize={fontSize2}
                    showTimestamp={false}
                    renderAvatar={dM}
                    contentWidth={contentWidth3}
                    showKnowledgeBaseResults={showKnowledgeBaseResults}
                    showOpenInCodePen={iM}
                  />
                  <ConfirmationButton
                    data-element-id="chat-pinned-message-unpin-button"
                    onConfirmed={() => du(e.index)}
                    className="absolute -top-2 -end-2 z-10"
                  >
                    <CloseCircleIcon
                      className={
                        "w-5 h-5 text-gray-400 hover:text-gray-600\n                      dark:text-zinc-100 dark:hover:text-zinc-400\n                    "
                      }
                    />
                  </ConfirmationButton>
                </div>
              ))}
          </div>
        </AppDialog>
        <WebSearchSourcesDialogView
          open={aN.open}
          setOpen={(e) =>
            aC((t) => ({
              ...t,
              open: e,
            }))
          }
          sources={aN.sources}
        />
        <AppDialog
          data-element-id="chat-agent-info-dialog"
          open={!!aX}
          setOpen={aQ}
          wide={true}
        >
          {aX
            ? ((eC = tc(aX.id)),
              (e_ = eC?.isEnforceDefaultModel
                ? getModelInfo(eC?.defaultModel)
                : null),
              (
                <CurrentCharacter
                  character={eC}
                  installedPlugins={allPlugins}
                  responseModels={e_ ? [e_] : dq}
                  allowChange={false}
                  showDetails={true}
                  modelTitle={e_?.title}
                  showPlugins={isChatFeatureEnabled("usePlugins", chatFeatures)}
                  memories={i9}
                  canUseTemporaryChats={ni}
                />
              ))
            : null}
        </AppDialog>
        <AppDialog
          data-element-id="chat-model-info-dialog"
          open={!!model}
          setOpen={setModel}
          wide={!!fallbackCharacter}
        >
          {model
            ? ((eO = getModelInfo(model)),
              fallbackCharacter ? (
                <CurrentCharacter
                  character={fallbackCharacter}
                  installedPlugins={allPlugins}
                  responseModels={dq}
                  allowChange={false}
                  showDetails={true}
                  modelTitle={
                    getModelInfo(fallbackCharacter.defaultModel)?.title
                  }
                  showPlugins={isChatFeatureEnabled("usePlugins", chatFeatures)}
                  memories={i7}
                  canUseTemporaryChats={ni}
                />
              ) : (
                <div>
                  {eO && isChatFeatureEnabled("modelSettings", chatFeatures) ? (
                    <div>
                      <div className="flex items-center justify-center gap-2">
                        <div>
                          <ModelAndProviderIcons
                            size="medium"
                            model={model}
                            defaultURL={rB}
                          />
                        </div>
                        <div>
                          <div className="text-base font-semibold">
                            {eO.title}
                          </div>
                          <div className="text-gray-500 text-xs">
                            {eO.modelID}
                          </div>
                        </div>
                      </div>
                      <div className="mt-4">{eO?.details}</div>
                    </div>
                  ) : (
                    <div>
                      {customBrandSection ? (
                        customBrandSection()
                      ) : (
                        <div className="text-center">
                          <Trans id="INI7x0" />
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))
            : null}
        </AppDialog>
        {isChatFeatureEnabled("showUsageLimitsMessage", chatFeatures) && (
          <ChatLimitsDialog
            open={a8}
            setOpen={ne}
            modelID={fallbackModel}
            characterID={fallbackCharacter?.id}
            pluginUUIDs={lb?.map((e) => e.uuid)}
          />
        )}
        {inputQueue?.length ? (
          <div className="fixed z-50 bottom-40 sm:end-20 max-w-full sm:max-w-[300px] px-10">
            <InputQueueView inputQueue={inputQueue} />
          </div>
        ) : null}
        <OutputSettingsDialogView
          open={si}
          setOpen={sr}
          outputFormat={outputFormat}
          setOutputFormat={setOutputFormat}
          outputTone={outputTone}
          setOutputTone={setOutputTone}
          outputStyle={outputStyle}
          setOutputStyle={setOutputStyle}
          outputLanguage={outputLanguage}
          setOutputLanguage={setOutputLanguage}
          outputCustomInstructions={outputCustomInstructions}
          setOutputCustomInstructions={setOutputCustomInstructions}
          customInstructionsMaxLength={r1 ? rq : void 0}
          actionButtonClassNames={composerActionButtonClasses}
        />
        <AppDialog
          data-element-id="chat-tool-call-detail-dialog"
          open={ie}
          setOpen={is}
          wide2={true}
          position="top"
        >
          {ie ? (
            <ToolCallDetails
              toolCall={ie?.toolCall}
              lookupPluginByCallParam={dL}
              getToolResultMessage={dc}
            />
          ) : null}
        </AppDialog>
        {enableFloatingToolbar2 ? (
          <SelectionPanel
            cssSelector={'[data-element-id="response-block"]'}
            onQuote={(e) => {
              rt((t) => {
                let s = t ? t.trim() + "\n\n" : "";
                return `${s}> ${e.replace(/\n/g, "\n> ")}

`;
              });
              rL();
            }}
            onAsk={({ selectedText, position }) => {
              im((s) => [
                ...s,
                {
                  id: uuidv4(),
                  question: selectedText,
                  historyMessages: messages,
                  modelID: lM?.id,
                  position,
                },
              ]);
            }}
          />
        ) : null}
        {iu.map((e) => (
          <SideChat
            question={e.question}
            position={e.position}
            historyMessages={e.historyMessages}
            modelID={e.modelID}
            showModelPicker={lL}
            onModelChange={(e) => {
              nJ((t) => ({
                ...t,
                model: e,
              }));
              let t = getModelInfo(e)?.title || e;
              toast.success(
                CoreI18n._({
                  id: "v_N3fQ",
                  values: {
                    newModelTitle: t,
                  },
                }),
              );
            }}
            onClose={() => {
              im((t) => t.filter((t) => t.id !== e.id));
            }}
            key={e.id}
          />
        ))}
        <AppDialog
          data-element-id="chat-prompt-preview-dialog"
          open={iE}
          setOpen={iR}
          title={
            iz?.title ||
            CoreI18n._({
              id: "mryL0B",
            })
          }
          wide2={true}
          customZ="z-[80]"
          showCloseButton={false}
        >
          <div className="mt-4 space-y-4">
            <div className="whitespace-pre-wrap break-words text-sm">
              {iz?.prompt || ""}
            </div>
            <div className="flex items-center justify-end gap-2">
              <button
                data-element-id="chat-prompt-preview-use-button"
                className="text-white bg-blue-600 hover:bg-blue-600/80 active:bg-blue-600/75 focus-visible:outline-blue-600 py-2.5 px-4 rounded-xl antialiased justify-center items-center gap-1.5 inline-flex text-center text-sm sm:text-base font-semibold leading-normal disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:text-neutral-500 focus-visible:outline-offset-2 transition-colors"
                onClick={() => {
                  av(false);
                  ol(iz);
                  iR(false);
                }}
              >
                <Trans id="v5uSXR" />
              </button>
              <button
                data-element-id="chat-prompt-preview-close-button"
                onClick={() => {
                  iR(false);
                }}
                className="focus-visible:outline-white bg-white text-slate-800 hover:bg-slate-200 active:bg-slate-300 py-2.5 px-4 rounded-xl antialiased justify-center items-center gap-1.5 inline-flex text-center text-sm sm:text-base font-semibold leading-normal disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:text-neutral-500 focus-visible:outline-offset-2 transition-colors"
              >
                <Trans id="yz7wBu" />
              </button>
            </div>
          </div>
        </AppDialog>
        <ChatSnapshotViewerDialogView
          open={i2}
          setOpen={i5}
          chatID={chatID}
          snapshotID={snapshotID}
          onRestore={(e) => {
            onRestoreToNewChat(e);
          }}
        />
        <AppDialog
          data-element-id="chat-share-artifact-dialog"
          open={!!e0}
          setOpen={(e) => {
            e || e1(null);
          }}
          wide={true}
        >
          {e0 ? (
            <ShareArtifact
              source={e0.source}
              inputParams={e0.inputParams}
              title={chatTitle}
              onOpenManageSharedLinks={
                onOpenManageSharedLinks
                  ? (e) => {
                      e1(null);
                      onOpenManageSharedLinks(e);
                    }
                  : void 0
              }
              showManageSharedLinks={!!onOpenManageSharedLinks}
            />
          ) : null}
        </AppDialog>
        <ResponseStatsDialog
          open={!!response}
          setOpen={(e) => {
            e || setResponse(null);
          }}
          response={response}
          modelInfo={response ? getModelInfo(response.model) : void 0}
          showCostEstimation={allowToShowCostEstimation}
        />
        {nb ? <ImageViewerDialog {...nb} onClose={() => nj(null)} /> : null}
      </div>
    );
  return (
    <AttachmentViewerProvider
      attachmentRegistry={attachmentRegistry}
      onViewAttachment={nw}
      onViewImage={nv}
    >
      {d2}
    </AttachmentViewerProvider>
  );
}
