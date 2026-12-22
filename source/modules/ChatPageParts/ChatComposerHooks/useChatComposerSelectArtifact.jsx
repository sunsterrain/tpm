import * as React from "react";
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
  replaceFirstTextPart,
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
import { chatComposerHandler } from "../ChatComposerHandlers/chatComposerHandler.jsx";
import { SkillArchiveUtilities } from "../../agents/SkillArchiveUtilities.jsx";
import { DEFAULT_MEMORY_SETTINGS } from "../../agents/MemoryCommandRuntime.jsx";
import { useUserMemories } from "../../Session.jsx";
import { DEFAULT_CONTENT_WIDTH } from "../../state/ApplicationConstants.jsx";
import { OAuthClient } from "../../plugins/OAuthClient.jsx";
import { useChatComposerHandleMessageContentUpdate } from "./useChatComposerHandleMessageContentUpdate.jsx";
import { useClickOutside } from "../../ui/InteractionHooks.jsx";
import { useChatComposerPart3 } from "./useChatComposerPart3.jsx";
import { useChatComposerIsDragActive } from "./useChatComposerIsDragActive.jsx";
import { MountEffectHook } from "../../ui/MountEffectHook.jsx";
import { chatComposerMountEffect } from "../ChatComposerHandlers/chatComposerMountEffect.jsx";
import { useChatComposerMaxLength } from "./useChatComposerMaxLength.jsx";
import { useChatComposerPart5 } from "./useChatComposerPart5.jsx";
import { useChatComposerPart2 } from "./useChatComposerPart2.jsx";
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
  let ref = React.useRef(onUnauthorized);
  React.useEffect(() => {
    ref.current = onUnauthorized;
  }, [onUnauthorized]);
  let [draftContent, setDraftContent] = useDraftContent({});
  let text3 = preloadChatData ? chatID : "GLOBAL_NEW_CHAT_DRAFT_ID";
  let [state, setState] = React.useState(text3);
  let draftContentEntry = draftContent?.[state];
  let [messages, setMessages] = React.useState(preloadChatData?.messages || []);
  let [attachmentRegistry, setAttachmentRegistry] = React.useState(
    preloadChatData?.attachmentRegistry || {},
  );
  let [chatTitle, setChatTitle] = React.useState(
    preloadChatData?.chatTitle || "",
  );
  let [flag, setFlag] = React.useState(false);
  let [state2, setState2] = React.useState(null);
  let [flag2, setFlag2] = React.useState(false);
  let callback = React.useCallback(
    (value6) => {
      chatController.saveMessages(value6);
    },
    [chatController],
  );
  let isNewChat = messages.length === 0;
  let [content, setContent] = React.useState(
    getTextOrContent(draftContentEntry) ||
      (defaultEdittingIndex > -1 &&
        getMessageText(messages[defaultEdittingIndex]?.content)) ||
      "",
  );
  const fallbackCharacterResult = useChatComposerFallbackCharacter({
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
  let {
    streaming: streaming2,
    systemMessage,
    thinkingOptions: thinkingOptions2,
    ...value9
  } = fallbackCharacterResult.callback4({
    model: fallbackCharacterResult.fallbackModel,
    character: fallbackCharacterResult.fallbackCharacter,
  });
  let [modelParameters, setModelParameters] = React.useState(value9);
  let [streaming3, setStreaming3] = React.useState(streaming2);
  let [systemMessage2, setSystemMessage2] = React.useState(systemMessage);
  let [estimatedCost, setEstimatedCost] = React.useState(
    preloadChatData?.tokenUsage,
  );
  let [persisted, setPersisted] = React.useState(!!preloadChatData);
  let [deltaMessage, setDeltaMessage] = React.useState({});
  const charactersByMessageLimitsResult =
    useChatComposerCharactersByMessageLimits({
      attachmentRegistry,
      defaultEdittingIndex,
      draftContentEntry,
      messages,
      preloadChatData,
    });
  let [state6, setState6] = React.useState(new Set());
  let [flag8, setFlag8] = React.useState(false);
  let [flag9, setFlag9] = React.useState(false);
  let isMissing3 = !!content && flag9;
  let [openEditorClicked, setOpenEditorClicked] = useOpenEditorClicked(false);
  let [flag10, setFlag10] = React.useState(false);
  let [model, setModel] = React.useState(false);
  let [syncSettingsEnabledMap] = useSyncSettingsEnabledMap({});
  let [inputQueue, setInputQueue] = React.useState([]);
  let [showEstimatedCost2] = useShowEstimatedCost2(false);
  let [flag11, setFlag11] = React.useState(true);
  let [isOpen4, setIsOpen4] = React.useState(false);
  let [pinArtifacts, setPinArtifacts] = usePinArtifacts(true);
  let [results, setResults] = React.useState([]);
  let canUseTemporaryChats = isChatFeatureEnabled(
    "allowTemporaryChats",
    chatFeatures,
  );
  let [isTemporaryChat, setIsTemporaryChat] = React.useState(
    () =>
      canUseTemporaryChats &&
      !preloadChatData &&
      fallbackCharacterResult.fallbackCharacter?.temporaryChatByDefault ===
        true,
  );
  const closePanelResult = useChatComposerClosePanel({
    edittingIndex: charactersByMessageLimitsResult.edittingIndex,
    onCloseDesktopSidebar,
    sidebarOpen,
    sidebarWidth,
  });
  let {
    selectedArtifact,
    showNextLatestArtifact,
    artifactsGroupsMap,
    artifactVersions,
    selectArtifact,
  } = ((...args) => chatComposerHandler(...args))({
    messages,
    selectedArtifactID:
      closePanelResult.activePanel?.type === "artifacts"
        ? closePanelResult.activePanel.id
        : null,
    autoOpenEnabled:
      pinArtifacts &&
      (!closePanelResult.activePanel ||
        closePanelResult.activePanel.type === "artifacts"),
    onSelect: closePanelResult.value13,
    onClose: closePanelResult.closePanel,
  });
  let ref4 = React.useRef(
    new ChatUploads({
      chatID,
    }),
  );
  let { allPlugins } = SkillArchiveUtilities({
    preloadedInstalledPlugins: preloadUserData?.installedPlugins,
  });
  let [pluginOAuthTokens, setPluginOAuthTokens] = usePluginOAuthTokens({});
  let [plugin, setPlugin] = React.useState(null);
  let [character, setCharacter] = React.useState(() => {
    let id2 =
      preloadChatData?.messages?.[preloadChatData?.messages?.length - 1]
        ?.inlineCharacterInfo?.id;
    return (id2 && fallbackCharacterResult.findCharacterByID(id2)) || null;
  });
  let [titleGenerationSettings] = useTitleGenerationSettings({
    prompt: chatTitlePrompt,
    model: "",
  });
  let [value19, callback8] = useSideChatSettings({
    model: "",
  });
  let [state9, setState9] = React.useState(thinkingOptions2);
  let [enableBackgroundMode, setEnableBackgroundMode] =
    useEnableBackgroundMode(false);
  let [enableKB, setEnableKB] = useEnableKB(false);
  let [memorySettings] = useMemorySettings(DEFAULT_MEMORY_SETTINGS);
  let { getLatestUserMemories, getMemoriesByEntity } = useUserMemories();
  let [contentWidth3] = useContentWidth3(DEFAULT_CONTENT_WIDTH);
  let [customNumberMessagesToLoad2] = useCustomNumberMessagesToLoad2(
    DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD,
  );
  let [isOpen5, setIsOpen5] = React.useState(null);
  let [response, setResponse] = React.useState(null);
  let id = React.useRef(new Set());
  let [queueDelaySeconds] = useQueueDelaySeconds(DEFAULT_QUEUE_DELAY_SECONDS);
  let [items3, setItems3] = React.useState([]);
  let { mcpConnections, getClientSideMCPClient } = OAuthClient();
  let [hiddenInputActions, setHiddenInputActions] = useHiddenInputActions(
    DEFAULT_HIDDEN_INPUT_ACTIONS,
  );
  let [flag12, setFlag12] = React.useState(false);
  let { renderShortcut } = useShortcutRenderer();
  let [selectMode, setSelectMode] = React.useState(false);
  let [selectedMessageUUIDs, setSelectedMessageUUIDs] = React.useState(
    new Set(),
  );
  let showOpenInCodePen = React.useMemo(
    () => isChatFeatureEnabled("openInCodePen", chatFeatures),
    [chatFeatures],
  );
  let isChatFeatureEnabledResult = isChatFeatureEnabled(
    "showMultiResponseInfo",
    chatFeatures,
  );
  let matches6 =
    chatFeatures?.actionButtons !== false &&
    isChatFeatureEnabled("actionButtons.select-mode", chatFeatures);
  let int = parseInt(customNumberMessagesToLoad2);
  let [isOpen6, setIsOpen6] = React.useState(false);
  let [state10, setState10] = React.useState(null);
  let [enableFloatingToolbar2] = useEnableFloatingToolbar2(true);
  let [state11, setState11] = React.useState(null);
  let [isOpen7, setIsOpen7] = React.useState(false);
  let [snapshotID, setSnapshotID] = React.useState(null);
  const handleMessageContentUpdateResult =
    useChatComposerHandleMessageContentUpdate({
      chatController,
      chatFeatures,
      edittingIndex: charactersByMessageLimitsResult.edittingIndex,
      fallbackCharacter: fallbackCharacterResult.fallbackCharacter,
      flag10,
      getMemoriesByEntity,
      isTemporaryChat,
      memorySettings,
      persisted,
      setContent,
      setDraftContent,
      state,
      state3: charactersByMessageLimitsResult.state3,
    });
  let divRef = React.useRef();
  let divRef2 = React.useRef();
  let divRef3 = React.useRef();
  let _ViewlSRef = React.useRef();
  let ref5 = React.useRef();
  let divRef4 = React.useRef();
  let buttonRef = React.useRef();
  let buttonRef2 = React.useRef();
  useClickOutside(divRef, () =>
    charactersByMessageLimitsResult.setFlag3(false),
  );
  useClickOutside(divRef2, (event) => {
    buttonRef2.current?.contains(event.target) ||
      charactersByMessageLimitsResult.setFlag4(false);
  });
  useClickOutside(divRef4, (event) => {
    buttonRef.current?.contains(event.target) ||
      charactersByMessageLimitsResult.setFlag6(false);
  });
  const { callback10, callback11, callback12, callback13, callback14 } =
    useChatComposerPart3({
      callback3: fallbackCharacterResult.callback3,
      callback4: fallbackCharacterResult.callback4,
      divRef3,
      isNewChat,
      setModelParameters,
      setState9,
      setStreaming3,
      setSystemMessage2,
    });
  const isDragActiveResult = useChatComposerIsDragActive({
    ...charactersByMessageLimitsResult,
    callback14,
    canUseTemporaryChats,
    chatFeatures,
    closePanel: closePanelResult.closePanel,
    ...fallbackCharacterResult,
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
    callback,
    callback10,
    callback11,
    callback12,
    callback13,
    callback8,
    canUseTemporaryChats,
    character,
    charactersByMessageLimitsResult,
    chatTitle,
    closePanelResult,
    content,
    contentWidth3,
    deltaMessage,
    divRef,
    divRef2,
    divRef3,
    divRef4,
    enableBackgroundMode,
    enableFloatingToolbar2,
    enableKB,
    estimatedCost,
    fallbackCharacterResult,
    flag,
    flag10,
    flag11,
    flag12,
    flag2,
    flag8,
    getClientSideMCPClient,
    getLatestUserMemories,
    handleMessageContentUpdateResult,
    hiddenInputActions,
    id,
    inputQueue,
    int,
    isChatFeatureEnabledResult,
    isDragActiveResult,
    isMissing3,
    isNewChat,
    isOpen4,
    isOpen5,
    isOpen6,
    isOpen7,
    isTemporaryChat,
    items3,
    matches6,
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
    ref,
    ref4,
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
    setIsOpen4,
    setIsOpen5,
    setIsOpen6,
    setIsOpen7,
    setIsTemporaryChat,
    setItems3,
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
    setState,
    setState10,
    setState11,
    setState2,
    setState6,
    setState9,
    setStreaming3,
    setSystemMessage2,
    showEstimatedCost2,
    showNextLatestArtifact,
    showOpenInCodePen,
    snapshotID,
    state10,
    state11,
    state2,
    state6,
    state9,
    streaming3,
    syncSettingsEnabledMap,
    systemMessage2,
    titleGenerationSettings,
    value19,
  };
}
