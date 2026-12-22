import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  useDraftContent,
  getTextOrContent,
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
  useShortcutRenderer,
  useEnableFloatingToolbar2,
} from "../../ChatPage.jsx";
import {
  getMessageText,
  isChatFeatureEnabled,
  chatTitlePrompt,
  DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD,
  DEFAULT_QUEUE_DELAY_SECONDS,
  DEFAULT_HIDDEN_INPUT_ACTIONS,
} from "../../ChatUtilities.jsx";
import { useChatComposerFallbackCharacter } from "./useChatComposerFallbackCharacter.jsx";
import { useChatComposerCharactersByMessageLimits } from "./useChatComposerCharactersByMessageLimits.jsx";
import { useChatComposerClosePanel } from "./useChatComposerClosePanel.jsx";
import { useArtifactSelection } from "../ChatComposerHandlers/useArtifactSelection.jsx";
import { useAvailablePlugins } from "../../agents/SkillArchiveUtilities.jsx";
import { DEFAULT_MEMORY_SETTINGS } from "../../agents/MemoryCommandRuntime.jsx";
import { useUserMemories } from "../../Session.jsx";
import { DEFAULT_CONTENT_WIDTH } from "../../state/ApplicationConstants.jsx";
import { useMcpClients } from "../../plugins/OAuthClient.jsx";
import { useChatComposerHandleMessageContentUpdate } from "./useChatComposerHandleMessageContentUpdate.jsx";
import { useClickOutside } from "../../ui/InteractionHooks.jsx";
import { useChatScroll } from "./useChatScroll.jsx";
import { useChatComposerIsDragActive } from "./useChatComposerIsDragActive.jsx";
import "../../ui/MountEffectHook.jsx";
import "../ChatComposerHandlers/chatComposerMountEffect.jsx";
import "./useChatComposerMaxLength.jsx";
import "./useComposerShortcuts.jsx";
import "./useMessageTextGetters.jsx";
export function useChatComposerSelectArtifact({
  allowChangeModel,
  chatController,
  chatFeatures,
  chatID,
  defaultEdittingIndex,
  defaultSelectedCharacter,
  initialChatSystemMessage,
  onCloseDesktopSidebar,
  onUnauthorized,
  orgDefaultModel,
  preloadChatData,
  preloadUserData,
  sidebarOpen,
  sidebarWidth,
  systemCharacters,
}) {
  const onUnauthorizedRef = useRef(onUnauthorized);
  useEffect(() => {
    onUnauthorizedRef.current = onUnauthorized;
  }, [onUnauthorized]);
  const [draftContent, setDraftContent] = useDraftContent({});
  const initialDraftKey = preloadChatData ? chatID : "GLOBAL_NEW_CHAT_DRAFT_ID";
  const [draftKey, setDraftKey] = useState(initialDraftKey);
  const draftContentEntry = draftContent?.[draftKey];
  const [messages, setMessages] = useState(preloadChatData?.messages || []);
  const [attachmentRegistry, setAttachmentRegistry] = useState(
    preloadChatData?.attachmentRegistry || {},
  );
  const [chatTitle, setChatTitle] = useState(preloadChatData?.chatTitle || "");
  const [flag, setFlag] = useState(false);
  const [state2, setState] = useState(null);
  const [flag2, setFlag2] = useState(false);
  const persistMessages = useCallback(
    (value6) => {
      chatController.saveMessages(value6);
    },
    [chatController],
  );
  const isNewChat = messages.length === 0;
  const [content, setContent] = useState(
    getTextOrContent(draftContentEntry) ||
      (defaultEdittingIndex > -1 &&
        getMessageText(messages[defaultEdittingIndex]?.content)) ||
      "",
  );
  const chatModel = useChatComposerFallbackCharacter({
    allowChangeModel,
    chatFeatures,
    defaultSelectedCharacter,
    initialChatSystemMessage,
    isNewChat,
    orgDefaultModel,
    preloadChatData,
    preloadUserData,
    systemCharacters,
  });
  const {
    streaming,
    systemMessage,
    thinkingOptions,
    ...initialModelParameters
  } = chatModel.getInitialChatParams({
    model: chatModel.fallbackModel,
    character: chatModel.fallbackCharacter,
  });
  const [modelParameters, setModelParameters] = useState(
    initialModelParameters,
  );
  const [isStreaming, setIsStreaming] = useState(streaming);
  const [activeSystemMessage, setActiveSystemMessage] = useState(systemMessage);
  const [estimatedCost, setEstimatedCost] = useState(
    preloadChatData?.tokenUsage,
  );
  const [persisted, setPersisted] = useState(!!preloadChatData);
  const [deltaMessage, setDeltaMessage] = useState({});
  const composerState = useChatComposerCharactersByMessageLimits({
    attachmentRegistry,
    defaultEdittingIndex,
    draftContentEntry,
    messages,
    preloadChatData,
  });
  const [state6, setState6] = useState(new Set());
  const [flag8, setFlag8] = useState(false);
  const [flag9, setFlag9] = useState(false);
  const isMissing = !!content && flag9;
  const [openEditorClicked, setOpenEditorClicked] = useOpenEditorClicked(false);
  const [flag10, setFlag10] = useState(false);
  const [model, setModel] = useState(false);
  const [syncSettingsEnabledMap] = useSyncSettingsEnabledMap({});
  const [inputQueue, setInputQueue] = useState([]);
  const [showEstimatedCost] = useShowEstimatedCost2(false);
  const [flag11, setFlag11] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [pinArtifacts, setPinArtifacts] = usePinArtifacts(true);
  const [results, setResults] = useState([]);
  const canUseTemporaryChats = isChatFeatureEnabled(
    "allowTemporaryChats",
    chatFeatures,
  );
  const [isTemporaryChat, setIsTemporaryChat] = useState(
    () =>
      canUseTemporaryChats &&
      !preloadChatData &&
      chatModel.fallbackCharacter?.temporaryChatByDefault === true,
  );
  const sidePanel = useChatComposerClosePanel({
    edittingIndex: composerState.edittingIndex,
    onCloseDesktopSidebar,
    sidebarOpen,
    sidebarWidth,
  });
  const {
    selectedArtifact,
    showNextLatestArtifact,
    artifactsGroupsMap,
    artifactVersions,
    selectArtifact,
  } = useArtifactSelection({
    messages,
    selectedArtifactID:
      sidePanel.activePanel?.type === "artifacts"
        ? sidePanel.activePanel.id
        : null,
    autoOpenEnabled:
      pinArtifacts &&
      (!sidePanel.activePanel || sidePanel.activePanel.type === "artifacts"),
    onSelect: sidePanel.openArtifact,
    onClose: sidePanel.closePanel,
  });
  const chatUploadsRef = useRef(
    new ChatUploads({
      chatID,
    }),
  );
  const { allPlugins } = useAvailablePlugins({
    preloadedInstalledPlugins: preloadUserData?.installedPlugins,
  });
  const [pluginOAuthTokens, setPluginOAuthTokens] = usePluginOAuthTokens({});
  const [plugin, setPlugin] = useState(null);
  const [character, setCharacter] = useState(() => {
    const inlineCharacterInfoID =
      preloadChatData?.messages?.[preloadChatData?.messages?.length - 1]
        ?.inlineCharacterInfo?.id;
    return (
      (inlineCharacterInfoID &&
        chatModel.findCharacterByID(inlineCharacterInfoID)) ||
      null
    );
  });
  const [titleGenerationSettings] = useTitleGenerationSettings({
    prompt: chatTitlePrompt,
    model: "",
  });
  const [sideChatSettings, setSideChatSettings] = useSideChatSettings({
    model: "",
  });
  const [activeThinkingOptions, setActiveThinkingOptions] =
    useState(thinkingOptions);
  const [enableBackgroundMode, setEnableBackgroundMode] =
    useEnableBackgroundMode(false);
  const [enableKB, setEnableKB] = useEnableKB(false);
  const [memorySettings] = useMemorySettings(DEFAULT_MEMORY_SETTINGS);
  const { getLatestUserMemories, getMemoriesByEntity } = useUserMemories();
  const [contentWidth] = useContentWidth3(DEFAULT_CONTENT_WIDTH);
  const [customNumberMessagesToLoad] = useCustomNumberMessagesToLoad2(
    DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD,
  );
  const [isOpen5, setIsOpen5] = useState(null);
  const [response, setResponse] = useState(null);
  const id = useRef(new Set());
  const [queueDelaySeconds] = useQueueDelaySeconds(DEFAULT_QUEUE_DELAY_SECONDS);
  const [items3, setItems] = useState([]);
  const { mcpConnections, getClientSideMCPClient } = useMcpClients();
  const [hiddenInputActions, setHiddenInputActions] = useHiddenInputActions(
    DEFAULT_HIDDEN_INPUT_ACTIONS,
  );
  const [flag12, setFlag12] = useState(false);
  const { renderShortcut } = useShortcutRenderer();
  const [selectMode, setSelectMode] = useState(false);
  const [selectedMessageUUIDs, setSelectedMessageUUIDs] = useState(new Set());
  const showOpenInCodePen = useMemo(
    () => isChatFeatureEnabled("openInCodePen", chatFeatures),
    [chatFeatures],
  );
  const isChatFeatureEnabledResult = isChatFeatureEnabled(
    "showMultiResponseInfo",
    chatFeatures,
  );
  const canSelectMessages =
    chatFeatures?.actionButtons !== false &&
    isChatFeatureEnabled("actionButtons.select-mode", chatFeatures);
  const numberOfMessagesToLoad = parseInt(customNumberMessagesToLoad);
  const [isOpen6, setIsOpen6] = useState(false);
  const [state10, setState10] = useState(null);
  const [enableFloatingToolbar] = useEnableFloatingToolbar2(true);
  const [state11, setState11] = useState(null);
  const [isOpen7, setIsOpen7] = useState(false);
  const [snapshotID, setSnapshotID] = useState(null);
  const draftActions = useChatComposerHandleMessageContentUpdate({
    chatController,
    chatFeatures,
    edittingIndex: composerState.edittingIndex,
    fallbackCharacter: chatModel.fallbackCharacter,
    flag10,
    getMemoriesByEntity,
    isTemporaryChat,
    memorySettings,
    persisted,
    setContent,
    setDraftContent,
    state: draftKey,
    draftAttachments: composerState.draftAttachments,
  });
  const outputSettingsMenuRef = useRef();
  const divRef = useRef();
  const chatMessagesScrollerRef = useRef();
  const _ViewlSRef = useRef();
  const ref5 = useRef();
  const divRef4 = useRef();
  const buttonRef = useRef();
  const buttonRef2 = useRef();
  useClickOutside(outputSettingsMenuRef, () => composerState.setFlag3(false));
  useClickOutside(divRef, (event) => {
    if (!buttonRef2.current?.contains(event.target)) {
      composerState.setFlag4(false);
    }
  });
  useClickOutside(divRef4, (event) => {
    if (!buttonRef.current?.contains(event.target)) {
      composerState.setFlag6(false);
    }
  });
  const {
    scrollChatTo,
    scrollChatInstantly,
    scrollToFirstResponse,
    scrollChatThrottled,
    applyModelDefaults,
  } = useChatScroll({
    getModelDefaults: chatModel.getModelDefaults,
    getInitialChatParams: chatModel.getInitialChatParams,
    chatMessagesScrollerRef,
    isNewChat,
    setModelParameters,
    setActiveThinkingOptions,
    setIsStreaming,
    setActiveSystemMessage,
  });
  const composerInput = useChatComposerIsDragActive({
    ...composerState,
    applyModelDefaults,
    canUseTemporaryChats,
    chatFeatures,
    closePanel: sidePanel.closePanel,
    ...chatModel,
    messages,
    persisted,
    setIsTemporaryChat,
  });
  return {
    _ViewlSRef,
    allPlugins,
    artifactVersions,
    artifactsGroupsMap,
    attachmentRegistry,
    buttonRef,
    buttonRef2,
    persistMessages,
    scrollChatTo,
    scrollChatInstantly,
    scrollToFirstResponse,
    scrollChatThrottled,
    setSideChatSettings,
    canUseTemporaryChats,
    character,
    composerState,
    chatTitle,
    sidePanel,
    content,
    contentWidth3: contentWidth,
    deltaMessage,
    divRef: outputSettingsMenuRef,
    divRef2: divRef,
    chatMessagesScrollerRef,
    divRef4,
    enableBackgroundMode,
    enableFloatingToolbar2: enableFloatingToolbar,
    enableKB,
    estimatedCost,
    chatModel,
    flag,
    flag10,
    flag11,
    flag12,
    flag2,
    flag8,
    getClientSideMCPClient,
    getLatestUserMemories,
    draftActions,
    hiddenInputActions,
    id,
    inputQueue,
    numberOfMessagesToLoad,
    isChatFeatureEnabledResult,
    composerInput,
    isMissing3: isMissing,
    isNewChat,
    isOpen4: isOpen,
    isOpen5,
    isOpen6,
    isOpen7,
    isTemporaryChat,
    items3,
    canSelectMessages,
    mcpConnections,
    messages,
    model,
    modelParameters,
    openEditorClicked,
    persisted,
    pinArtifacts,
    plugin,
    pluginOAuthTokens,
    queueDelaySeconds,
    ref: onUnauthorizedRef,
    chatUploadsRef,
    ref5,
    renderShortcut,
    response,
    results,
    selectArtifact,
    selectMode,
    selectedArtifact,
    selectedMessageUUIDs,
    setAttachmentRegistry,
    setCharacter,
    setChatTitle,
    setContent,
    setDeltaMessage,
    setEnableBackgroundMode,
    setEnableKB,
    setEstimatedCost,
    setFlag,
    setFlag10,
    setFlag11,
    setFlag12,
    setFlag2,
    setFlag8,
    setFlag9,
    setHiddenInputActions,
    setInputQueue,
    setIsOpen4: setIsOpen,
    setIsOpen5,
    setIsOpen6,
    setIsOpen7,
    setIsTemporaryChat,
    setItems3: setItems,
    setMessages,
    setModel,
    setModelParameters,
    setOpenEditorClicked,
    setPersisted,
    setPinArtifacts,
    setPlugin,
    setPluginOAuthTokens,
    setResponse,
    setResults,
    setSelectMode,
    setSelectedMessageUUIDs,
    setSnapshotID,
    setState: setDraftKey,
    setState10,
    setState11,
    setState2: setState,
    setState6,
    setActiveThinkingOptions,
    setIsStreaming,
    setActiveSystemMessage,
    showEstimatedCost2: showEstimatedCost,
    showNextLatestArtifact,
    showOpenInCodePen,
    snapshotID,
    state10,
    state11,
    state2,
    state6,
    activeThinkingOptions,
    isStreaming,
    syncSettingsEnabledMap,
    activeSystemMessage,
    titleGenerationSettings,
    sideChatSettings,
  };
}
