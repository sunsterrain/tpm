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
  getTextOrContent,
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
  useSideChatSettings,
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
  messageX2knav,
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
import { ChatSpaceBackground } from "../components/layout/ChatSpaceBackground.jsx";
import { ChatConversationStarterItem } from "../components/layout/ChatConversationStarterItem.jsx";
import { ChatConversationStarterEditButton } from "../components/buttons/ChatConversationStarterEditButton.jsx";
import { Column1 } from "../components/layout/Column.jsx";
import { ChatInputQueueDisableButton } from "../components/buttons/ChatInputQueueDisableButton.jsx";
import { Row1, RowCentered2, RowEnd2 } from "../components/layout/Row.jsx";
import { ChatSpaceEndPart } from "../components/layout/ChatSpaceEndPart.jsx";
import { EditMessageLabel } from "../components/layout/EditMessageLabel.jsx";
import { MessageInput } from "../components/layout/MessageInput.jsx";
import { ChatInputUsageLimitsDetailsButton } from "../components/buttons/ChatInputUsageLimitsDetailsButton.jsx";
import { ChatPinnedMessageItem } from "../components/layout/ChatPinnedMessageItem.jsx";
import { GrayCaption } from "../components/text/Muted.jsx";
import { ChatPromptPreviewUseButton } from "../components/buttons/ChatPromptPreviewUseButton.jsx";
import { ChatPromptPreviewCloseButton } from "../components/buttons/ChatPromptPreviewCloseButton.jsx";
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
  let value,
    value2,
    matches,
    total_tokens,
    matches2,
    value3,
    value4,
    value5,
    ActivePromotionHookResult = ActivePromotionHook(),
    { percentOff, endDateShort } = ActivePromotionHookResult || {},
    [loading, setLoading] = React.useState(!!chatController?.getIsLoading()),
    [text, setText] = React.useState(""),
    [text2, setText2] = React.useState(""),
    ref = React.useRef(onUnauthorized);
  React.useEffect(() => {
    ref.current = onUnauthorized;
  }, [onUnauthorized]);
  let [draftContent, setDraftContent] = useDraftContent({}),
    text3 = preloadChatData ? chatID : "GLOBAL_NEW_CHAT_DRAFT_ID",
    [state, setState] = React.useState(text3),
    draftContentEntry = draftContent?.[state],
    [messages, setMessages] = React.useState(preloadChatData?.messages || []),
    [attachmentRegistry, setAttachmentRegistry] = React.useState(
      preloadChatData?.attachmentRegistry || {},
    ),
    [chatTitle, setChatTitle] = React.useState(
      preloadChatData?.chatTitle || "",
    ),
    [flag, setFlag] = React.useState(false),
    [state2, setState2] = React.useState(null),
    [flag2, setFlag2] = React.useState(false),
    callback = React.useCallback(
      (value6) => {
        chatController.saveMessages(value6);
      },
      [chatController],
    ),
    isNewChat = 0 === messages.length,
    [content, setContent] = React.useState(
      getTextOrContent(draftContentEntry) ||
        (defaultEdittingIndex > -1 &&
          getMessageText(messages[defaultEdittingIndex]?.content)) ||
        "",
    ),
    [folderList] = useFolderList([]),
    currentFolder =
      preloadChatData &&
      folderList.find((item) => item.id === preloadChatData.folderID),
    model2 = isChatFeatureEnabled("modelSettings", chatFeatures)
      ? currentFolder?.settings?.model
      : null,
    isMissing = isNewChat && !model2,
    [defaultModel, setDefaultModel] = useDefaultModel(defaultModelId),
    [defaultSystemMessage] = useDefaultSystemMessage(defaultSystemPrompt),
    [customModels2] = useCustomModels2([]),
    [characterSettings2] = useCharacterSettings2({}),
    userCharacters = preloadUserData?.userCharacters,
    text4 =
      0 ===
      React.useMemo(
        () =>
          [...(userCharacters || []), ...(systemCharacters || [])]
            .filter(Boolean)
            .filter((item) =>
              isAgentPinned({
                character: item,
                characterSettings: characterSettings2,
              }),
            ),
        [userCharacters, systemCharacters, characterSettings2],
      ).length
        ? "center"
        : "top",
    findCharacterByID = React.useCallback(
      (value6) =>
        [...(userCharacters || []), ...(systemCharacters || [])].find(
          (item) => item.id === value6,
        ),
      [userCharacters, systemCharacters],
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
        let characterByID = findCharacterByID(preloadChatData.character?.id);
        return !characterByID && isNewChat
          ? currentFolder?.settings?.assignedAgentID
            ? findCharacterByID(currentFolder?.settings?.assignedAgentID)
            : null
          : characterByID;
      }
      return defaultSelectedCharacter || null;
    }),
    callback2 = () =>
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
            : model2
              ? {
                  model: model2,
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
    [fallbackModel, setFallbackModel] = React.useState(() => callback2().model),
    value7 = React.useMemo(
      () => customModels2.find((item) => item.id === fallbackModel),
      [customModels2, fallbackModel],
    ),
    modelInfo = React.useMemo(
      () =>
        value7 ||
        getModelInfo(fallbackModel) || {
          ...getModelInfo(getAvailableDefaultModel()),
          isUsingFallbackModel: true,
        },
      [fallbackModel, getModelInfo, value7, getAvailableDefaultModel],
    ),
    [selectedMultimodelIDs, setSelectedMultimodelIDs] = React.useState(() => {
      let { multiModels } = callback2(),
        filtered = (Array.isArray(multiModels) ? multiModels : []).filter(
          (item) => getModelInfo(item),
        );
      return filtered.length ? filtered : [modelInfo.id];
    }),
    { defaultModelParameters, setDefaultModelParameters } =
      DefaultModelParametersHook(),
    [streaming] = useStreaming(true),
    [modelsSettings2] = useModelsSettings2({}),
    [thinkingOptions, setThinkingOptions] = useThinkingOptions(null),
    value8 = React.useMemo(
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
    callback3 = React.useCallback(
      (value6) => {
        let modelInfo2 = getModelInfo(value6),
          reasoningSupported =
            modelInfo2?.reasoningSupported || modelInfo2?.thinkingSupported;
        return {
          ...(modelInfo2?.streamOutputSupported === false
            ? {
                streaming: false,
              }
            : {}),
          ...(!reasoningSupported
            ? {
                reasoningEffort: null,
              }
            : {}),
          ...(!modelInfo2?.thinkingSupported
            ? {
                thinkingOptions: null,
              }
            : {}),
        };
      },
      [getModelInfo],
    ),
    callback4 = React.useCallback(
      ({ model: model3, character: character2 }) => {
        let chatParams = preloadChatData?.chatParams,
          OpenAIChatCompletionsAdapterResult =
            OpenAIChatCompletionsAdapter(character2),
          modelParameters2 = modelsSettings2[model3]?.overrideGlobalParams
            ? modelsSettings2[model3].modelParameters
            : null,
          callback3Result = callback3(model3);
        return {
          ...value8,
          ...(chatParams ||
            OpenAIChatCompletionsAdapterResult ||
            modelParameters2),
          ...callback3Result,
        };
      },
      [value8, callback3, modelsSettings2, preloadChatData],
    ),
    {
      streaming: streaming2,
      systemMessage,
      thinkingOptions: thinkingOptions2,
      ...value9
    } = callback4({
      model: fallbackModel,
      character: fallbackCharacter,
    }),
    [modelParameters, setModelParameters] = React.useState(value9),
    [streaming3, setStreaming3] = React.useState(streaming2),
    [systemMessage2, setSystemMessage2] = React.useState(systemMessage),
    [estimatedCost, setEstimatedCost] = React.useState(
      preloadChatData?.tokenUsage,
    ),
    [persisted, setPersisted] = React.useState(!!preloadChatData),
    [deltaMessage, setDeltaMessage] = React.useState({}),
    [userProfiles] = useUserProfiles([]),
    value10 = React.useMemo(
      () => (userProfiles || []).find((item) => item.isCurrent),
      [userProfiles],
    ),
    [enterToSend, setEnterToSend] = useEnterToSend(true),
    [soundMode] = useSoundMode(true),
    [isOpen, setIsOpen] = React.useState(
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
    isMissing2 = !!(
      outputTone ||
      outputLanguage ||
      outputStyle ||
      outputFormat ||
      outputCustomInstructions
    ),
    [voiceAutoSend] = useVoiceAutoSend(false),
    [isOpen2, setIsOpen2] = React.useState(false),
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
    [flag3, setFlag3] = React.useState(false),
    [flag4, setFlag4] = React.useState(false),
    [enabledPluginsMap2] = useEnabledPluginsMap2({}),
    [activatePlugins, setActivatePlugins] = useActivatePlugins(true),
    [userPluginSettings] = useUserPluginSettings({}),
    chatRuntimeContext = useChatRuntimeContext(),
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
    } = chatRuntimeContext.serverHostConfig || {},
    matches3 = currentUser?.externalUserID === "anonymous",
    fileUploadMaxTokens = metadata?.fileUploadMaxTokens,
    trimmed =
      metadata?.finalizeResponsePrompt?.trim() ||
      finalizeResponseSettings2?.prompt?.trim() ||
      FINALIZE_RESPONSES_PROMPT,
    [flag5, setFlag5] = React.useState(false),
    [flag6, setFlag6] = React.useState(false),
    [fontSize2] = useFontSize2("small"),
    [isOpen3, setIsOpen3] = React.useState(false),
    [record, setRecord] = React.useState({
      open: false,
      sources: [],
    }),
    [state3, setState3] = React.useState(
      (defaultEdittingIndex > -1 &&
        Array.isArray(messages[defaultEdittingIndex]?.content) &&
        handleContentAttachments({
          content: messages[defaultEdittingIndex].content,
          attachments: attachmentRegistry,
        }).filter((item) => "text" !== item.type)) ||
        getAttachmentFiles(draftContentEntry) ||
        [],
    ),
    [flag7, setFlag7] = React.useState(false),
    [count, setCount] = React.useState(0),
    [state4, setState4] = React.useState(new Set()),
    [state5, setState5] = React.useState(new Map()),
    value11 = React.useMemo(() => {
      let number = 0,
        number2 = 0;
      for (let item of state3) {
        let value6 = state5.get(item.id);
        if (value6) {
          number += value6.progress * value6.total;
          number2 += value6.total;
        }
      }
      return number2 ? Math.floor((number / number2) * 100) : 0;
    }, [state3, state5]),
    [inert, setInert] = React.useState(false),
    ref2 = React.useRef(false),
    callback5 = React.useCallback(() => {
      ref2.current = false;
      setInert(false);
    }, []),
    [state6, setState6] = React.useState(new Set()),
    [flag8, setFlag8] = React.useState(false),
    [flag9, setFlag9] = React.useState(false),
    isMissing3 = !!content && flag9,
    [openEditorClicked, setOpenEditorClicked] = useOpenEditorClicked(false),
    [flag10, setFlag10] = React.useState(false),
    [model, setModel] = React.useState(false),
    [syncSettingsEnabledMap] = useSyncSettingsEnabledMap({}),
    [inputQueue, setInputQueue] = React.useState([]),
    [showEstimatedCost2] = useShowEstimatedCost2(false),
    [flag11, setFlag11] = React.useState(true),
    [isOpen4, setIsOpen4] = React.useState(false),
    [pinArtifacts, setPinArtifacts] = usePinArtifacts(true),
    [results, setResults] = React.useState([]),
    canUseTemporaryChats = isChatFeatureEnabled(
      "allowTemporaryChats",
      chatFeatures,
    ),
    [isTemporaryChat, setIsTemporaryChat] = React.useState(
      () =>
        canUseTemporaryChats &&
        !preloadChatData &&
        fallbackCharacter?.temporaryChatByDefault === true,
    ),
    { activePanel, openPanel, closePanel } = (function ({
      sidebarOpen: sidebarOpen2,
      sidebarWidth: sidebarWidth2,
      onCloseDesktopSidebar: onCloseDesktopSidebar2,
    }) {
      let [state7, setState7] = React.useState(null),
        callback6 = React.useCallback(() => setState7(null), []),
        value6 = React.useCallback(
          (state72) => {
            hasRoomForSidePanel(state72, sidebarWidth2) ||
              onCloseDesktopSidebar2();
            setState7(state72);
          },
          [onCloseDesktopSidebar2, sidebarWidth2],
        );
      React.useEffect(() => {
        let handleResize = () => {
          state7 &&
            sidebarOpen2 &&
            !hasRoomForSidePanel(state7, sidebarWidth2) &&
            callback6();
        };
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
      }, [state7, sidebarOpen2, sidebarWidth2, callback6]);
      return {
        activePanel: state7,
        openPanel: value6,
        closePanel: callback6,
      };
    })({
      sidebarOpen,
      sidebarWidth,
      onCloseDesktopSidebar,
    }),
    matches4 = activePanel?.type === "draft",
    callback7 = React.useCallback(() => {
      openPanel({
        type: "draft",
        editingIndex: edittingIndex,
      });
    }, [openPanel, edittingIndex]);
  React.useEffect(() => {
    matches4 && activePanel.editingIndex !== edittingIndex && closePanel();
  }, [matches4, activePanel, edittingIndex, closePanel]);
  let [state8, setState8] = React.useState(null),
    handleViewImage = React.useCallback(
      ({ src, alt, name }) =>
        setState8({
          src,
          alt,
          name,
        }),
      [],
    ),
    handleViewAttachment = React.useCallback(
      ({ attachment }) => {
        if (isImageAttachment(attachment))
          return void setState8({
            attachment,
          });
        let isMissing4 =
          !!attachment.id && activePanel?.attachment?.id === attachment.id;
        activePanel?.type === "attachment" && isMissing4
          ? closePanel()
          : openPanel({
              type: "attachment",
              attachment,
            });
      },
      [activePanel, openPanel, closePanel],
    ),
    matches5 = activePanel?.type === "chat-info",
    value12 = React.useCallback(() => {
      matches5
        ? closePanel()
        : openPanel({
            type: "chat-info",
            maxWidth: 450,
          });
    }, [matches5, openPanel, closePanel]),
    value13 = React.useCallback(
      (value6) =>
        openPanel({
          type: "artifacts",
          id: value6,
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
      messages: messages2,
      selectedArtifactID,
      autoOpenEnabled,
      onSelect,
      onClose,
    }) {
      let ref3 = React.useRef(false),
        items = React.useMemo(
          () =>
            messages2
              .flatMap((item) =>
                "tm_multi_responses" === item.type
                  ? item.responses.flatMap((response2) => response2.messages)
                  : item,
              )
              .filter(isHtmlOrMarkdownToolMessage),
          [messages2],
        ),
        value6 = React.useMemo(() => {
          let map = new Map();
          for (let index = items.length - 1; index >= 0; index--) {
            let item = items[index],
              PluginIdentityResult = PluginIdentity(item),
              items2 = map.get(PluginIdentityResult);
            items2
              ? items2.unshift(item)
              : map.set(PluginIdentityResult, [item]);
          }
          return map;
        }, [items]),
        value14 = React.useMemo(() => {
          let map = new Map();
          for (let item of value6.values())
            item.forEach((item2, index) => {
              map.set(item2.uuid, {
                versionNumber: index + 1,
                versionCount: item.length,
              });
            });
          return map;
        }, [value6]),
        value15 = React.useCallback(
          (value16) => {
            items.some((item) => item.uuid === value16) && onSelect(value16);
          },
          [items, onSelect],
        ),
        value17 = React.useCallback(() => {
          ref3.current = true;
        }, []);
      React.useEffect(() => {
        if (ref3.current) {
          ref3.current = false;
          items.length &&
            autoOpenEnabled &&
            window.innerWidth >= 1024 &&
            onSelect(items[items.length - 1].uuid);
        }
      }, [items, autoOpenEnabled, onSelect]);
      let value18 = selectedArtifactID
        ? items.find((item) => item.uuid === selectedArtifactID) ||
          items[items.length - 1]
        : null;
      React.useEffect(() => {
        selectedArtifactID &&
          (value18
            ? value18.uuid !== selectedArtifactID && onSelect(value18.uuid)
            : onClose());
      }, [selectedArtifactID, value18, onSelect, onClose]);
      return {
        selectedArtifact: value18,
        artifactsGroupsMap: value6,
        artifactVersions: value14,
        selectArtifact: value15,
        showNextLatestArtifact: value17,
      };
    })({
      messages,
      selectedArtifactID:
        activePanel?.type === "artifacts" ? activePanel.id : null,
      autoOpenEnabled:
        pinArtifacts && (!activePanel || "artifacts" === activePanel.type),
      onSelect: value13,
      onClose: closePanel,
    }),
    ref4 = React.useRef(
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
      let id2 =
        preloadChatData?.messages?.[preloadChatData?.messages?.length - 1]
          ?.inlineCharacterInfo?.id;
      return (id2 && findCharacterByID(id2)) || null;
    }),
    [titleGenerationSettings] = useTitleGenerationSettings({
      prompt: chatTitlePrompt,
      model: "",
    }),
    [value19, callback8] = useSideChatSettings({
      model: "",
    }),
    [state9, setState9] = React.useState(thinkingOptions2),
    [enableBackgroundMode, setEnableBackgroundMode] =
      useEnableBackgroundMode(false),
    [enableKB, setEnableKB] = useEnableKB(false),
    [memorySettings] = useMemorySettings(DEFAULT_MEMORY_SETTINGS),
    { getLatestUserMemories, getMemoriesByEntity } = useUserMemories(),
    [contentWidth3] = useContentWidth3(DEFAULT_CONTENT_WIDTH),
    [customNumberMessagesToLoad2] = useCustomNumberMessagesToLoad2(
      DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD,
    ),
    [isOpen5, setIsOpen5] = React.useState(null),
    [response, setResponse] = React.useState(null),
    id = React.useRef(new Set()),
    [queueDelaySeconds] = useQueueDelaySeconds(DEFAULT_QUEUE_DELAY_SECONDS),
    [items3, setItems3] = React.useState([]),
    { mcpConnections, getClientSideMCPClient } = OAuthClient(),
    [hiddenInputActions, setHiddenInputActions] = useHiddenInputActions(
      DEFAULT_HIDDEN_INPUT_ACTIONS,
    ),
    [flag12, setFlag12] = React.useState(false),
    { renderShortcut } = useShortcutRenderer(),
    [selectMode, setSelectMode] = React.useState(false),
    [selectedMessageUUIDs, setSelectedMessageUUIDs] = React.useState(new Set()),
    showOpenInCodePen = React.useMemo(
      () => isChatFeatureEnabled("openInCodePen", chatFeatures),
      [chatFeatures],
    ),
    isChatFeatureEnabledResult = isChatFeatureEnabled(
      "showMultiResponseInfo",
      chatFeatures,
    ),
    matches6 =
      chatFeatures?.actionButtons !== false &&
      isChatFeatureEnabled("actionButtons.select-mode", chatFeatures),
    int = parseInt(customNumberMessagesToLoad2),
    [isOpen6, setIsOpen6] = React.useState(false),
    [state10, setState10] = React.useState(null),
    [enableFloatingToolbar2] = useEnableFloatingToolbar2(true),
    [state11, setState11] = React.useState(null),
    [isOpen7, setIsOpen7] = React.useState(false),
    [snapshotID, setSnapshotID] = React.useState(null),
    isChatFeatureEnabledResult2 = isChatFeatureEnabled(
      "useMemory",
      chatFeatures,
    ),
    memories = React.useMemo(
      () =>
        isChatFeatureEnabledResult2 && fallbackCharacter
          ? getMemoriesByEntity({
              entity: "agent",
              entityID: fallbackCharacter.id,
            })
          : [],
      [isChatFeatureEnabledResult2, fallbackCharacter, getMemoriesByEntity],
    ),
    memories2 = React.useMemo(
      () =>
        isChatFeatureEnabledResult2 && flag10?.id
          ? getMemoriesByEntity({
              entity: "agent",
              entityID: flag10.id,
            })
          : [],
      [isChatFeatureEnabledResult2, flag10?.id, getMemoriesByEntity],
    ),
    value20 = isChatFeatureEnabledResult2 ? memorySettings : null,
    callback9 = React.useCallback(() => {
      setDraftContent((previousDraftContent) => {
        if (!previousDraftContent || !(state in previousDraftContent))
          return previousDraftContent || {};
        let { [state]: value6, ...value14 } = previousDraftContent;
        return value14;
      });
    }, [state, setDraftContent]),
    handleMessageContentUpdate = React.useCallback(
      (callback6) => {
        if ("function" == typeof callback6)
          setContent((previousContent) => {
            let text5 = callback6(previousContent);
            "string" != typeof text5 ||
              -1 !== edittingIndex ||
              isTemporaryChat ||
              setDraftContent((previousDraftContent) =>
                mergeIntoMessageField(previousDraftContent, state, {
                  content: text5,
                }),
              );
            return text5;
          });
        else {
          setContent(callback6);
          "string" != typeof callback6 ||
            -1 !== edittingIndex ||
            isTemporaryChat ||
            setDraftContent((previousDraftContent) =>
              mergeIntoMessageField(previousDraftContent, state, {
                content: callback6,
              }),
            );
        }
      },
      [state, edittingIndex, isTemporaryChat, setDraftContent, setContent],
    );
  React.useEffect(() => {
    -1 !== edittingIndex ||
      isTemporaryChat ||
      setDraftContent((previousDraftContent) =>
        mergeIntoMessageField(previousDraftContent, state, {
          attachmentFiles: state3,
        }),
      );
  }, [state, state3, edittingIndex, isTemporaryChat, setDraftContent]);
  React.useEffect(() => {
    isTemporaryChat && callback9();
  }, [callback9, isTemporaryChat]);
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
    ref5 = React.useRef(),
    divRef4 = React.useRef(),
    buttonRef = React.useRef(),
    buttonRef2 = React.useRef();
  useClickOutside(divRef, () => setFlag3(false));
  useClickOutside(divRef2, (event) => {
    buttonRef2.current?.contains(event.target) || setFlag4(false);
  });
  useClickOutside(divRef4, (event) => {
    buttonRef.current?.contains(event.target) || setFlag6(false);
  });
  let callback10 = React.useCallback((value6, value14 = true, value15) => {
      if (!divRef3.current) return;
      let value16 = value6;
      value16 || (value16 = divRef3.current.scrollHeight);
      divRef3.current.scrollTo({
        top: value16,
        behavior:
          (function () {
            try {
              return window.self !== window.top;
            } catch (error) {
              return true;
            }
          })() || !value14
            ? void 0
            : "smooth",
      });
    }, []),
    callback11 = React.useCallback(
      (value6, value14) => {
        callback10(value6, false, value14);
      },
      [callback10],
    ),
    callback12 = React.useCallback(
      (value6 = "end", value14) => {
        let element = document.querySelectorAll(".response-block")[0];
        callback10(
          Math.max(
            element?.offsetTop -
              100 +
              ("end" === value6 ? element?.offsetHeight : 0),
            0,
          ),
          true,
          value14,
        );
      },
      [callback10],
    ),
    callback13 = React.useMemo(
      () =>
        Lodash.default.throttle(
          () => callback11(void 0, "throttle_scroll"),
          100,
        ),
      [callback11],
    ),
    callback14 = React.useCallback(
      ({ model: model3, character: character2 }) => {
        if (!isNewChat) {
          let {
            streaming: streaming4,
            reasoningEffort,
            thinkingOptions: thinkingOptions3,
          } = callback3(model3);
          void 0 !== streaming4 && setStreaming3(streaming4);
          void 0 !== reasoningEffort &&
            setModelParameters((previousModelParameters) => ({
              ...previousModelParameters,
              reasoningEffort,
            }));
          void 0 !== thinkingOptions3 && setState9(thinkingOptions3);
          return;
        }
        let {
          streaming: streaming5,
          systemMessage: systemMessage3,
          thinkingOptions: thinkingOptions4,
          ...modelParameters2
        } = callback4({
          model: model3,
          character: character2,
        });
        setModelParameters(modelParameters2);
        setStreaming3(streaming5);
        setState9(thinkingOptions4);
        void 0 !== systemMessage3 && setSystemMessage2(systemMessage3);
      },
      [callback3, callback4, isNewChat],
    ),
    callback15 = (fallbackCharacter2) => {
      setFallbackCharacter(fallbackCharacter2);
      !persisted &&
        canUseTemporaryChats &&
        fallbackCharacter2?.temporaryChatByDefault &&
        setIsTemporaryChat(true);
      let value6 = fallbackModel;
      if (
        fallbackCharacter2?.isEnforceDefaultModel &&
        fallbackCharacter2?.defaultModel
      ) {
        setFallbackModel((value6 = fallbackCharacter2.defaultModel));
        setSelectedMultimodelIDs([value6]);
      }
      callback14({
        model: value6,
        character: fallbackCharacter2,
      });
    },
    callback16 = React.useCallback(
      (fallbackModel2) => {
        setFallbackModel(fallbackModel2);
        callback14({
          model: fallbackModel2,
          character: fallbackCharacter,
        });
      },
      [fallbackCharacter, callback14],
    ),
    options = {
      ...keyboardShortcuts,
      ...keyboardShortcuts6,
    },
    { getRootProps, isDragActive } = useDropzone({
      onDrop: React.useCallback(
        async (value6) => {
          try {
            let items = await filesToAttachments(value6, {
                saveBlob: ChatStorage_y,
              }),
              mapped = items
                .filter((item) => item instanceof Error)
                .map((item) => item.message);
            if (mapped.length) {
              let joined = mapped.join(", ");
              toast.error(
                CoreI18n._({
                  id: "n8MJ9m",
                  values: {
                    unsupportedFileNames: joined,
                  },
                }),
              );
            }
            let filtered = [...state3, ...items].filter(Boolean);
            if (fileUploadMaxTokens) {
              let total = filtered.reduce(
                (accumulator, item) =>
                  accumulator + item.metadata?.estimatedTokens || 0,
                0,
              );
              if (filtered.length > 100)
                throw Error(
                  CoreI18n._({
                    id: "5u-jhV",
                    values: {
                      fileUploadMaxTokens: fileUploadMaxTokens,
                    },
                  }),
                );
              if (total > fileUploadMaxTokens)
                throw Error(
                  CoreI18n._({
                    id: "-mOvod",
                    values: {
                      fileUploadMaxTokens: fileUploadMaxTokens,
                    },
                  }),
                );
            }
            setState3(filtered);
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
        [state3, fileUploadMaxTokens],
      ),
      noClick: true,
      multiple: true,
      disabled: inert || !isChatFeatureEnabled("uploadDocument", chatFeatures),
    }),
    { i18n } = useLingui(),
    ref6 = React.useRef(null),
    divRef5 = React.useRef(null),
    divRef6 = React.useRef(null),
    isFirstRender = useIsFirstRender(),
    ref7 = React.useRef(false),
    text6 = (0, NextRouter.useRouter)(),
    query = text6.query,
    isChatFeatureEnabledResult3 = isChatFeatureEnabled(
      "communityPrompts",
      chatFeatures,
    ),
    callback17 = React.useCallback((value6) => {
      (value6 || isWideViewport()) && ref6.current?.focus();
    }, []),
    handleClose = React.useCallback(() => {
      closePanel();
      requestAnimationFrame(() => callback17(true));
    }, [closePanel, callback17]),
    isMissing5 = managed && !allowUserAPIKey,
    isMissing6 = !isMissing5,
    isMissing7 = !isMissing5,
    message2 = messages[messages.length - 1],
    matches7 = selectedMultimodelIDs.length > 1,
    matches8 =
      matches7 &&
      message2 &&
      "tm_multi_responses" === message2.type &&
      !message2.primaryResponseID &&
      selectedMultimodelIDs.length === message2.responses.length &&
      Lodash.default.isEmpty(
        Lodash.default.xor(
          selectedMultimodelIDs,
          message2.responses.map((response2) => response2.model),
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
          !customModels2?.find((value6) => value6.id === defaultModel) &&
          setDefaultModel(orgDefaultModel)
        ),
    );
    exec(() => {
      let current;
      (current = ref4.current).onProgress(setState5);
      current.onPendingAttachmentsChanged((value6) => {
        setState4(new Set(value6));
      });
      current.onUploaded(({ attachment, url, blobID }) => {
        setState3((previousState3) =>
          previousState3.map((item) =>
            item.id === attachment.id
              ? {
                  ...item,
                  metadata: {
                    ...item.metadata,
                    base64: void 0,
                    localBlobID: void 0,
                  },
                  text: "tm_text_file" === item.type ? void 0 : item.text,
                  sync: {
                    at: new Date(),
                    blobID,
                    url,
                  },
                }
              : item,
          ),
        );
      });
      current.onError((value6, value14) => {
        value14
          ? toast.error(value6)
          : toast.error(
              CoreI18n._({
                id: "xC39vd",
                values: {
                  errorMessage: value6,
                },
              }),
            );
      });
      current.onUploadFailed(({ attachment, error }) => {
        callback5();
        "storage_limit_exceeded" === error &&
          setCloudStorageExceedPopupData?.({
            exceededAttachment: attachment,
          });
        isMissing7
          ? setState6((previousState6) => {
              previousState6.add(attachment.id);
              return new Set(previousState6);
            })
          : setState3((previousState3) =>
              previousState3.filter((item) => item.id !== attachment.id),
            );
      });
      return () => {
        ref2.current = false;
        current.clearCallbacks();
      };
    });
    exec(() => {
      ref7.current = true;
      return () => {
        ref7.current = false;
      };
    });
    exec(() =>
      (function () {
        let items = [],
          callback6 = (value6, value14) => {
            chatController.on(value6, value14);
            items.push(() => chatController.off(value6, value14));
          };
        callback6("messagesUpdated", (messages2) => {
          setMessages(messages2);
        });
        callback6("attachmentRegistryUpdated", (attachmentRegistry2) => {
          setAttachmentRegistry(attachmentRegistry2);
        });
        callback6("loadingStateUpdated", (loading2) => {
          setLoading(loading2);
        });
        callback6("titleUpdated", (chatTitle2) => {
          setChatTitle(chatTitle2);
        });
        callback6("tokenUsageUpdated", (estimatedCost2) => {
          setEstimatedCost(estimatedCost2);
        });
        if (preloadChatData?.savedControllerState) {
          let { activeResponseGenerators = [] } =
            preloadChatData.savedControllerState;
          activeResponseGenerators.map((activeResponseGenerator) => {
            if (
              chatController
                .getActiveGenerators()
                .find((item) => item.getID() === activeResponseGenerator.id)
            )
              return;
            let value6 = callback23({
              generatorID: activeResponseGenerator.id,
              metadata: activeResponseGenerator.metadata,
            });
            value6.restore(activeResponseGenerator);
            activeResponseGenerator.metadata?.type === "GEN_MAIN_CHAT"
              ? chatController.setMainChatGenerator(value6)
              : activeResponseGenerator.metadata?.type ===
                  "GEN_MULTI_RESPONSE" &&
                chatController.setMultiResponseGenerator({
                  generator: value6,
                  responseID: activeResponseGenerator.metadata?.responseID,
                  messageUUID: activeResponseGenerator.metadata?.messageUUID,
                  getErrorMessage: callback26,
                });
          });
        }
        chatController.getActiveGenerators().forEach((item) => {
          item.getMetadata()?.type === "GEN_MAIN_CHAT" && callback28(item);
        });
        return () => {
          items.forEach((item) => item());
          0 === chatController.getActiveGenerators().length &&
            chatController.destroy();
        };
      })(),
    );
    exec(() => {
      var callback6;
      let flag13, value6, value14, setTimeoutResult;
      flag13 = true;
      value6 = (list) => {
        if (list && list.length) {
          if (flag13) {
            flag13 = false;
            return;
          }
          callback18();
        }
      };
      value14 = null;
      callback6 = function (value15, value16) {
        var setTimeoutResult2;
        return function () {
          clearTimeout(setTimeoutResult2);
          var items = Array.prototype.slice.call(arguments);
          items.unshift(this);
          setTimeoutResult2 = setTimeout(
            value16.bind.apply(value16, items),
            value15,
          );
        };
      };
      setTimeoutResult = setTimeout(() => {
        (value14 = new ResizeObserver(callback6(500, value6))).observe(
          divRef5.current,
        );
        value14.observe(divRef6.current);
      }, 1e3);
      return () => {
        value14?.disconnect();
        clearTimeout(setTimeoutResult);
      };
    });
    exec(
      () =>
        void (
          content?.length &&
          ref6.current?.setSelectionRange(
            content.length,
            content.length,
            "forward",
          )
        ),
    );
    exec(
      () =>
        void (
          preloadChatData &&
          !callback47() &&
          callback11(null, "preload_chat_data")
        ),
    );
    exec(() =>
      (function () {
        let { messageId } = parseChatHash(window.location.href);
        if (messageId) {
          let index = messages.findIndex(
              (message) => message.uuid === messageId,
            ),
            message3 = messages[index];
          message3 && _ViewlSRef.current?.scrollToMessageUUID(message3.uuid);
        }
      })(),
    );
    exec(
      () =>
        void setTimeout(() => {
          callback17();
        }, 300),
    );
    exec(() => () => id.current.forEach((item) => item()));
    return () => {
      returnValues.forEach((returnValue) => returnValue());
    };
  });
  React.useEffect(() => {
    if (query.message && chatID) {
      handleMessageContentUpdate(query.message);
      text6.replace(
        {
          pathname: "/",
        },
        void 0,
        {
          shallow: true,
        },
      );
    }
  }, [chatID, query.message, text6, handleMessageContentUpdate]);
  let thinkingSupported =
    modelInfo?.thinkingSupported &&
    isChatFeatureEnabled("showThinkingProcess", chatFeatures);
  React.useEffect(() => {
    thinkingSupported || setState9(null);
  }, [thinkingSupported, setState9]);
  React.useEffect(() => {
    !modelParameters.reasoningEffort && state9 && setState9(null);
  }, [modelParameters.reasoningEffort, state9]);
  let attachments2 =
    syncSettingsEnabledMap.attachments ?? defaultExportSelections.attachments;
  React.useEffect(() => {
    (!isTemporaryChat || isMissing5) &&
      syncStats?.apis?.blobv2 &&
      attachments2 &&
      JsCookieJsCookie.get("typingmindcloud_token") &&
      state3
        .filter(
          (item) =>
            !item.sync &&
            item.type !== ATTACHMENT_REF_TYPE &&
            !attachmentRegistry[item.id] &&
            !state4.has(item.id) &&
            !state6.has(item.id),
        )
        .forEach((item) => {
          ref4.current.queueUpload(item, {
            temporary: true,
          });
        });
  }, [
    state3,
    attachmentRegistry,
    attachments2,
    syncStats,
    state4,
    state6,
    isTemporaryChat,
    isMissing5,
  ]);
  let messageIndex = searchTarget?.messageIndex ?? -1;
  React.useEffect(() => {
    if (int && preloadChatData?.messages && -1 !== messageIndex) {
      let messages2 = preloadChatData.messages;
      _ViewlSRef.current?.setVisibleMessagesRange({
        start: Math.max(messageIndex - parseInt(int / 2), 0),
        end: Math.min(messageIndex + parseInt(int / 2), messages2.length - 1),
      });
      setTimeout(() => {
        document.getElementById("highlighted-message")?.scrollIntoView({
          behavior: "smooth",
        });
      }, 100);
    }
  }, [preloadChatData, messageIndex, int]);
  let value21 = React.useMemo(
      () =>
        fallbackCharacter?.avatarURL ||
        modelInfo.iconUrl ||
        overrideBotAvatarURL ||
        void 0,
      [fallbackCharacter?.avatarURL, modelInfo.iconUrl, overrideBotAvatarURL],
    ),
    value22 = React.useMemo(() => {
      let mapped = charactersByMessageLimits
          .filter(
            (charactersByMessageLimit) =>
              charactersByMessageLimit.entity === LIMIT_BY.MODEL &&
              charactersByMessageLimit.entityID === modelInfo.id,
          )
          .map((item) => item.rule.quantity),
        mapped2 = charactersByMessageLimits
          .filter(
            (charactersByMessageLimit) =>
              charactersByMessageLimit.entity === LIMIT_BY.CHARACTER &&
              charactersByMessageLimit.entityID === fallbackCharacter?.id,
          )
          .map((item) => item.rule.quantity),
        mapped3 = charactersByMessageLimits
          .filter(
            (charactersByMessageLimit) =>
              charactersByMessageLimit.entity === LIMIT_BY.USER,
          )
          .map((item) => item.rule.quantity),
        list = [
          ...mapped,
          ...mapped2,
          ...charactersByMessageLimits
            .filter(
              (charactersByMessageLimit) =>
                charactersByMessageLimit.entity === LIMIT_BY.ORG,
            )
            .map((item) => item.rule.quantity),
          ...mapped3,
        ];
      return list.length ? Math.min(...list) : 0;
    }, [fallbackCharacter, charactersByMessageLimits, modelInfo]),
    matches9 = value22 > 0,
    maxLength = matches9
      ? Math.max(
          value22 -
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
    value23 = React.useMemo(
      () =>
        Object.keys(enabledPluginsMap2)
          .filter((item) => enabledPluginsMap2[item]?.enabled)
          .filter(Boolean)
          .map((item) => allPlugins.find((allPlugin) => allPlugin.id === item))
          .filter(Boolean),
      [enabledPluginsMap2, allPlugins],
    ),
    items4 = React.useMemo(() => {
      let providerInfoByID = getProviderInfoByID(modelInfo?.providerID),
        providerApiType = getProviderApiType({
          providerInfo: providerInfoByID,
          apiType: modelInfo?.apiType,
        }),
        found = mergeByName(
          providerApiType?.supportedParameters || [],
          modelInfo?.supportedParameters || [],
        ).find((item) => "reasoningEffort" === item.name);
      return Array.isArray(found?.options) ? found.options : null;
    }, [getProviderInfoByID, modelInfo]),
    isMissing8 =
      thinkingSupported && (!items4 || items4.some((item) => "none" !== item)),
    value24 = React.useCallback(
      (value6) => {
        let reasoningEffort = value6?.reasoningEffort || null,
          state92 = value6?.enabled
            ? {
                enabled: true,
              }
            : null;
        setState9(state92);
        setModelParameters((previousModelParameters) => ({
          ...previousModelParameters,
          reasoningEffort: reasoningEffort,
        }));
        if (isNewChat) {
          setThinkingOptions(state92);
          setDefaultModelParameters((previousDefaultModelParameters) => ({
            ...previousDefaultModelParameters,
            reasoningEffort: reasoningEffort,
          }));
        }
      },
      [isNewChat, setDefaultModelParameters, setThinkingOptions],
    ),
    items5 = React.useMemo(
      () => (modelInfo.pluginSupported && activatePlugins ? value23 : []),
      [modelInfo, activatePlugins, value23],
    ),
    value25 = React.useMemo(
      () =>
        messages
          .filter((message) => message.tool_calls?.length)
          .map((item) => item.tool_calls)
          .flat()
          .map((item) => item?.function?.name)
          .filter(Boolean)
          .map((item) => allPlugins.find((allPlugin) => allPlugin.id === item))
          .map((item) =>
            Lodash.default.pick(item, [
              "id",
              "uuid",
              "title",
              "emoji",
              "iconURL",
            ]),
          ),
      [messages, allPlugins],
    ),
    value26 = React.useMemo(
      () => ({
        ...modelParameters,
        streaming: streaming3,
        outputTone,
        outputLanguage,
        outputStyle,
        outputFormat,
        outputCustomInstructions,
        showOutputSettings: isOpen,
        systemMessage: systemMessage2,
        thinkingOptions: state9,
      }),
      [
        modelParameters,
        streaming3,
        outputTone,
        outputLanguage,
        outputStyle,
        outputFormat,
        outputCustomInstructions,
        isOpen,
        systemMessage2,
        state9,
      ],
    ),
    callback18 = () => {
      let elements = document.querySelectorAll(
        ".dynamic-chat-content-container > *",
      );
      if (0 === elements.length) return void setCount(1);
      let offsetHeight = divRef6.current?.offsetHeight || 0,
        clientHeight = divRef3.current?.clientHeight || 0,
        element = elements[elements.length - 1];
      setCount(
        Math.max(
          1,
          Math.min(
            clientHeight - offsetHeight - (element?.offsetHeight || 0) - 100,
            window.innerHeight,
          ),
        ),
      );
    };
  useKeyboardShortcut(
    "/",
    () => {
      callback17();
    },
    {
      enableOnFormTags: false,
      preventDefault: true,
    },
  );
  useKeyboardShortcut(
    `mod+alt+${options.togglePlugins}`,
    () => {
      setActivatePlugins((previousActivatePlugins) => !previousActivatePlugins);
    },
    {
      enabled: !inert && !!options.togglePlugins,
      enableOnFormTags: true,
      preventDefault: true,
    },
  );
  useKeyboardShortcut(
    `mod+alt+${options.toggleTempChat}`,
    () => {
      setIsTemporaryChat((previousIsTemporaryChat) => !previousIsTemporaryChat);
      callback9();
    },
    {
      enabled: !!(
        canUseTemporaryChats &&
        !inert &&
        options.toggleTempChat &&
        !isTemporaryChat &&
        !persisted &&
        !currentFolder
      ),
      enableOnFormTags: true,
      preventDefault: true,
    },
  );
  useKeyboardShortcut(
    `mod+alt+${options.copyLastMessage}`,
    () => {
      let messageText = getMessageText(message2?.content);
      messageText && navigator.clipboard.writeText(messageText);
    },
    {
      enabled: !!options.copyLastMessage,
      enableOnFormTags: true,
      preventDefault: true,
    },
  );
  useKeyboardShortcut(
    `mod+alt+${options.openVoiceInput}`,
    () => {
      setFlag12(true);
    },
    {
      enabled: !inert && !!options.openVoiceInput,
      enableOnFormTags: true,
      preventDefault: true,
    },
  );
  React.useEffect(() => {
    if (!(isFirstRender || !chatID || !persisted || isTemporaryChat)) {
      ChatUtilities__3("saveChat");
      chatController.saveChat((value6) => ({
        createdAt: value6.createdAt || new Date(),
        model: fallbackModel,
        modelInfo: Lodash.default.pick(modelInfo, ["title", "id", "iconUrl"]),
        character: fallbackCharacter
          ? {
              id: fallbackCharacter.id,
              title: fallbackCharacter.title,
              avatarURL: fallbackCharacter.avatarURL,
            }
          : null,
        linkedPlugins: value25,
        chatParams: value26,
        selectedMultimodelIDs,
        updatedAt: new Date(),
        syncedAt: null,
      }));
    }
  }, [
    value26,
    fallbackCharacter,
    modelInfo,
    fallbackModel,
    selectedMultimodelIDs,
    state9,
  ]);
  let callback19 = React.useCallback(() => {
      int &&
        _ViewlSRef.current?.setVisibleMessagesRange({
          start: Math.max(messages.length - int, 0),
          end: 1 / 0,
        });
    }, [int, messages]),
    callback20 = (value6) =>
      !!value6 &&
      !!installedModels.find(
        (installedModel) => installedModel.id === value6.id,
      ) &&
      (!orgModelSettings || !!orgModelSettings[value6.id]),
    value27 = callback20((value = getModelInfo(modelInfo.fastCheapFallback)))
      ? value
      : modelInfo,
    value28 =
      ((value2 = getModelInfo(
        metadata?.chatTitleGenerationModel || titleGenerationSettings?.model,
      )),
      isMissing5 ? (callback20(value2) ? value2 : value27) : value2 || value27),
    showModelPicker =
      isChatFeatureEnabled("showSideChatModel", chatFeatures) &&
      isChatFeatureEnabled("modelSettings", chatFeatures),
    value29 = (() => {
      if (!showModelPicker) return modelInfo;
      let modelInfo2 = getModelInfo(value19?.model);
      return isMissing5
        ? callback20(modelInfo2)
          ? modelInfo2
          : modelInfo
        : modelInfo2 || modelInfo;
    })(),
    handleGetAIResponse = async ({ prompt, content: content2 }) => {
      let items;
      if (-1 === edittingIndex)
        items = messages.concat({
          role: "user",
          content: content2,
        });
      else {
        let message = messages[edittingIndex];
        if (!message) return;
        items = messages.slice(0, edittingIndex).concat({
          ...message,
          content: replaceFirstTextPart(message.content, content2),
        });
      }
      items = items.concat({
        role: "user",
        content: prompt,
      });
      return await callback23({
        metadata: {
          type: "GEN_CANVAS_RESPONSE",
        },
      }).getFirstResponseMessage({
        model: modelInfo.id,
        historyMessages: items,
      });
    },
    callback21 = () => [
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
    callback22 = React.useCallback(
      (value6) =>
        [...(userCharacters || []), ...(systemCharacters || [])].find(
          (item) => item.title === value6,
        ),
      [userCharacters, systemCharacters],
    ),
    helper = async ({ tags = [] } = {}) => {
      let value6 = JsCookieJsCookie.get("typingmindcloud_token");
      if (!value6) return "Knowledge base is not enabled";
      let apiOrigin = resolveApiOrigin() || window.location.origin,
        response2 = await fetch(
          `${apiOrigin}/api/cloud/knowledge/context?tags=${encodeURIComponent(tags)}`,
          {
            headers: {
              Authorization: `Bearer ${value6}`,
            },
          },
        );
      return await response2.text();
    },
    helper2 = async ({ query: query2, tags = [] } = {}) => {
      let value6 = JsCookieJsCookie.get("typingmindcloud_token");
      if (!value6) return "Error: Knowledge base is not enabled";
      let apiOrigin = resolveApiOrigin() || window.location.origin,
        response2 = await fetch(apiOrigin + "/api/cloud/knowledge/query", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + value6,
          },
          body: JSON.stringify({
            query: query2,
            tags,
          }),
        });
      return await response2.text();
    },
    helper3 = async ({ documentID, chunkIndex, chunkCount = 1 } = {}) => {
      let value6 = JsCookieJsCookie.get("typingmindcloud_token");
      if (!value6) return "Error: Knowledge base is not enabled";
      let apiOrigin = resolveApiOrigin() || window.location.origin,
        response2 = await fetch(apiOrigin + "/api/cloud/knowledge/read", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + value6,
          },
          body: JSON.stringify({
            documentID,
            chunkIndex,
            chunkCount,
          }),
        });
      return await response2.text();
    },
    value30 = React.useCallback(
      async ({ entity, entityID }) => {
        let latestUserMemories = await getLatestUserMemories();
        return filterMemoriesByScopes({
          store: latestUserMemories,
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
    value31 = React.useCallback(
      async (items) => {
        let items2 = [],
          mapped = items.map((item) => {
            if (!item.metadata?.base64) return item;
            let { base64, ...value6 } = item.metadata,
              dataUrlToFileResult = dataUrlToFile(base64, value6.name);
            items2.push({
              id: item.id,
              blob: dataUrlToFileResult,
            });
            return {
              ...item,
              metadata: {
                ...value6,
                localBlobID: item.id,
                size: value6.size || dataUrlToFileResult.size,
              },
            };
          });
        await chatController.saveAttachments(mapped);
        try {
          await Promise.all(items2.map((item) => ChatStorage_y(item)));
        } catch (error) {
          for (let { id: id2 } of items2)
            await chatController.deleteAttachment({
              attachmentID: id2,
              localBlobID: id2,
            });
          throw error;
        }
        return mapped;
      },
      [chatController],
    ),
    isMissing9 = !!value7,
    value32 = useClientSideModel || isMissing9,
    callback23 = React.useCallback(
      ({ generatorID, metadata: metadata2 = {}, customSystemPrompt } = {}) => {
        let value6,
          value14 = generatorID || uuidv4(),
          { getAttachmentRegistry } = chatController;
        value6 = value32
          ? new ModelResponseGenerator({
              id: value14,
              metadata: metadata2,
              getModelByID: (value15) => {
                let modelInfo2 = getModelInfo(value15);
                if (!modelInfo2) return null;
                let modelsSettings2Entry = modelsSettings2[value15];
                return modelsSettings2Entry?.useTypingMindProxy
                  ? {
                      ...modelInfo2,
                      useTypingMindProxy: true,
                      expireTypingMindProxyAt:
                        modelsSettings2Entry.expireTypingMindProxyAt,
                    }
                  : modelInfo2;
              },
              getProviderWithSettingsByID: (value15) =>
                getProviderWithSettingsByID(value15, {
                  chatID,
                }),
              getAgentByID: (value15) => findCharacterByID(value15),
              getAgentByName: (value15) => callback22(value15),
              getPluginByUUID: (value15) =>
                allPlugins.find((allPlugin) => allPlugin.uuid === value15),
              getPluginByFunctionName: (value15) =>
                allPlugins.find((allPlugin) => allPlugin.id === value15),
              getPluginSettingValuesByUUID: (value15) => {
                let found = allPlugins.find(
                  (allPlugin) => allPlugin.uuid === value15,
                );
                return (found && userPluginSettings[found.id]) || {};
              },
              getPluginUserCredentialsByUUID: (value15) =>
                pluginOAuthTokens?.[value15],
              getSystemPrompt: () =>
                customSystemPrompt ?? value26.systemMessage,
              getKnowledgeBaseIndex: helper,
              getKnowledgeBaseQueryResult: helper2,
              getKnowledgeBaseChunksContent: helper3,
              getMemoriesByEntity: value30,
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
              saveChatAttachments: value31,
              backgroundRequestTimeout: 0x3b9ac9ff,
              getMCPClientWithLock: async (value15, value16) => {
                let found = mcpConnections.find(
                  (mcpConnection) => mcpConnection.id === value15,
                );
                return await getClientSideMCPClient({
                  mcpConnection: found,
                  key: `chat:${chatID}`,
                  fn: value16,
                });
              },
              createPresignedBlobURLs: async ({ syncedAttachments }) =>
                await getBlobPresignTokens(
                  syncedAttachments.map(
                    (syncedAttachment) => syncedAttachment.sync,
                  ),
                ),
              getChatAttachmentRegistry: getAttachmentRegistry,
            })
          : new RemoteModelResponseGenerator({
              id: value14,
              metadata: metadata2,
              getChatAttachmentRegistry: getAttachmentRegistry,
              saveChatAttachments: value31,
              getClientPluginSettings: () => {
                let result = {};
                Object.entries(userPluginSettings).forEach(
                  ([value15, value16]) => {
                    let found = allPlugins.find(
                      (allPlugin) => allPlugin.id === value15,
                    );
                    found && (result[found.uuid] = value16);
                  },
                );
                return result;
              },
              getClientPluginCredentials: () => pluginOAuthTokens,
            });
        chatController.addGenerator(value6);
        return value6;
      },
      [
        getClientSideMCPClient,
        mcpConnections,
        chatID,
        allPlugins,
        findCharacterByID,
        callback22,
        getModelInfo,
        pluginOAuthTokens,
        userPluginSettings,
        value31,
        chatController,
        value26.systemMessage,
        value32,
        getProviderWithSettingsByID,
        modelsSettings2,
        contextSummarySettings,
        value30,
      ],
    ),
    callback24 = React.useCallback(
      ({ modelID }) => {
        if (OpenAIChatCompletionsAdapter(fallbackCharacter)) return value26;
        let modelsSettings2Entry = modelsSettings2[modelID];
        if (modelsSettings2Entry?.overrideGlobalParams) {
          let modelParameters2 = modelsSettings2Entry.modelParameters || {};
          return {
            ...ChatUtilities_defaultModelParameters,
            ...modelParameters2,
            outputTone: value26.outputTone,
            outputLanguage: value26.outputLanguage,
            outputStyle: value26.outputStyle,
            outputFormat: value26.outputFormat,
            outputCustomInstructions: value26.outputCustomInstructions,
            streaming: modelParameters2.streaming ?? true,
            systemMessage:
              modelParameters2.systemMessage ?? defaultSystemPrompt,
          };
        }
        return value26;
      },
      [fallbackCharacter, value26, modelsSettings2],
    ),
    callback25 = React.useCallback(() => {
      callback((items) => {
        let value6 = items.findLastIndex(
          (item) => "user" === item.role || "tool" === item.role,
        );
        return items.slice(0, value6 + 1);
      });
    }, [callback]),
    callback26 = React.useCallback(
      (value6) =>
        "model_not_found" === value6.code
          ? isMissing5
            ? CoreI18n._({
                id: "U3Uwvd",
              })
            : CoreI18n._({
                id: "wzJYHg",
              })
          : value6.message,
      [isMissing5],
    ),
    callback27 = React.useCallback(
      ({
        response: response2,
        messageUUID,
        historyMessages,
        queuedMessages,
      } = {}) => {
        let callback24Result = callback24({
            modelID: response2.model,
          }),
          callback23Result = callback23({
            metadata: {
              type: "GEN_MULTI_RESPONSE",
              responseID: response2.id,
              messageUUID,
            },
            customSystemPrompt: callback24Result.systemMessage,
          });
        chatController.setMultiResponseGenerator({
          generator: callback23Result,
          responseID: response2.id,
          messageUUID,
          getErrorMessage: callback26,
        });
        callback23Result.run({
          model: response2.model,
          agentID: fallbackCharacter?.id,
          pluginUUIDs: items5.map((item) => item.uuid),
          generationParams: callback24Result,
          historyMessages,
          contextVariables: {
            chatID,
          },
          project: currentFolder,
          userProfile: value10,
          thinkingOptions: state9,
          runInBackground: enableBackgroundMode,
          queuedMessages: queuedMessages || [],
          queueDelaySeconds,
          enableKnowledgeBase: isMissing6 && enableKB,
          memorySettings: value20,
          enableEnhancedRendering: enhancedRendering,
        });
      },
      [
        isMissing6,
        fallbackCharacter,
        chatID,
        callback23,
        currentFolder,
        value10,
        enableKB,
        items5,
        callback24,
        callback26,
        state9,
        enableBackgroundMode,
        chatController,
        queueDelaySeconds,
        value20,
        enhancedRendering,
      ],
    ),
    callback28 = React.useCallback(
      (value6, { currentMessageCount } = {}) => {
        let value14 = currentMessageCount,
          flag13 = false,
          items = [],
          callback6 = (value15, value16) => {
            value6.on(value15, value16);
            items.push(() => {
              value6.off(value15, value16);
            });
          },
          callback29 = () => {
            items.forEach((item) => item());
          };
        id.current.add(callback29);
        callback6("closed", () => {
          callback29();
          id.current.delete(callback29);
        });
        callback6("finished", () => {
          if (window.document.hidden) {
            soundMode &&
              import("../NotificationSound.jsx")
                .then((result) => result.NotificationSoundApi)
                .then(({ playDing }) => playDing());
            onNotification?.(true);
          }
          !flag13 && autoSpeech && callback41();
        });
        callback6("messagesAdded", (items2) => {
          value14 += items2.length;
          onMessagesCountChanged && onMessagesCountChanged(value14);
          items2.some((item) => isHtmlOrMarkdownToolMessage(item)) &&
            showNextLatestArtifact();
        });
        callback6("playAudioRequested", () => {
          flag13 = true;
          callback41();
        });
        callback6("pluginAuthRequired", (plugin2) => {
          setPlugin(plugin2);
        });
        callback6(
          "pluginOAuthTokenRefreshed",
          ({ pluginUUID, refreshedTokenPayload }) => {
            setPluginOAuthTokens((previousPluginOAuthTokens) => ({
              ...previousPluginOAuthTokens,
              [pluginUUID]: {
                ...previousPluginOAuthTokens[pluginUUID],
                accessToken: refreshedTokenPayload.access_token,
                expiresIn: refreshedTokenPayload.expires_in,
                refreshTokenExpiresIn:
                  refreshedTokenPayload.refresh_token_expires_in,
                createdAtUnixTime: refreshedTokenPayload.createdAtUnixTime,
              },
            }));
          },
        );
        callback6("streamTextChunk", (value15) => {
          isSafariBrowser() && !value15
            ? setTimeout(() => {
                setDeltaMessage({});
              }, 100)
            : setDeltaMessage({
                ...value15,
              });
        });
        callback6("contextSkipped", (skippedMessagesCount2) => {
          setSkippedMessagesCount(skippedMessagesCount2);
        });
        callback6("toolAborted", () => {
          callback25();
        });
        callback6("aborted", () => {
          callback25();
        });
        callback6("error", (value15) => {
          value15.message?.match(
            "type 'reasoning' was provided without its required following item",
          ) &&
            captureMessage("OpenAI reasoning response error", {
              extra: {
                message: value15.message,
                chatID,
              },
            });
          value15.message && setText(callback26(value15));
          value15.code && setText2(value15.code);
          "free_messages_exhausted" === value15.code && ref.current?.();
          callback13();
        });
        callback6("clientFetchFailed", (state112) => {
          setState11(state112);
          callback13();
        });
        callback6("streamError", (value15) => {
          value15.message && setText(value15.message);
          value15.code && setText2(value15.code);
          callback13();
        });
        callback6("maxTokensReached", () => {
          callback13();
        });
        callback6("queuedMessagesChanged", (inputQueue2) => {
          setInputQueue(inputQueue2);
        });
        callback6("dynamicContextEndpointsUpdated", (results2) => {
          setResults(results2);
        });
      },
      [
        autoSpeech,
        callback25,
        onMessagesCountChanged,
        onNotification,
        setPluginOAuthTokens,
        showNextLatestArtifact,
        soundMode,
        callback13,
        chatID,
        callback26,
      ],
    ),
    callback30 = React.useCallback(
      () =>
        chatController
          .getActiveGenerators()
          ?.filter(
            (value6) => value6.getMetadata()?.type === "GEN_MULTI_RESPONSE",
          )
          .reduce((value6, value14) => {
            let responseID = value14.getMetadata()?.responseID;
            responseID && (value6[responseID] = value14);
            return value6;
          }, {}),
      [chatController],
    ),
    callback31 = React.useCallback(
      (list, { queuedMessages = [] } = {}) => {
        let options2,
          listEntry = list[list.length - 1];
        if ("tm_multi_responses" === listEntry.type) options2 = listEntry;
        else {
          options2 = {
            uuid: uuidv4(),
            type: "tm_multi_responses",
            responses: selectedMultimodelIDs.map((selectedMultimodelID) => ({
              id: uuidv4(),
              model: selectedMultimodelID,
              messages: [],
            })),
            createdAt: new Date(),
          };
          callback((items) => [...items, options2]);
        }
        let callback30Result = callback30(),
          items2 = [...(inputQueue || []), ...queuedMessages];
        for (let item of (setInputQueue([]),
        chatController.setLoading(true),
        options2.responses))
          callback30Result[item.id] ||
            callback27({
              response: item,
              messageUUID: options2.uuid,
              historyMessages: handleHistoryMessagesResponseID({
                historyMessages: list,
                responseID: item.id,
              }),
              queuedMessages: items2,
            });
      },
      [
        callback,
        callback27,
        chatController,
        callback30,
        selectedMultimodelIDs,
        inputQueue,
      ],
    ),
    callback32 = React.useCallback(
      async (list, { queuedMessages = [] } = {}) => {
        try {
          callback34();
          chatController.setLoading(true);
          setPlugin(null);
          let callback23Result = callback23({
            metadata: {
              type: "GEN_MAIN_CHAT",
            },
          });
          chatController.setMainChatGenerator(callback23Result);
          callback28(callback23Result, {
            currentMessageCount: list.length,
          });
          callback23Result.run({
            model: modelInfo.id,
            agentID: fallbackCharacter?.id,
            pluginUUIDs: items5.map((item) => item.uuid),
            generationParams: value26,
            historyMessages: list,
            contextVariables: {
              chatID,
            },
            project: currentFolder,
            userProfile: value10,
            thinkingOptions: state9,
            runInBackground: enableBackgroundMode,
            queuedMessages: [...(inputQueue || []), ...(queuedMessages || [])],
            queueDelaySeconds,
            enableKnowledgeBase: isMissing6 && enableKB,
            memorySettings: value20,
            enableEnhancedRendering: enhancedRendering,
          });
        } catch (error) {
          if (!("The user aborted a request." === error.message)) {
            if (window.navigator.onLine) {
              console.error(error);
              setText(
                i18n._(messageX2knav) +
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
              setText(
                CoreI18n._({
                  id: "-Obvhr",
                }),
              );
            setTimeout(() => {
              callback10(void 0, true, "last_message_failed");
            }, 300);
          }
          chatController.setLoading(false);
        }
      },
      [
        callback28,
        isMissing6,
        fallbackCharacter,
        chatID,
        value26,
        callback23,
        currentFolder,
        value10,
        enableKB,
        items5,
        i18n,
        inputQueue,
        callback10,
        state9,
        enableBackgroundMode,
        chatController,
        queueDelaySeconds,
        modelInfo?.id,
        value20,
        enhancedRendering,
      ],
    ),
    value33 = React.useMemo(
      () =>
        !modelInfo.providerID || checkProviderConfigured(modelInfo.providerID),
      [modelInfo?.providerID, checkProviderConfigured],
    ),
    callback33 = ({ allowPendingAttachments = false } = {}) => {
      if (!state4.size || allowPendingAttachments)
        return !authenticated && onUnauthorized
          ? void onUnauthorized()
          : !!value33 ||
              void (!authenticated && onUnauthorized
                ? onUnauthorized()
                : (window.document.getElementById("enter-api-key-btn")?.click(),
                  setText(
                    CoreI18n._({
                      id: "rvyFY9",
                    }),
                  ),
                  callback10(void 0, true, "after_enter_apikey")));
    },
    callback34 = () => {
      setText("");
      setText2("");
    },
    callback35 = () =>
      (callback34(),
      setFlag7(false),
      fallbackCharacter &&
        fallbackCharacter.premium &&
        !chatRuntimeContext.userCanUse("premiumCharacters"))
        ? (setText(
            CoreI18n._({
              id: "QJz_m1",
            }),
          ),
          setFlag7(true),
          setTimeout(() => {
            callback10(void 0, true, "after_premium_character_error");
          }, 300),
          false)
        : state3.some((item) => "image_url" === item.type) &&
            !chatRuntimeContext.userCanUse("vision")
          ? (setText(
              CoreI18n._({
                id: "tb6hYw",
              }),
            ),
            setFlag7(true),
            setTimeout(() => {
              callback10(void 0, true, "after_vision_error");
            }, 300),
            false)
          : !(state3.length > 0) ||
            !!chatRuntimeContext.userCanUse("uploadDocuments") ||
            (setText(
              CoreI18n._({
                id: "k39Ghd",
              }),
            ),
            setFlag7(true),
            setTimeout(() => {
              callback10(void 0, true, "after_upload_documents_error");
            }, 300),
            false),
    callback36 = (text5) => {
      if (!text5 || -1 === text5.indexOf("\n----\n"))
        return {
          content: text5,
          queueItems: [],
        };
      let parts = text5.split("\n----\n"),
        mapped = parts
          .slice(1)
          .filter((item) => item.trim())
          .map((item) => ({
            content: item.trim(),
          }));
      return {
        content: parts[0].trim(),
        queueItems: mapped,
      };
    },
    callback37 = async ({
      edittingIndex: edittingIndex2,
      content: content2,
      attachmentFiles = [],
      regenerate = false,
    }) => {
      let replaceFirstTextPartResult,
        items = [...messages],
        item = items[edittingIndex2];
      if ("assistant" === item.role && Array.isArray(item.content))
        replaceFirstTextPartResult = replaceFirstTextPart(
          item.content,
          content2,
        );
      else {
        let items2 = [],
          mapped = attachmentFiles.map((attachmentFile) => {
            let found = item.content?.find?.(
              (value6) =>
                value6 === attachmentFile ||
                (attachmentFile.id && value6.id === attachmentFile.id),
            );
            if (found)
              return found.type === ATTACHMENT_REF_TYPE
                ? found
                : attachmentFile;
            let messageBlock = createMessageBlock({
              block: attachmentFile,
              source: {
                kind: BLOCK_SOURCE.USER_UPLOAD,
              },
            });
            items2.push(messageBlock);
            return toAttachmentReference(messageBlock);
          });
        await chatController.saveAttachments(items2);
        replaceFirstTextPartResult = mapped.length
          ? [
              {
                type: "text",
                text: content2,
              },
              ...mapped,
            ]
          : content2;
      }
      if (regenerate && "user" === item.role)
        callback44({
          index: edittingIndex2,
          updatedContent: replaceFirstTextPartResult,
        });
      else {
        items[edittingIndex2].content = replaceFirstTextPartResult;
        items[edittingIndex2].updatedAt = new Date();
        callback(items);
      }
      setEdittingIndex(-1);
      handleMessageContentUpdate("");
      setState3([]);
    },
    callback38 = async () => {
      let options2;
      if (
        ref2.current ||
        (!content && !state3.length) ||
        !callback33({
          allowPendingAttachments: true,
        }) ||
        !callback35() ||
        (loading && !value32)
      )
        return;
      if (state4.size || ref4.current.pendingAttachmentSet.size) {
        ref2.current = true;
        setInert(true);
        matches4 && handleClose();
        return;
      }
      if (edittingIndex > -1)
        return void callback37({
          edittingIndex,
          content,
          attachmentFiles: state3,
          regenerate: true,
        });
      let items = [],
        text5 = content,
        mapped = state3.map((item) =>
          createMessageBlock({
            block: item,
            source: {
              kind: BLOCK_SOURCE.USER_UPLOAD,
            },
          }),
        ),
        mapped2 = mapped.map(toAttachmentReference),
        callback36Result = callback36(content);
      if (flag11 && callback36Result.queueItems.length) {
        items = callback36Result.queueItems.map((queueItem) => ({
          content: [
            {
              type: "text",
              text: queueItem.content,
            },
          ],
          role: "user",
        }));
        options2 = {
          role: "user",
          content: [
            {
              type: "text",
              text: callback36Result.content,
            },
            ...mapped2,
          ],
        };
        text5 = callback36Result.content;
      } else
        options2 = {
          role: "user",
          content: [
            {
              type: "text",
              text: content,
            },
            ...mapped2,
          ],
        };
      let value6 = text5.match(/@\[([^\]]+)\]/)?.[1],
        callback22Result = value6 ? callback22(value6) : character;
      callback22Result &&
        (options2.inlineCharacterInfo = {
          id: callback22Result.id,
          title: callback22Result.title,
        });
      appendReplyAndSubmit(options2, {
        queuedMessages: items,
        attachments: mapped,
      });
      matches4 && handleClose();
      handleMessageContentUpdate("");
      setState3([]);
      setShowFirstMsgTooltip?.(false);
      trackVercelEvent("send-message");
      callback22Result && trackVercelEvent("inline-agent-message-sent");
      enableBackgroundMode && trackVercelEvent("background_mode_message_sent");
    },
    callback39 = React.useEffectEvent(() => {
      if (ref2.current && !ref4.current.pendingAttachmentSet.size) {
        callback5();
        callback38();
      }
    });
  React.useEffect(() => {
    inert && 0 === state4.size && callback39();
  }, [inert, state4.size]);
  let appendReplyAndSubmit = async (
      text5,
      { queuedMessages, attachments } = {},
    ) => {
      let list;
      if (!persisted) {
        setPersisted(true);
        if (isTemporaryChat) await onTemporaryChatStarted(chatID);
        else {
          callback9();
          setState(chatID);
          await onNewChatPersisted({
            id: chatID,
            model: fallbackModel,
            modelInfo: Lodash.default.pick(modelInfo, [
              "title",
              "id",
              "iconUrl",
            ]),
            character: fallbackCharacter
              ? Lodash.default.pick(fallbackCharacter, [
                  "id",
                  "title",
                  "avatarURL",
                ])
              : null,
            chatParams: value26,
            selectedMultimodelIDs,
            messages: [],
            createdAt: new Date(),
            updatedAt: new Date(),
            syncedAt: null,
          });
        }
      }
      await chatController.saveAttachments(attachments);
      let pickOutputSettingsResult = pickOutputSettings(value26) || {},
        callback6 = (value6) => ({
          ...value6,
          outputSettings: pickOutputSettingsResult,
        }),
        callback6Result = callback6({
          ...("string" == typeof text5
            ? {
                role: "user",
                content: text5,
              }
            : text5),
          uuid: uuidv4(),
          createdAt: new Date(),
        });
      queuedMessages = queuedMessages?.map(callback6);
      let value14 = chatController.getMainChatGenerator();
      if (value14) {
        if (value14.canQueueDuringGeneration) {
          [callback6Result, ...(queuedMessages || [])].forEach((item) => {
            value14.addToQueue(item);
          });
          trackVercelEvent("queue-message");
        }
        return;
      }
      let items = [...(persisted ? [] : callback21()), ...messages];
      callback19();
      if (matches7) {
        if (matches8) {
          let callback30Result = callback30();
          for (let item of (list = structuredClone([...items]))[list.length - 1]
            .responses) {
            if (callback30Result[item.id]) {
              [callback6Result, ...(queuedMessages || [])].forEach((item2) => {
                callback30Result[item.id].addToQueue(item2);
              });
              continue;
            }
            item.messages = [
              ...(item.messages || []),
              {
                ...callback6Result,
                uuid: uuidv4(),
              },
            ];
          }
        } else list = [...items, callback6Result];
        callback(list);
        callback31(list, {
          queuedMessages,
        });
      } else {
        callback((list = [...items, callback6Result]));
        callback32(list, {
          queuedMessages,
        });
      }
      !chatTitle && automaticTitle && callback40(list);
      if (matches8) callback13();
      else {
        var list2;
        list2 = list;
        setTimeout(() => {
          let role = list2[list2.length - 1]?.role;
          ("user" !== role && streaming3) ||
            ((value6 = "end", value15) => {
              let elements = document.querySelectorAll(".response-block"),
                element = elements[elements.length - 1];
              callback10(
                Math.max(
                  element?.offsetTop -
                    100 +
                    ("end" === value6 ? element?.offsetHeight : 0),
                  0,
                ),
                true,
                value15,
              );
            })(
              "user" === role ? "end" : "beginning",
              "after_non_streaming_message_" + role,
            );
          callback17();
        }, 200);
      }
    },
    callback40 = React.useCallback(
      async (value6) => {
        let storedLocale = resolveStoredLocale() || "en",
          found = SupportedLocaleCatalog.find(
            (item) => item.locale === storedLocale,
          ),
          prompt = titleGenerationSettings?.prompt,
          isMissing4 = !!prompt && prompt !== chatTitlePrompt,
          chatTitleGenerationPrompt =
            metadata?.chatTitleGenerationPrompt || (isMissing4 ? prompt : ""),
          text5 =
            chatTitleGenerationPrompt || !found
              ? ""
              : `Answer in ${found.name}`;
        chatController.updateCreateGenerator(callback23);
        return await chatController.generateChatTitle({
          messages: value6,
          modelID: value28.id,
          prompt: [chatTitleGenerationPrompt || chatTitlePrompt, text5].join(
            "\n",
          ),
        });
      },
      [chatController, value28, metadata, titleGenerationSettings, callback23],
    ),
    callback41 = () => {
      setTimeout(() => {
        let elements = document.querySelectorAll(".tts-play-button");
        if (!elements.length) return;
        let element = elements[elements.length - 1];
        element && element.click();
      }, 200);
    },
    os = async () => {
      callback15(null);
    },
    handleRegenerate = async () => {
      callback33() &&
        0 !== messages.length &&
        callback44({
          index: messages.length - 1,
        });
    };
  React.useEffect(() => {
    setTimeout(() => {
      callback18();
    }, 0);
  }, [messages]);
  let helper4 = () => {
      if (!ref2.current) {
        handleMessageContentUpdate("");
        setState3([]);
        setEdittingIndex(-1);
      }
    },
    helper5 = async () => {
      try {
        chatController.stopAllGenerators();
      } catch (error) {}
      chatController.setLoading(false);
    },
    value34 = React.useCallback(() => {
      chatController.clearContext();
      setSkippedMessagesCount(0);
      callback13();
      callback19();
      setTimeout(() => {
        callback17();
      }, 200);
    }, [chatController, callback17, callback19, callback13]),
    callback42 = (value6) => {
      let {
        content: content2,
        promptStart,
        promptEnd,
      } = (function ({ draft, prompt, selectionStart, selectionEnd }) {
        let text5 = draft || "",
          list = prompt || "",
          matches10 = "/" === text5.trim();
        if (!text5.trim() || matches10)
          return {
            content: list,
            promptStart: 0,
            promptEnd: list.length,
          };
        let length = text5.length,
          callback6 = (value14) =>
            Number.isInteger(value14) && value14 >= 0 && value14 <= length,
          value15 = callback6(selectionStart) ? selectionStart : length,
          value16 =
            callback6(selectionEnd) && selectionEnd >= value15
              ? selectionEnd
              : value15,
          sliced = text5.slice(0, value15),
          sliced2 = text5.slice(value16),
          list2 = sliced && !/\s$/.test(sliced) ? "\n\n" : "",
          text7 = sliced2 && !/^\s/.test(sliced2) ? "\n\n" : "",
          amount = sliced.length + list2.length,
          amount2 = amount + list.length;
        return {
          content: sliced + list2 + list + text7 + sliced2,
          promptStart: amount,
          promptEnd: amount2,
        };
      })({
        draft: content,
        prompt: value6.prompt,
        selectionStart: ref6.current?.selectionStart,
        selectionEnd: ref6.current?.selectionEnd,
      });
      handleMessageContentUpdate(content2);
      setTimeout(() => {
        callback17(true);
        callback43({
          promptRange: {
            start: promptStart,
            end: promptEnd,
          },
        }) || ref6.current?.setSelectionRange(promptEnd, promptEnd);
      }, 600);
    },
    callback43 = ({ promptRange } = {}) => {
      let value6 = ref6.current?.value || "",
        start = promptRange
          ? promptRange.start
          : (ref6.current?.selectionStart || 0) + 1,
        end = promptRange ? promptRange.end : value6.length,
        index = value6.indexOf("{{", start),
        value14 = -1 === index ? -1 : value6.indexOf("}}", index);
      return (
        -1 !== index &&
        -1 !== value14 &&
        value14 + 2 <= end &&
        (ref6.current.setSelectionRange(index, value14 + 2, "forward"), true)
      );
    },
    value35 = React.useCallback(
      (value6) => {
        chatController.deleteMessageByUUID(value6);
      },
      [chatController],
    ),
    callback44 = React.useCallback(
      ({ index, updatedContent }) => {
        if (loading)
          return void toast.error(
            CoreI18n._({
              id: "wNB7kz",
            }),
          );
        let sliced = messages.slice(0, index + 1),
          slicedEntry = sliced[index],
          isMissing4 = !!(
            "tool" === slicedEntry.role || slicedEntry.tool_calls?.length
          ),
          callback6 = (value6) =>
            !!(
              "tm_multi_responses" === value6.type &&
              value6.responses.some((response2) =>
                response2.messages.find((message) => "user" === message.role),
              )
            ) ||
            (isMissing4
              ? "user" === value6.role || "tool" === value6.role
              : "user" === value6.role);
        for (; sliced.length > 0; ) {
          if (!callback6(sliced[sliced.length - 1])) {
            sliced.pop();
            continue;
          }
          break;
        }
        if (0 === sliced.length)
          return void toast.error(
            CoreI18n._({
              id: "b4ICwD",
            }),
          );
        let amount = sliced.length - 1,
          structuredCloneResult = structuredClone(sliced.pop());
        if ("tm_multi_responses" === structuredCloneResult.type)
          for (let item of structuredCloneResult.responses)
            for (; item.messages.length > 0; ) {
              if (!callback6(item.messages[item.messages.length - 1])) {
                item.messages.pop();
                continue;
              }
              break;
            }
        if (
          "user" !== structuredCloneResult.role &&
          "tool" !== structuredCloneResult.role &&
          "tm_multi_responses" !== structuredCloneResult.type
        )
          return void toast.error(
            CoreI18n._({
              id: "pYWUg-",
            }),
          );
        let sliced2 = messages.slice(amount + 1),
          items = [
            ...sliced,
            {
              ...structuredCloneResult,
              updatedAt: new Date(),
              ...(updatedContent
                ? {
                    content: updatedContent,
                  }
                : {}),
              ...(updatedContent && "user" === structuredCloneResult.role
                ? {
                    outputSettings: pickOutputSettings(value26) || {},
                  }
                : {}),
              ...(sliced2.length
                ? {
                    createdAt: new Date(),
                    threads: [
                      ...(structuredCloneResult.threads || []),
                      {
                        messages: sliced2,
                        createdAt: structuredCloneResult.createdAt,
                        userMessageContent: structuredCloneResult.content,
                        userMessageOutputSettings:
                          structuredCloneResult.outputSettings ?? null,
                      },
                    ].sort(
                      (left, right) =>
                        new Date(left.createdAt) - new Date(right.createdAt),
                    ),
                  }
                : {}),
            },
          ];
        callback(items);
        matches7 ? callback31(items) : callback32(items);
      },
      [callback32, matches7, callback31, messages, loading, callback, value26],
    ),
    value36 = React.useCallback(
      (value6) => {
        let index = messages.findIndex(
          (message) => message.uuid === value6.uuid,
        );
        -1 !== index &&
          callback44({
            index: index,
          });
      },
      [callback44, messages],
    ),
    value37 = React.useCallback(
      ({ messageUUID, exclude }) => {
        chatController.excludeMessagesFromContext({
          messageUUIDs: [messageUUID],
          exclude,
        });
      },
      [chatController],
    ),
    value38 = React.useCallback(
      ({ message, threadIndex }) => {
        callback((items) => {
          let index = items.findIndex((item) => item.uuid === message.uuid),
            item2 = items[index];
          if (!item2?.threads?.length) return items;
          let value6 = item2.threads[threadIndex];
          if (!value6) return items;
          let sliced = items.slice(index + 1),
            sliced2 = items.slice(0, index),
            userMessageOutputSettings =
              "userMessageOutputSettings" in value6
                ? value6.userMessageOutputSettings
                : item2.outputSettings;
          return [
            ...sliced2,
            {
              ...Lodash.default.omit(item2, "outputSettings"),
              ...(userMessageOutputSettings
                ? {
                    outputSettings: userMessageOutputSettings,
                  }
                : {}),
              updatedAt: new Date(),
              createdAt: value6.createdAt,
              content: value6.userMessageContent || item2.content,
              threads: [
                ...item2.threads.filter(
                  (thread, index2) => index2 !== threadIndex,
                ),
                {
                  messages: sliced,
                  createdAt: item2.createdAt,
                  userMessageContent: item2.content,
                  userMessageOutputSettings: item2.outputSettings ?? null,
                },
              ].sort(
                (left, right) =>
                  new Date(left.createdAt) - new Date(right.createdAt),
              ),
            },
            ...value6.messages,
          ];
        });
      },
      [callback],
    ),
    callback45 = React.useCallback(
      (edittingIndex2) => {
        ref2.current ||
          callback((value6) => {
            let value6Entry = value6[edittingIndex2];
            value6Entry &&
              setTimeout(() => {
                if (!ref2.current) {
                  setEdittingIndex(edittingIndex2);
                  setState3([]);
                  if (
                    "system" === value6Entry.role &&
                    value6Entry.originalContent
                  )
                    setContent(value6Entry.originalContent);
                  else if ("string" == typeof value6Entry.content)
                    setContent(value6Entry.content);
                  else {
                    setContent(
                      value6Entry.content?.find?.(
                        (value14) => "text" === value14.type,
                      )?.text || "",
                    );
                    "assistant" !== value6Entry.role &&
                      setState3(
                        handleContentAttachments({
                          content: value6Entry.content,
                          attachments: attachmentRegistry,
                        })?.filter?.((value14) => "text" !== value14.type) ||
                          [],
                      );
                  }
                  callback17(true);
                  ref6.current?.setSelectionRange(
                    ref6.current?.value?.length || 0,
                    ref6.current?.value?.length || 0,
                  );
                }
              }, 200);
            return value6;
          });
      },
      [attachmentRegistry, callback17, callback],
    ),
    value39 = React.useCallback(() => {
      callback45(messages.findIndex((message) => "user" === message.role));
      callback12();
    }, [messages, callback45, callback12]),
    handlePluginClick = React.useCallback(
      (value6) => {
        onOpenPluginsSetings(value6);
      },
      [onOpenPluginsSetings],
    ),
    value40 = React.useCallback(({ toolCall, message }) => {
      setIsOpen5({
        toolCall,
        message,
      });
    }, []),
    value41 = React.useCallback((response2) => {
      setResponse(response2);
    }, []),
    value42 = React.useMemo(
      () =>
        new Map(
          messages
            .flatMap((message) =>
              "tm_multi_responses" === message.type
                ? message.responses.flatMap((response2) => response2.messages)
                : message,
            )
            .filter((item) => "tool" === item.role && item.tool_call_id)
            .map((item) => [item.tool_call_id, item]),
        ),
      [messages],
    ),
    getToolResultMessage = React.useCallback(
      (value6) => value42.get(value6?.id),
      [value42],
    ),
    callback46 = React.useCallback(
      (value6) => {
        callback((items) => {
          let items2 = [...items];
          if (items[value6].isPinned) {
            let options2 = {
              ...items2[value6],
            };
            delete options2.isPinned;
            items2[value6] = options2;
          } else
            items2[value6] = {
              ...items[value6],
              isPinned: true,
            };
          items2.filter((item) => item.isPinned).length || setIsOpen3(false);
          return items2;
        });
      },
      [callback],
    ),
    handleExit = React.useCallback((value6) => {
      setSelectMode((previousSelectMode) => {
        previousSelectMode
          ? setSelectedMessageUUIDs(new Set())
          : value6 && setSelectedMessageUUIDs(new Set([value6]));
        return !previousSelectMode;
      });
    }, []),
    handleSelectAll = React.useCallback(() => {
      setSelectedMessageUUIDs(
        new Set(messages.map((message) => message.uuid).filter(Boolean)),
      );
    }, [messages]),
    dx = React.useCallback(() => {
      setSelectedMessageUUIDs(new Set());
    }, []),
    handleInvertSelections = React.useCallback(() => {
      let set = new Set(
        messages.map((message) => message.uuid).filter(Boolean),
      );
      setSelectedMessageUUIDs((previousSelectedMessageUUIDs) => {
        let set2 = new Set();
        set.forEach((item) => {
          previousSelectedMessageUUIDs.has(item) || set2.add(item);
        });
        return set2;
      });
    }, [messages]),
    handleIncludeInContext = React.useCallback(() => {
      let array = Array.from(selectedMessageUUIDs);
      if (0 !== array.length) {
        chatController.excludeMessagesFromContext({
          messageUUIDs: array,
          exclude: false,
        });
        setSelectedMessageUUIDs(new Set());
        handleExit();
      }
    }, [selectedMessageUUIDs, chatController, handleExit]),
    handleExcludeFromContext = React.useCallback(() => {
      let array = Array.from(selectedMessageUUIDs);
      if (0 !== array.length) {
        chatController.excludeMessagesFromContext({
          messageUUIDs: array,
          exclude: true,
        });
        setSelectedMessageUUIDs(new Set());
        handleExit();
      }
    }, [selectedMessageUUIDs, chatController, handleExit]),
    db = React.useCallback(() => {
      let array = Array.from(selectedMessageUUIDs);
      if (0 !== array.length) {
        chatController.deleteMessagesByUUIDs(array);
        setSelectedMessageUUIDs(new Set());
        handleExit();
      }
    }, [selectedMessageUUIDs, chatController, handleExit]),
    helper6 = (items) => {
      setState3([...state3, ...items]);
      callback17();
    },
    callback47 = () =>
      (exampleChats?.length ? exampleChats : ExampleChatData.chats)
        .map((item) => item.chatID)
        .includes(chatID),
    value43 = React.useCallback(() => {
      setTimeout(() => {
        callback34();
        callback17();
      }, 500);
    }, [callback17]),
    dy = React.useMemo(
      () =>
        isChatFeatureEnabled("textToSpeech", chatFeatures) &&
        fallbackCharacter?.speechSettings?.speechSource !== "disabled",
      [chatFeatures, fallbackCharacter],
    ),
    helper7 = async (value6, value14) => {
      if (value6?.type === "model") {
        callback16(value6.id);
        setSelectedMultimodelIDs([value6.id]);
        setTimeout(() => {
          callback17();
        }, 400);
        return;
      }
      if (value6?.action) {
        "/" === content && handleMessageContentUpdate("");
        "open-prompt-library" === value6.action
          ? setFlag6(true)
          : "open-ai-characters" === value6.action
            ? setFlag4(true)
            : "open-output-settings" === value6.action
              ? setIsOpen(true)
              : "upload-files" === value6.action
                ? ref5.current?.click()
                : "voice-input" === value6.action
                  ? setFlag12(true)
                  : "open-editor" === value6.action && callback7();
        return;
      }
      "prompt" === value6.type
        ? callback42(value6)
        : "character" === value6.type
          ? onNewChatRequested({
              character: value6,
            })
          : setTimeout(() => {
              onChatSelected(value6, {
                search: value14,
              });
            }, 100);
    },
    callback48 = React.useCallback(
      (value6) => {
        let message = messages[value6];
        message && _ViewlSRef.current?.scrollToMessageUUID(message.uuid);
      },
      [messages],
    ),
    content3 =
      deltaMessage?.content ||
      deltaMessage?.reasoning_content ||
      deltaMessage?.function_call ||
      deltaMessage?.tool_calls,
    value44 =
      ((matches =
        message2?.role === "assistant" &&
        "length" === message2.finish &&
        !getToolCallsFromMessage(message2)?.length),
      (matches2 =
        (total_tokens = message2?.usage?.total_tokens) > 0 &&
        modelInfo.contextLength > 0 &&
        total_tokens < modelInfo.contextLength),
      !loading && !content3 && matches && matches2),
    items6 = React.useMemo(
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
    toolInfoLookup = React.useCallback(
      (value6) =>
        items6.find((item) =>
          Array.isArray(item.mcpDetails?.tools)
            ? item.mcpDetails.tools.some((tool) => tool === value6)
            : item.id === value6 ||
              getPluginFunctions(item).some(
                (item2) => item2.openaiSpec?.name === value6,
              ),
        ),
      [items6],
    ),
    lookupPluginByCallParam = React.useCallback(
      (value6) =>
        value6.pluginUUID
          ? items6.find((item) => item.uuid === value6.pluginUUID)
          : value6.function
            ? items6.find((item) =>
                Array.isArray(item.mcpDetails?.tools)
                  ? item.mcpDetails.tools.some(
                      (tool) => tool === value6.function.name,
                    )
                  : !!getPluginFunctions(item).some(
                      (item2) =>
                        item2.openaiSpec?.name === value6.function.name,
                    ) || item.id === value6.function.name,
              )
            : void 0,
      [items6],
    ),
    renderAvatar = React.useCallback(
      (value6) => (
        <MessageUserAvatarButtonView
          message={value6}
          fallbackCharacter={fallbackCharacter}
          fallbackModel={fallbackModel}
          fallbackAvatarURL={value21}
          findCharacterByID={findCharacterByID}
          getModelInfo={getModelInfo}
          userProfilePicURL={value10?.picURL}
          lookupPluginByCallParam={lookupPluginByCallParam}
          onUserProfileClick={onUserProfileClick}
          onCharacterAvatarClick={setFlag10}
          onBotAvatarClick={setModel}
          onPluginClick={handlePluginClick}
        />
      ),
      [
        fallbackCharacter,
        fallbackModel,
        value21,
        findCharacterByID,
        getModelInfo,
        value10?.picURL,
        lookupPluginByCallParam,
        onUserProfileClick,
        setFlag10,
        setModel,
        handlePluginClick,
      ],
    ),
    callback49 = (value6, value14) => ({
      ...value6,
      role: "assistant",
      primaryResponseID: value14.id,
      model: value14?.model,
      usage: (value14?.messages || []).slice(-1)?.[0]?.usage,
    }),
    value45 = React.useCallback(
      ({ messageUUID, responseID }) => {
        callback((items) =>
          items.map((item) => {
            if (item.uuid === messageUUID)
              if (!responseID)
                return {
                  ...item,
                  primaryResponseID: null,
                };
              else {
                let found = item.responses.find(
                  (response2) => response2.id === responseID,
                );
                return callback49(item, found);
              }
            return item;
          }),
        );
      },
      [callback],
    ),
    value46 = React.useCallback(
      ({ messageUUID, modelID, finalizePrompt }) => {
        let trimmed2 = finalizePrompt?.trim() || trimmed,
          result = {
            id: uuidv4(),
            model: modelID,
            messages: [],
            combined: true,
            finalizePrompt: trimmed2,
          };
        chatController.setLoading(true);
        callback((items) =>
          items.map((item) =>
            item.uuid === messageUUID
              ? callback49(
                  {
                    ...item,
                    responses: [result, ...(item.responses || [])],
                    primaryResponseID: result.id,
                  },
                  result,
                )
              : item,
          ),
        );
        let callback24Result = callback24({
            modelID: result.model,
          }),
          callback23Result = callback23({
            metadata: {
              type: "GEN_MULTI_RESPONSE",
              responseID: result.id,
              messageUUID,
            },
            customSystemPrompt: callback24Result.systemMessage,
          });
        chatController.setMultiResponseGenerator({
          generator: callback23Result,
          responseID: result.id,
          messageUUID,
          getErrorMessage: callback26,
        });
        let handleMessagesMessageUUIDResult = handleMessagesMessageUUID({
          messages,
          messageUUID,
          finalizePrompt: trimmed2,
        });
        callback23Result.run({
          model: result.model,
          agentID: fallbackCharacter?.id,
          pluginUUIDs: items5.map((item) => item.uuid),
          generationParams: callback24Result,
          historyMessages: handleMessagesMessageUUIDResult,
          contextVariables: {
            chatID,
          },
          project: currentFolder,
          userProfile: value10,
          memorySettings: value20,
          enableEnhancedRendering: enhancedRendering,
        });
        return result;
      },
      [
        items5,
        chatController,
        callback23,
        fallbackCharacter,
        currentFolder,
        value10,
        callback24,
        callback26,
        trimmed,
        chatID,
        messages,
        callback,
        value20,
        enhancedRendering,
      ],
    ),
    value47 = React.useCallback(
      ({ messageUUID, modelID }) => {
        let result = {
          id: uuidv4(),
          model: modelID,
          messages: [],
        };
        chatController.setLoading(true);
        callback((items) =>
          items.map((item) =>
            item.uuid === messageUUID
              ? {
                  ...item,
                  responses: [...(item.responses || []), result],
                }
              : item,
          ),
        );
        let callback24Result = callback24({
            modelID: result.model,
          }),
          callback23Result = callback23({
            metadata: {
              type: "GEN_MULTI_RESPONSE",
              responseID: result.id,
              messageUUID,
            },
            customSystemPrompt: callback24Result.systemMessage,
          });
        chatController.setMultiResponseGenerator({
          generator: callback23Result,
          responseID: result.id,
          messageUUID,
          getErrorMessage: callback26,
        });
        let items2 = [];
        for (let message of messages) {
          if (message.uuid === messageUUID) break;
          items2.push(message);
        }
        callback23Result.run({
          model: result.model,
          agentID: fallbackCharacter?.id,
          pluginUUIDs: items5.map((item) => item.uuid),
          generationParams: callback24Result,
          historyMessages: items2,
          contextVariables: {
            chatID,
          },
          project: currentFolder,
          userProfile: value10,
          memorySettings: value20,
          enableEnhancedRendering: enhancedRendering,
        });
        return result;
      },
      [
        items5,
        chatController,
        callback23,
        fallbackCharacter,
        currentFolder,
        value10,
        callback24,
        callback26,
        chatID,
        messages,
        callback,
        value20,
        enhancedRendering,
      ],
    ),
    value48 = React.useCallback(
      ({ messageUUID, responseID, replyContent }) => {
        let items =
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
        if (!items) return;
        let found = messages
          .find((message) => message.uuid === messageUUID)
          ?.responses.find((value6) => value6.id === responseID);
        if (!found) return;
        chatController.setLoading(true);
        let mapped = messages.map((message) =>
          message.uuid === messageUUID
            ? {
                ...message,
                responses: message.responses?.map((value6) =>
                  value6.id === responseID
                    ? {
                        ...value6,
                        messages: [
                          ...(value6.messages || []),
                          {
                            role: "user",
                            content: items,
                            uuid: uuidv4(),
                            createdAt: new Date(),
                            outputSettings: pickOutputSettings(value26) || {},
                          },
                        ],
                      }
                    : value6,
                ),
              }
            : message,
        );
        callback(mapped);
        let callback24Result = callback24({
            modelID: found.model,
          }),
          callback23Result = callback23({
            metadata: {
              type: "GEN_MULTI_RESPONSE",
              responseID,
              messageUUID,
            },
            customSystemPrompt: callback24Result.systemMessage,
          });
        chatController.setMultiResponseGenerator({
          generator: callback23Result,
          responseID,
          messageUUID,
          getErrorMessage: callback26,
        });
        let items2 = [];
        for (let item of mapped) {
          if (item.uuid === messageUUID) {
            items2.push(
              ...(item.responses?.find((value6) => value6.id === responseID)
                ?.messages || []),
            );
            break;
          }
          items2.push(item);
        }
        callback23Result.run({
          model: found.model,
          agentID: fallbackCharacter?.id,
          pluginUUIDs: items5.map((item) => item.uuid),
          generationParams: callback24Result,
          historyMessages: items2,
          contextVariables: {
            chatID,
          },
          project: currentFolder,
          userProfile: value10,
          memorySettings: value20,
          enableEnhancedRendering: enhancedRendering,
        });
        return found;
      },
      [
        items5,
        chatController,
        callback23,
        fallbackCharacter,
        value26,
        currentFolder,
        value10,
        callback24,
        callback26,
        chatID,
        messages,
        callback,
        value20,
        enhancedRendering,
      ],
    ),
    value49 = React.useCallback(
      ({ messageUUID, responseID, responseMessageUUID }) => {
        let found = messages
          .find((message) => message.uuid === messageUUID)
          ?.responses.find((value6) => value6.id === responseID);
        if (!found) return;
        let index = (found.messages || []).findIndex(
          (item) => item.uuid === responseMessageUUID,
        );
        if (-1 === index) return;
        chatController.setLoading(true);
        let mapped = messages.map((message) =>
          message.uuid === messageUUID
            ? {
                ...message,
                responses: message.responses?.map((value6) => {
                  if (value6.id === responseID) {
                    let sliced = (value6.messages || []).slice(0, index + 1);
                    for (
                      ;
                      sliced.length > 0 &&
                      "user" !== sliced[sliced.length - 1].role;

                    )
                      sliced.pop();
                    return {
                      ...value6,
                      messages: sliced,
                      error: null,
                    };
                  }
                  return value6;
                }),
              }
            : message,
        );
        callback(mapped);
        let messages2 =
            mapped
              .find((item) => item.uuid === messageUUID)
              ?.responses.find((value6) => value6.id === responseID)
              ?.messages || [],
          items =
            found.combined && !messages2.some((item) => "user" === item.role)
              ? handleMessagesMessageUUID({
                  messages: mapped,
                  messageUUID,
                  finalizePrompt: found.finalizePrompt?.trim() || trimmed,
                })
              : [];
        if (!items.length)
          for (let item of mapped) {
            if (item.uuid === messageUUID) {
              items.push(
                ...(item.responses?.find((value6) => value6.id === responseID)
                  ?.messages || []),
              );
              break;
            }
            items.push(item);
          }
        callback27({
          response: found,
          messageUUID,
          historyMessages: items,
        });
        return found;
      },
      [chatController, callback27, trimmed, messages, callback],
    ),
    value50 = React.useCallback(
      ({ messageUUID, responseID }) => {
        chatController.deleteResponseItem({
          messageUUID,
          responseID,
        });
      },
      [chatController],
    ),
    value51 = React.useCallback(
      (value6) =>
        chatController
          .getActiveGenerators()
          .find((item) => item.getMetadata()?.responseID === value6),
      [chatController],
    ),
    isChatFeatureEnabledResult4 =
      isChatFeatureEnabled("pickCharacters", chatFeatures) &&
      !orgForcedCharacter,
    isMissing10 = !!(content.length || state3.length),
    availableProviderToolIDs = React.useMemo(() => {
      let filtered = (selectedMultimodelIDs || [])
        .map((item) => getModelInfo(item))
        .filter(Boolean);
      return filtered.length
        ? filtered
            .map((item) =>
              Array.isArray(item.providerTools) ? item.providerTools : [],
            )
            .reduce((accumulator, item) =>
              accumulator.filter((item2) => item.includes(item2)),
            )
        : [];
    }, [selectedMultimodelIDs, getModelInfo]),
    responseModels = React.useMemo(
      () =>
        (selectedMultimodelIDs || [])
          .map((item) => getModelInfo(item))
          .filter(Boolean),
      [selectedMultimodelIDs, getModelInfo],
    ),
    value52 = React.useCallback(
      async (...args) => {
        onForkChat(...args);
      },
      [onForkChat],
    ),
    handleWebSearchSourcesClick = React.useCallback(({ sources }) => {
      setRecord({
        open: true,
        sources: sources || [],
      });
    }, []),
    handleMessageSelected = React.useCallback((value6) => {
      _ViewlSRef.current?.scrollToMessageUUID(value6);
    }, []),
    value53 = React.useMemo(
      () => messages.filter((message) => message.isPinned),
      [messages],
    ),
    handleRegenerateTitleClicked = React.useCallback(
      () => callback40(messages),
      [callback40, messages],
    ),
    value54 = React.useCallback(() => {
      setIsOpen3(true);
    }, []),
    value55 = React.useCallback(() => {
      onOpenShareChatPopup?.(chatID);
    }, [chatID, onOpenShareChatPopup]),
    value56 = React.useCallback(({ source, inputParams }) => {
      setState2({
        source,
        inputParams,
      });
    }, []),
    value57 = React.useCallback(
      (isTemporaryChat2) => {
        setIsTemporaryChat(isTemporaryChat2);
        isTemporaryChat2 && callback9();
        setTimeout(() => {
          callback17();
        }, 200);
      },
      [callback9, callback17, setIsTemporaryChat],
    ),
    handleViewSnapshot = React.useCallback((snapshotID2) => {
      setSnapshotID(snapshotID2);
      setIsOpen7(true);
    }, []),
    handleModelSettingsClick = React.useCallback(() => {
      setIsOpen2(true);
    }, []);
  function helper8(enableKB2) {
    JsCookieJsCookie.get("typingmindcloud_token")
      ? setEnableKB(enableKB2)
      : enableKB
        ? setEnableKB(false)
        : setKBWelcomePopup(true);
  }
  let handleModelsSelected = React.useCallback(
      (value6) => {
        let filtered = (Array.isArray(value6) ? value6 : []).filter((item) =>
          getModelInfo(item),
        );
        if (filtered.length) {
          setUserInstalledModelIDs((previousUserInstalledModelIDs) => {
            let items = previousUserInstalledModelIDs || [],
              filtered2 = filtered.filter((item) => !items.includes(item));
            return filtered2.length ? [...filtered2, ...items] : items;
          });
          setSelectedMultimodelIDs(filtered);
          callback16(filtered[0]);
          isMissing &&
            setDefaultModel(1 === filtered.length ? filtered[0] : filtered);
          setTimeout(() => {
            callback17();
          }, 400);
        }
      },
      [
        callback17,
        getModelInfo,
        setSelectedMultimodelIDs,
        setDefaultModel,
        setUserInstalledModelIDs,
        isMissing,
        callback16,
      ],
    ),
    value58 = (
      <ChatSpaceBackground key={chatID}>
        <div className="h-full flex flex-col flex-1 min-w-0">
          {renderChatHeader({
            chatFeatures,
            onSidebarMenuClick,
            sidebarOpen,
            e8: currentFolder,
            i6: isChatFeatureEnabledResult2,
            tc: findCharacterByID,
            onOpenProjectSettings,
            onCreateNewChatInFolder,
            e3: isNewChat,
            persisted,
            chatTitle,
            eQ: setFlag,
            onDeleteChat,
            chatID,
            onOpenShareChatPopup,
            onExportChat,
            eX: flag,
            setChatTitle,
            preloadChatData,
            onEditChatTitle,
            e2: flag2,
            e5: setFlag2,
            oe: callback40,
            messages,
            showBuyButton,
            eS: ActivePromotionHookResult,
            setOpenBuy,
            ag: setFlag5,
            af: flag5,
            percentOff,
            endDateShort,
            showNavBar,
            ny: matches5,
            nk: value12,
            dV: handleRegenerateTitleClicked,
            t_: modelInfo,
            allowToShowCostEstimation,
            dK: value53,
            d$: value54,
            estimatedCost,
            dG: handleMessageSelected,
            st: value10,
            selectedMultimodelIDs,
            dY: value55,
            dn: value39,
            or: value34,
            isTemporaryChat,
            dZ: value57,
            ni: canUseTemporaryChats,
            selectMode,
            iA: matches6,
            dm: handleExit,
          })}
          {renderConversationBody({
            divRef3,
            isTemporaryChat,
            fallbackCharacter,
            e3: isNewChat,
            customBrandSection,
            td: text4,
            welcomeMessage,
            showWelcomeMessage,
            contentWidth3,
            chatFeatures,
            orgForcedCharacter,
            systemCharacters,
            persisted,
            onNewChatRequested,
            rp: callback15,
            setOpenCharacterList,
            messages,
            allowResetCharacter,
            r_: text6,
            l2: callback34,
            allPlugins,
            dq: responseModels,
            i7: memories,
            setModel,
            fallbackModel,
            initialChatSystemMessage,
            sI: setIsOpen2,
            results,
            lA: callback21,
            dM: renderAvatar,
            t_: modelInfo,
            dH: handleWebSearchSourcesClick,
            dy,
            fontSize2,
            iM: showOpenInCodePen,
            _ViewlSRef,
            loading,
            deltaMessage,
            installedModels,
            edittingIndex,
            rz: messageIndex,
            searchTarget,
            showPlayButton,
            pinArtifacts,
            artifactVersions,
            showKnowledgeBaseResults,
            assistantTitle,
            selectMode,
            selectedMessageUUIDs,
            setSelectedMessageUUIDs,
            iA: matches6,
            dm: handleExit,
            dR: value51,
            getModelInfo,
            tc: findCharacterByID,
            dL: lookupPluginByCallParam,
            od: value35,
            op: callback45,
            du: callback46,
            dU: value50,
            dP: value46,
            dE: value47,
            dT: value48,
            dW: value52,
            onSpeechSettingClick,
            ou: value36,
            dD: value49,
            oh: value38,
            om: value37,
            dr: value40,
            dc: getToolResultMessage,
            dl: value41,
            iI: isChatFeatureEnabledResult,
            dA: value45,
            selectArtifact,
            setPinArtifacts,
            ah: matches3,
            dJ: value56,
            divRef6,
            plugin,
            setPlugin,
            lX: callback32,
            skippedMessagesCount,
            searchEngine,
            dv: callback47,
            useClientSideModel,
            dw: value43,
            dC: content3,
            d_: value44,
            l1: callback33,
            l5: callback35,
            rE: message2,
            l9: appendReplyAndSubmit,
            eP: text,
            l0: value33,
            aS: flag7,
            rI: isMissing5,
            i0: state11,
            eT: text2,
            os,
            oa: handleRegenerate,
            setOpenBuy,
            aM: count,
          })}
          {requireSelectCharacterBeforeChat &&
          !fallbackCharacter &&
          isNewChat ? (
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
              onSelectAll={handleSelectAll}
              onDeselectAll={dx}
              onInvertSelections={handleInvertSelections}
              onIncludeInContext={handleIncludeInContext}
              onExcludeFromContext={handleExcludeFromContext}
              onDelete={db}
              onExit={handleExit}
            />
          ) : null}
          <div
            ref={divRef5}
            className={joinClassNames4(
              "z-30 transition-all duration-300 px-4",
              callback47() ||
                (requireSelectCharacterBeforeChat &&
                  !fallbackCharacter &&
                  isNewChat)
                ? "hidden"
                : "",
              selectMode || matches4 ? "hidden" : "",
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
              {isNewChat &&
              fallbackCharacter &&
              fallbackCharacter.conversationStarters?.length &&
              !isMissing10 ? (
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
                  {fallbackCharacter.conversationStarters.map(
                    (conversationStarter, index) => (
                      <DelayEnterView
                        style={{
                          transitionDelay: `${index / 10}s`,
                        }}
                        className="flex"
                        enter="ease-out duration-300"
                        enterFrom="opacity-0 translate-y-4"
                        enterTo="opacity-100 translate-y-0"
                        leave="ease-in duration-200"
                        leaveFrom="opacity-100 translate-y-0"
                        leaveTo="opacity-0 translate-y-4 h-0"
                        key={conversationStarter.id}
                      >
                        <ChatConversationStarterItem
                          data-element-key={conversationStarter.id}
                          onClick={() => {
                            callback33() &&
                              appendReplyAndSubmit(
                                conversationStarter.text || "",
                              );
                          }}
                        >
                          <div className=" flex items-center justify-center gap-2">
                            <span className="line-clamp-2">
                              {conversationStarter.text}
                            </span>
                          </div>
                          <ChatConversationStarterEditButton
                            aria-label={CoreI18n._({
                              id: "_t9Hiz",
                            })}
                            onClick={(event) => {
                              event.stopPropagation();
                              event.preventDefault();
                              handleMessageContentUpdate(
                                conversationStarter.text,
                              );
                              callback17(true);
                            }}
                            data-tooltip-id="starter-tooltip"
                          >
                            <EditPencilIcon className="w-4 h-4" />
                          </ChatConversationStarterEditButton>
                        </ChatConversationStarterItem>
                      </DelayEnterView>
                    ),
                  )}
                  <Tooltip id="starter-tooltip" place="top">
                    <Trans id="MMcsI2" />
                  </Tooltip>
                </div>
              ) : null}
              <div inert={inert} className={inert ? "opacity-50" : ""}>
                {state3.length ? (
                  <div
                    data-element-id="chat-input-attachment-list"
                    className={joinClassNames4(
                      "flex items-center justify-start gap-2 flex-wrap mb-2",
                    )}
                  >
                    {state3.map((item, index) => (
                      <AttachmentAndImageViewer
                        attachmentFile={item}
                        allowPreview={false}
                        loading={item.id && state4.has(item.id)}
                        showError={state6.has(item.id)}
                        uploadProgress={state5.get(item.id)?.progress}
                        onRemove={() => {
                          ref4.current.cancelUpload(item);
                          setState3(
                            state3.filter((item2, index2) => index2 !== index),
                          );
                        }}
                        onPasteAsText={async () => {
                          let text5 = item.text || "";
                          if (!text5 && item.sync?.url)
                            try {
                              setState4((previousState4) => {
                                let set = new Set(previousState4);
                                set.add(item.id);
                                return set;
                              });
                              text5 = await fetchPresignedText(item.sync.url);
                            } catch (error) {
                              console.error("error fetching attachment", error);
                              toast.error(
                                CoreI18n._({
                                  id: "RR2vNF",
                                }),
                              );
                              return;
                            } finally {
                              setState4((previousState4) => {
                                let set = new Set(previousState4);
                                set.delete(item.id);
                                return set;
                              });
                            }
                          if (
                            ref6.current?.selectionStart !== void 0 &&
                            ref6.current?.selectionEnd !== void 0
                          ) {
                            let selectionStart = ref6.current?.selectionStart,
                              selectionEnd = ref6.current?.selectionEnd;
                            handleMessageContentUpdate(
                              content.slice(0, selectionStart) +
                                text5 +
                                content.slice(selectionEnd),
                            );
                            setState3(
                              state3.filter(
                                (item2, index2) => index2 !== index,
                              ),
                            );
                            setTimeout(() => {
                              callback17(true);
                              ref6.current?.setSelectionRange(
                                selectionStart,
                                selectionStart + text5.length,
                              );
                            }, 300);
                            return;
                          }
                          handleMessageContentUpdate(text5);
                          setState3(
                            state3.filter((item2, index2) => index2 !== index),
                          );
                          ref6.current &&
                            setTimeout(() => {
                              callback17(true);
                              ref6.current?.setSelectionRange(
                                ref6.current.value.length,
                                ref6.current.value.length,
                              );
                              ref6.current?.scrollTo?.(
                                0,
                                ref6.current.scrollHeight,
                              );
                            }, 300);
                        }}
                        onRename={
                          -1 === edittingIndex
                            ? (value6) => {
                                setState3(
                                  state3.map((item2, index2) =>
                                    index2 === index
                                      ? {
                                          ...item2,
                                          metadata: {
                                            ...item2.metadata,
                                            name: value6,
                                          },
                                        }
                                      : item2,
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
                        modelInfo={modelInfo}
                        key={item.id || item.metadata?.localBlobID || index}
                      />
                    ))}
                  </div>
                ) : null}
                {flag11 && (content || "").indexOf("\n----") > -1 ? (
                  <div className="w-full antialiased dark:text-white text-slate-900 p-3 mb-2 bg-white dark:bg-[--main-dark-color] rounded-xl ring-inset ring-1 ring-slate-400 dark:ring-slate-600 justify-start inline-flex gap-2">
                    <InfoCircleIcon className="w-5 h-5 flex-shrink-0" />
                    <Column1>
                      <div className="text-sm font-semibold leading-5">
                        <Trans
                          id="A8sVYP"
                          values={{
                            0: callback36(content).queueItems?.length + 1 || 0,
                          }}
                        />{" "}
                        <ChatInputQueueDisableButton
                          onClick={() => setFlag11(false)}
                        >
                          (<Trans id="cO9-2L" />)
                        </ChatInputQueueDisableButton>
                      </div>
                      <div className="text-sm font-normal leading-5">
                        <Trans id="7fH3I5" />
                      </div>
                    </Column1>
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
                  <Row1>
                    {isChatFeatureEnabled("modelSettings", chatFeatures) ? (
                      <ModelPicker
                        onModelSettingsClick={handleModelSettingsClick}
                        onGlobalModelSettingsClick={onGlobalModelSettingsClick}
                        fallbackModelIcon={modelInfo?.iconUrl}
                        allowChangeModel={
                          allowChangeModel &&
                          !fallbackCharacter?.isEnforceDefaultModel
                        }
                        isNewChat={isNewChat}
                        selectedMultimodelIDs={selectedMultimodelIDs}
                        showMultiModelSelection={isChatFeatureEnabled(
                          "multiModels",
                          chatFeatures,
                        )}
                        disabled={loading}
                        onModelsSelected={handleModelsSelected}
                      />
                    ) : null}
                    {isChatFeatureEnabled("usePlugins", chatFeatures) ? (
                      <EnabledPlugins
                        allowModifyPlugins={
                          !fallbackCharacter?.isEnforceAssignedPlugins
                        }
                        onOpenPluginSettings={(event) => {
                          onOpenPluginsSetings(event);
                        }}
                        hidePluginsOnMobile={showBuyButton}
                        characterAssignedPlugins={
                          fallbackCharacter?.assignedPlugins
                        }
                        availableProviderToolIDs={availableProviderToolIDs}
                        selectedMultimodelIDs={selectedMultimodelIDs}
                        getModelInfo={getModelInfo}
                        inactive={
                          selectedMultimodelIDs.length <= 1 &&
                          !modelInfo.pluginSupported
                        }
                      />
                    ) : null}
                  </Row1>
                ) : null}
                <div
                  className={joinClassNames4(
                    "transition-all ms-auto shrink-0",
                    isMissing10 || loading || -1 !== edittingIndex
                      ? "opacity-0 pointer-events-none"
                      : "opacity-100",
                    selectMode ? "hidden" : "",
                  )}
                >
                  <ConversationActions
                    messages={messages}
                    onRegenerate={handleRegenerate}
                    onNewChatRequested={onNewChatRequested}
                    appendReplyAndSubmit={appendReplyAndSubmit}
                  />
                </div>
              </div>
              <ChatSpaceEndPart>
                {edittingIndex > -1 ? (
                  <EditMessageLabel>
                    <span>
                      <Trans id="QjH-ZX" />
                    </span>
                    <PencilFilledIcon className="w-3 h-3 shrink-0" />
                  </EditMessageLabel>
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
                  <MessageInput>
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
                        sY: flag3,
                        divRef,
                        sJ: setFlag3,
                        rt: handleMessageContentUpdate,
                        rL: callback17,
                        dk: helper7,
                        systemCharacters,
                        orgPrompts,
                        systemModels,
                        orgModelSettings,
                        allowChangeModel,
                        fallbackCharacter,
                        chatFeatures,
                        orgForcedCharacter,
                        sC: isMissing2,
                        hiddenInputActions,
                        setHiddenInputActions,
                        rA: isMissing6,
                        lp: isMissing8,
                        t_: modelInfo,
                        enableKB,
                        d0: helper8,
                        nZ: state9,
                        lx: items4,
                        lg: value24,
                        enableBackgroundMode,
                        setEnableBackgroundMode,
                        renderShortcut,
                        sZ: flag4,
                        divRef2,
                        sX: setFlag4,
                        aj: flag6,
                        divRef4,
                        ol: callback42,
                        av: setFlag6,
                        iB: setState10,
                        iR: setIsOpen6,
                        rw: ref6,
                        aK: setFlag9,
                        onNotification,
                        aH: setFlag8,
                        dj: helper6,
                        aO: setState3,
                        a_: state3,
                        l6: callback38,
                        l3: callback37,
                        content,
                        enterToSend,
                        dF: isMissing10,
                        loading,
                        op: callback45,
                        messages,
                        on: helper4,
                        e3: isNewChat,
                        onNewChatRequested,
                        oi: helper5,
                        oo: callback43,
                        sidebarOpen,
                        dz: isChatFeatureEnabledResult4,
                        aW: flag8,
                        fontSize2,
                        r5: maxLength,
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
                          rS: isChatFeatureEnabledResult3,
                          dk: helper7,
                          sJ: setFlag3,
                          systemCharacters,
                          orgPrompts,
                          orgModelSettings,
                          systemModels,
                          rf: callback16,
                          chatFeatures,
                          orgForcedCharacter,
                          allowChangeModel,
                          fallbackCharacter,
                          hiddenInputActions,
                          buttonRef2,
                          sX: setFlag4,
                          buttonRef,
                          av: setFlag6,
                          sr: setIsOpen,
                          sC: isMissing2,
                          rr: ref5,
                          dj: helper6,
                          messages,
                          az: ref2,
                          content,
                          voiceAutoSend,
                          loading,
                          rt: handleMessageContentUpdate,
                          rw: ref6,
                          rL: callback17,
                          l1: callback33,
                          l9: appendReplyAndSubmit,
                          iy: setFlag12,
                          iw: flag12,
                          renderShortcut,
                          rA: isMissing6,
                          enableKB,
                          d0: helper8,
                          lp: isMissing8,
                          nZ: state9,
                          modelParameters,
                          lx: items4,
                          lg: value24,
                          t_: modelInfo,
                          enableBackgroundMode,
                          setEnableBackgroundMode,
                          aV: isMissing3,
                          ng: callback7,
                          setOpenEditorClicked,
                          openEditorClicked,
                          fallbackModel,
                          allowToShowCostEstimation,
                          showEstimatedCost2,
                        })}
                        {renderSendControls({
                          loading,
                          edittingIndex,
                          dF: isMissing10,
                          oi: helper5,
                          inert,
                          aD: value11,
                          aF: callback5,
                          rL: callback17,
                          lF: value32,
                          l6: callback38,
                          messages,
                          enterToSend,
                          setEnterToSend,
                          rt: handleMessageContentUpdate,
                          rw: ref6,
                          l3: callback37,
                          content,
                          a_: state3,
                          on: helper4,
                        })}
                      </div>
                    </div>
                  </MessageInput>
                  {isMissing10 &&
                  ((text5) => {
                    let text7 =
                      "string" == typeof text5
                        ? text5
                        : Array.isArray(text5)
                          ? text5.find((item) => "text" === item.type)?.text
                          : "";
                    if (!text7) return false;
                    let match = text7.match(/{{(.*?)}}/g);
                    return !!match && !!(match.length > 1);
                  })(content) ? (
                    <div className="text-xs p-2">
                      {"💡"} <Trans id="PeRQRx" />
                    </div>
                  ) : null}
                </div>
                {value22 ||
                footerMessage ||
                isChatFeatureEnabled("showUsageLimitsMessage", chatFeatures) ? (
                  <div className="flex items-center justify-center flex-wrap text-gray-500 gap-2 px-4 pb-2">
                    {isMissing10 && value22 ? (
                      <div className="text-xs text-center">
                        ({content?.length || 0}/{maxLength})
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
                              <ChatInputUsageLimitsDetailsButton
                                onClick={() => {
                                  setIsOpen4(true);
                                }}
                              />
                            ),
                          }}
                        />
                      </span>
                    ) : null}
                  </div>
                ) : null}
              </ChatSpaceEndPart>
            </div>
          </div>
        </div>
        <ChatRightPanelView
          open={null !== activePanel}
          maxWidth={activePanel?.maxWidth}
        >
          {matches4 ? (
            <LazyCanvas
              value={content}
              maxLength={maxLength}
              onMessageContentUpdate={handleMessageContentUpdate}
              onGetAIResponse={handleGetAIResponse}
              onClose={handleClose}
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
              toolInfoLookup={toolInfoLookup}
              selectedArtifact={selectedArtifact}
              artifactsGroupsMap={artifactsGroupsMap}
              selectArtifact={selectArtifact}
              onUnpinArtifacts={() => {
                setPinArtifacts(false);
                closePanel();
              }}
              onShareArtifact={matches3 ? void 0 : value56}
              isExampleChat={callback47()}
            />
          ) : matches5 ? (
            <LazyChatFilesPanel
              chatID={chatID}
              modelInfo={modelInfo}
              messages={messages}
              estimatedCost={estimatedCost}
              promptCachingEnabled={modelParameters.promptCachingEnabled}
              chatTitle={chatTitle}
              attachmentRegistry={attachmentRegistry}
              onDeleteAttachment={chatController.deleteAttachment}
              selectedMultimodelIDs={selectedMultimodelIDs}
              isTemporaryChat={isTemporaryChat}
              onRegenerateTitleClicked={handleRegenerateTitleClicked}
              currentFolder={currentFolder}
              showCostEstimation={allowToShowCostEstimation}
              onMessageSelected={handleMessageSelected}
              onRequestCloudLogin={onRequestCloudLogin}
              onViewSnapshot={handleViewSnapshot}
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
            open={isOpen2}
            setOpen={setIsOpen2}
            modelInfo={modelInfo}
            setModel={(value6) => {
              callback16(value6);
              setSelectedMultimodelIDs([value6]);
              setTimeout(() => {
                callback17();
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
          open={isOpen3}
          setOpen={setIsOpen3}
          wide={true}
        >
          <h3 className="text-lg font-semibold text-center">
            <Trans id="AURbCJ" />
          </h3>
          <div className="mt-6 mb-8 ">
            {messages
              .map((message, index) => ({
                ...message,
                index: index,
              }))
              .filter((item) => item.isPinned)
              .map((item) => (
                <ChatPinnedMessageItem
                  data-element-key={item.uuid}
                  onClick={() => {
                    setIsOpen3(false);
                    callback48(item.index);
                  }}
                  key={item.index}
                >
                  <ConversationMessages
                    showActions={false}
                    message={item}
                    onWebSearchSourcesClick={handleWebSearchSourcesClick}
                    lookupPluginByCallParam={lookupPluginByCallParam}
                    functionInfo={
                      item.function_call || "function" === item.role
                        ? allPlugins.find(
                            (allPlugin) =>
                              allPlugin.id === item.function_call?.name ||
                              allPlugin.id === item.name,
                          )
                        : null
                    }
                    fontSize={fontSize2}
                    showTimestamp={false}
                    renderAvatar={renderAvatar}
                    contentWidth={contentWidth3}
                    showKnowledgeBaseResults={showKnowledgeBaseResults}
                    showOpenInCodePen={showOpenInCodePen}
                  />
                  <ConfirmationButton
                    data-element-id="chat-pinned-message-unpin-button"
                    onConfirmed={() => callback46(item.index)}
                    className="absolute -top-2 -end-2 z-10"
                  >
                    <CloseCircleIcon
                      className={
                        "w-5 h-5 text-gray-400 hover:text-gray-600\n                      dark:text-zinc-100 dark:hover:text-zinc-400\n                    "
                      }
                    />
                  </ConfirmationButton>
                </ChatPinnedMessageItem>
              ))}
          </div>
        </AppDialog>
        <WebSearchSourcesDialogView
          open={record.open}
          setOpen={(value6) =>
            setRecord((previousRecord) => ({
              ...previousRecord,
              open: value6,
            }))
          }
          sources={record.sources}
        />
        <AppDialog
          data-element-id="chat-agent-info-dialog"
          open={!!flag10}
          setOpen={setFlag10}
          wide={true}
        >
          {flag10
            ? ((value3 = findCharacterByID(flag10.id)),
              (value4 = value3?.isEnforceDefaultModel
                ? getModelInfo(value3?.defaultModel)
                : null),
              (
                <CurrentCharacter
                  character={value3}
                  installedPlugins={allPlugins}
                  responseModels={value4 ? [value4] : responseModels}
                  allowChange={false}
                  showDetails={true}
                  modelTitle={value4?.title}
                  showPlugins={isChatFeatureEnabled("usePlugins", chatFeatures)}
                  memories={memories2}
                  canUseTemporaryChats={canUseTemporaryChats}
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
            ? ((value5 = getModelInfo(model)),
              fallbackCharacter ? (
                <CurrentCharacter
                  character={fallbackCharacter}
                  installedPlugins={allPlugins}
                  responseModels={responseModels}
                  allowChange={false}
                  showDetails={true}
                  modelTitle={
                    getModelInfo(fallbackCharacter.defaultModel)?.title
                  }
                  showPlugins={isChatFeatureEnabled("usePlugins", chatFeatures)}
                  memories={memories}
                  canUseTemporaryChats={canUseTemporaryChats}
                />
              ) : (
                <div>
                  {value5 &&
                  isChatFeatureEnabled("modelSettings", chatFeatures) ? (
                    <div>
                      <RowCentered2>
                        <div>
                          <ModelAndProviderIcons
                            size="medium"
                            model={model}
                            defaultURL={value21}
                          />
                        </div>
                        <div>
                          <div className="text-base font-semibold">
                            {value5.title}
                          </div>
                          <GrayCaption>{value5.modelID}</GrayCaption>
                        </div>
                      </RowCentered2>
                      <div className="mt-4">{value5?.details}</div>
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
            open={isOpen4}
            setOpen={setIsOpen4}
            modelID={fallbackModel}
            characterID={fallbackCharacter?.id}
            pluginUUIDs={items5?.map((value6) => value6.uuid)}
          />
        )}
        {inputQueue?.length ? (
          <div className="fixed z-50 bottom-40 sm:end-20 max-w-full sm:max-w-[300px] px-10">
            <InputQueueView inputQueue={inputQueue} />
          </div>
        ) : null}
        <OutputSettingsDialogView
          open={isOpen}
          setOpen={setIsOpen}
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
          customInstructionsMaxLength={matches9 ? value22 : void 0}
          actionButtonClassNames={composerActionButtonClasses}
        />
        <AppDialog
          data-element-id="chat-tool-call-detail-dialog"
          open={isOpen5}
          setOpen={setIsOpen5}
          wide2={true}
          position="top"
        >
          {isOpen5 ? (
            <ToolCallDetails
              toolCall={isOpen5?.toolCall}
              lookupPluginByCallParam={lookupPluginByCallParam}
              getToolResultMessage={getToolResultMessage}
            />
          ) : null}
        </AppDialog>
        {enableFloatingToolbar2 ? (
          <SelectionPanel
            cssSelector={'[data-element-id="response-block"]'}
            onQuote={(event) => {
              handleMessageContentUpdate((text5) => {
                let text7 = text5 ? text5.trim() + "\n\n" : "";
                return `${text7}> ${event.replace(/\n/g, "\n> ")}

`;
              });
              callback17();
            }}
            onAsk={({ selectedText, position }) => {
              setItems3((previousItems3) => [
                ...previousItems3,
                {
                  id: uuidv4(),
                  question: selectedText,
                  historyMessages: messages,
                  modelID: value29?.id,
                  position,
                },
              ]);
            }}
          />
        ) : null}
        {items3.map((item) => (
          <SideChat
            question={item.question}
            position={item.position}
            historyMessages={item.historyMessages}
            modelID={item.modelID}
            showModelPicker={showModelPicker}
            onModelChange={(event) => {
              callback8((value6) => ({
                ...value6,
                model: event,
              }));
              let title = getModelInfo(event)?.title || event;
              toast.success(
                CoreI18n._({
                  id: "v_N3fQ",
                  values: {
                    newModelTitle: title,
                  },
                }),
              );
            }}
            onClose={() => {
              setItems3((previousItems3) =>
                previousItems3.filter((item2) => item2.id !== item.id),
              );
            }}
            key={item.id}
          />
        ))}
        <AppDialog
          data-element-id="chat-prompt-preview-dialog"
          open={isOpen6}
          setOpen={setIsOpen6}
          title={
            state10?.title ||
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
              {state10?.prompt || ""}
            </div>
            <RowEnd2>
              <ChatPromptPreviewUseButton
                onClick={() => {
                  setFlag6(false);
                  callback42(state10);
                  setIsOpen6(false);
                }}
              >
                <Trans id="v5uSXR" />
              </ChatPromptPreviewUseButton>
              <ChatPromptPreviewCloseButton
                onClick={() => {
                  setIsOpen6(false);
                }}
              >
                <Trans id="yz7wBu" />
              </ChatPromptPreviewCloseButton>
            </RowEnd2>
          </div>
        </AppDialog>
        <ChatSnapshotViewerDialogView
          open={isOpen7}
          setOpen={setIsOpen7}
          chatID={chatID}
          snapshotID={snapshotID}
          onRestore={(event) => {
            onRestoreToNewChat(event);
          }}
        />
        <AppDialog
          data-element-id="chat-share-artifact-dialog"
          open={!!state2}
          setOpen={(value6) => {
            value6 || setState2(null);
          }}
          wide={true}
        >
          {state2 ? (
            <ShareArtifact
              source={state2.source}
              inputParams={state2.inputParams}
              title={chatTitle}
              onOpenManageSharedLinks={
                onOpenManageSharedLinks
                  ? (value6) => {
                      setState2(null);
                      onOpenManageSharedLinks(value6);
                    }
                  : void 0
              }
              showManageSharedLinks={!!onOpenManageSharedLinks}
            />
          ) : null}
        </AppDialog>
        <ResponseStatsDialog
          open={!!response}
          setOpen={(value6) => {
            value6 || setResponse(null);
          }}
          response={response}
          modelInfo={response ? getModelInfo(response.model) : void 0}
          showCostEstimation={allowToShowCostEstimation}
        />
        {state8 ? (
          <ImageViewerDialog {...state8} onClose={() => setState8(null)} />
        ) : null}
      </ChatSpaceBackground>
    );
  return (
    <AttachmentViewerProvider
      attachmentRegistry={attachmentRegistry}
      onViewAttachment={handleViewAttachment}
      onViewImage={handleViewImage}
    >
      {value58}
    </AttachmentViewerProvider>
  );
}
