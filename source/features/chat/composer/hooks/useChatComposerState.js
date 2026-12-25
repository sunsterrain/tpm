import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { getTextOrContent } from "../../generation/mergeIntoMessageField.js";
import { ChatUploads } from "../ChatUploads.js";
import { useShortcutRenderer } from "../../useShortcutRenderer.js";
import { useEnableBackgroundMode } from "../../../models/modelPreferences.js";
import { useMemorySettings } from "../../../agents/agentPreferences.js";
import { usePinArtifacts, useEnableFloatingToolbar } from "../../../canvas/canvasPreferences.js";
import { useContentWidth } from "../../../settings/appearancePreferences.js";
import { useSyncSettingsEnabledMap } from "../../../backup/syncPreferences.js";
import {
  useDraftContent,
  useOpenEditorClicked,
  useTitleGenerationSettings,
  useSideChatSettings,
  useEnableKB,
  useQueueDelaySeconds,
  useHiddenInputActions,
  useShowEstimatedCost,
  useCustomNumberMessagesToLoad,
} from "../../chatPreferences.js";
import { usePluginOAuthTokens } from "../../../plugins/pluginPreferences.js";
import { getMessageText } from "../../conversation/messageText.js";
import { chatTitlePrompt } from "../../generation/prompts.js";
import { DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD } from "../../history/chatList.js";
import { DEFAULT_QUEUE_DELAY_SECONDS } from "../../generation/requestPreparation.js";
import { isChatFeatureEnabled } from "../../chatFeatures.js";
import { DEFAULT_HIDDEN_COMPOSER_ACTIONS } from "../../chatActions.jsx";
import { useChatModel } from "./useChatModel.js";
import { useDraftAttachments } from "./useDraftAttachments.js";
import { useOutputSettings } from "./useOutputSettings.js";
import { useComposerPreferences } from "./useComposerPreferences.js";
import { useSidePanel } from "./useSidePanel.js";
import { useArtifactSelection } from "../actions/useArtifactSelection.js";
import { useAvailablePlugins } from "../../../agents/SkillArchiveUtilities.js";
import { DEFAULT_MEMORY_SETTINGS } from "../../../agents/MemoryCommandRuntime.js";
import { useUserMemories } from "../../../../services/sync/useUserMemories.js";
import { DEFAULT_CONTENT_WIDTH } from "../../../../shared/constants/ApplicationConstants.js";
import { useMcpClients } from "../../../plugins/OAuthClient.js";
import { useDraftActions } from "./useDraftActions.js";
import { useClickOutside } from "../../../../shared/hooks/InteractionHooks.js";
import { useChatScroll } from "./useChatScroll.js";
import { useComposerInput } from "./useComposerInput.js";

export function useChatComposerState({
  allowChangeModel,
  chatController,
  chatFeatures,
  chatID,
  defaultEditingIndex,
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
  const [isAppDialogOpen, setIsAppDialogOpen] = useState(false);
  const [pluginInputRequest, setPluginInputRequest] = useState(null);
  const [isHeaderBusy, setIsHeaderBusy] = useState(false);
  const persistMessages = useCallback(
    (nextMessages) => {
      chatController.saveMessages(nextMessages);
    },
    [chatController],
  );
  const isNewChat = messages.length === 0;
  const [content, setContent] = useState(
    getTextOrContent(draftContentEntry) ||
      (defaultEditingIndex > -1 && getMessageText(messages[defaultEditingIndex]?.content)) ||
      "",
  );
  const chatModel = useChatModel({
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
  const { streaming, systemMessage, thinkingOptions, ...initialModelParameters } =
    chatModel.getInitialChatParams({
      model: chatModel.fallbackModel,
      character: chatModel.fallbackCharacter,
    });
  const [modelParameters, setModelParameters] = useState(initialModelParameters);
  const [isStreaming, setIsStreaming] = useState(streaming);
  const [activeSystemMessage, setActiveSystemMessage] = useState(systemMessage);
  const [estimatedCost, setEstimatedCost] = useState(preloadChatData?.tokenUsage);
  const [persisted, setPersisted] = useState(!!preloadChatData);
  const [deltaMessage, setDeltaMessage] = useState({});
  const composerState = {
    ...useComposerPreferences({ defaultEditingIndex }),
    ...useOutputSettings(preloadChatData?.chatParams),
    ...useDraftAttachments({
      attachmentRegistry,
      defaultEditingIndex,
      draftContentEntry,
      messages,
    }),
  };
  const [failedUploads, setFailedUploads] = useState(new Set());
  const [isTextInputFocused, setIsTextInputFocused] = useState(false);
  const [isInputMultiline, setIsInputMultiline] = useState(false);
  const shouldShowDraftEditorButton = !!content && isInputMultiline;
  const [openEditorClicked, setOpenEditorClicked] = useOpenEditorClicked(false);
  const [viewedCharacter, setViewedCharacter] = useState(false);
  const [modelInfoDialogModel, setModelInfoDialogModel] = useState(false);
  const [syncSettingsEnabledMap] = useSyncSettingsEnabledMap({});
  const [inputQueue, setInputQueue] = useState([]);
  const [showEstimatedCost] = useShowEstimatedCost(false);
  const [isMessageSplitEnabled, setIsMessageSplitEnabled] = useState(true);
  const [isChatLimitsDialogOpen, setIsChatLimitsDialogOpen] = useState(false);
  const [pinArtifacts, setPinArtifacts] = usePinArtifacts(true);
  const [contextResults, setContextResults] = useState([]);
  const canUseTemporaryChats = isChatFeatureEnabled("allowTemporaryChats", chatFeatures);
  const [isTemporaryChat, setIsTemporaryChat] = useState(
    () =>
      canUseTemporaryChats &&
      !preloadChatData &&
      chatModel.fallbackCharacter?.temporaryChatByDefault === true,
  );
  const sidePanel = useSidePanel({
    editingIndex: composerState.editingIndex,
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
      sidePanel.activePanel?.type === "artifacts" ? sidePanel.activePanel.id : null,
    autoOpenEnabled:
      pinArtifacts && (!sidePanel.activePanel || sidePanel.activePanel.type === "artifacts"),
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
  const [pluginNeedingSignIn, setPluginNeedingSignIn] = useState(null);
  const [character, setCharacter] = useState(() => {
    const inlineCharacterInfoID =
      preloadChatData?.messages?.[preloadChatData?.messages?.length - 1]?.inlineCharacterInfo?.id;
    return (inlineCharacterInfoID && chatModel.findCharacterByID(inlineCharacterInfoID)) || null;
  });
  const [titleGenerationSettings] = useTitleGenerationSettings({
    prompt: chatTitlePrompt,
    model: "",
  });
  const [sideChatSettings, setSideChatSettings] = useSideChatSettings({
    model: "",
  });
  const [activeThinkingOptions, setActiveThinkingOptions] = useState(thinkingOptions);
  const [enableBackgroundMode, setEnableBackgroundMode] = useEnableBackgroundMode(false);
  const [enableKB, setEnableKB] = useEnableKB(false);
  const [memorySettings] = useMemorySettings(DEFAULT_MEMORY_SETTINGS);
  const { getLatestUserMemories, getMemoriesByEntity } = useUserMemories();
  const [contentWidth] = useContentWidth(DEFAULT_CONTENT_WIDTH);
  const [customNumberMessagesToLoad] = useCustomNumberMessagesToLoad(
    DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD,
  );
  const [openedToolCall, setOpenedToolCall] = useState(null);
  const [responseInfo, setResponseInfo] = useState(null);
  const generatorCleanupsRef = useRef(new Set());
  const [queueDelaySeconds] = useQueueDelaySeconds(DEFAULT_QUEUE_DELAY_SECONDS);
  const [sideChats, setSideChats] = useState([]);
  const { mcpConnections, getClientSideMCPClient } = useMcpClients();
  const [hiddenInputActions, setHiddenInputActions] = useHiddenInputActions(
    DEFAULT_HIDDEN_COMPOSER_ACTIONS,
  );
  const [isVoiceInputOpen, setIsVoiceInputOpen] = useState(false);
  const { renderShortcut } = useShortcutRenderer();
  const [selectMode, setSelectMode] = useState(false);
  const [selectedMessageUUIDs, setSelectedMessageUUIDs] = useState(new Set());
  const showOpenInCodePen = useMemo(
    () => isChatFeatureEnabled("openInCodePen", chatFeatures),
    [chatFeatures],
  );
  const canShowMultiResponseInfo = isChatFeatureEnabled("showMultiResponseInfo", chatFeatures);
  const canSelectMessages =
    chatFeatures?.actionButtons !== false &&
    isChatFeatureEnabled("actionButtons.select-mode", chatFeatures);
  const numberOfMessagesToLoad = parseInt(customNumberMessagesToLoad);
  const [isPromptPreviewOpen, setIsPromptPreviewOpen] = useState(false);
  const [selectedPrompt, setSelectedPrompt] = useState(null);
  const [enableFloatingToolbar] = useEnableFloatingToolbar(true);
  const [agentError, setAgentError] = useState(null);
  const [isChatSnapshotViewerDialogOpen, setIsChatSnapshotViewerDialogOpen] = useState(false);
  const [snapshotID, setSnapshotID] = useState(null);
  const draftActions = useDraftActions({
    chatController,
    chatFeatures,
    editingIndex: composerState.editingIndex,
    fallbackCharacter: chatModel.fallbackCharacter,
    viewedCharacter,
    getMemoriesByEntity,
    isTemporaryChat,
    memorySettings,
    persisted,
    setContent,
    setDraftContent,
    draftKey,
    draftAttachments: composerState.draftAttachments,
  });
  const outputSettingsMenuRef = useRef();
  const characterListRef = useRef();
  const chatMessagesScrollerRef = useRef();
  const messageHistoryRef = useRef();
  const uploadDocumentButtonRef = useRef();
  const promptLibraryRef = useRef();
  const promptLibraryButtonRef = useRef();
  const characterListButtonRef = useRef();
  useClickOutside(outputSettingsMenuRef, () => composerState.setIsOutputSettingsOpen(false));
  useClickOutside(characterListRef, (event) => {
    if (!characterListButtonRef.current?.contains(event.target)) {
      composerState.setIsCharacterListOpen(false);
    }
  });
  useClickOutside(promptLibraryRef, (event) => {
    if (!promptLibraryButtonRef.current?.contains(event.target)) {
      composerState.setIsPromptLibraryOpen(false);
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
  const composerInput = useComposerInput({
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
    messageHistoryRef,
    allPlugins,
    artifactVersions,
    artifactsGroupsMap,
    attachmentRegistry,
    promptLibraryButtonRef,
    characterListButtonRef,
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
    contentWidth,
    deltaMessage,
    outputSettingsMenuRef,
    characterListRef,
    chatMessagesScrollerRef,
    promptLibraryRef,
    enableBackgroundMode,
    enableFloatingToolbar,
    enableKB,
    estimatedCost,
    chatModel,
    isAppDialogOpen,
    viewedCharacter,
    isMessageSplitEnabled,
    isVoiceInputOpen,
    isHeaderBusy,
    isTextInputFocused,
    getClientSideMCPClient,
    getLatestUserMemories,
    draftActions,
    hiddenInputActions,
    generatorCleanupsRef,
    inputQueue,
    numberOfMessagesToLoad,
    canShowMultiResponseInfo,
    composerInput,
    shouldShowDraftEditorButton,
    isNewChat,
    isChatLimitsDialogOpen,
    openedToolCall,
    isPromptPreviewOpen,
    isChatSnapshotViewerDialogOpen,
    isTemporaryChat,
    sideChats,
    canSelectMessages,
    mcpConnections,
    messages,
    modelInfoDialogModel,
    modelParameters,
    openEditorClicked,
    persisted,
    pinArtifacts,
    pluginNeedingSignIn,
    pluginOAuthTokens,
    queueDelaySeconds,
    onUnauthorizedRef,
    chatUploadsRef,
    uploadDocumentButtonRef,
    renderShortcut,
    responseInfo,
    contextResults,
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
    setIsAppDialogOpen,
    setViewedCharacter,
    setIsMessageSplitEnabled,
    setIsVoiceInputOpen,
    setIsHeaderBusy,
    setIsTextInputFocused,
    setIsInputMultiline,
    setHiddenInputActions,
    setInputQueue,
    setIsChatLimitsDialogOpen,
    setOpenedToolCall,
    setIsPromptPreviewOpen,
    setIsChatSnapshotViewerDialogOpen,
    setIsTemporaryChat,
    setSideChats,
    setMessages,
    setModelInfoDialogModel,
    setModelParameters,
    setOpenEditorClicked,
    setPersisted,
    setPinArtifacts,
    setPluginNeedingSignIn,
    setPluginOAuthTokens,
    setResponseInfo,
    setContextResults,
    setSelectMode,
    setSelectedMessageUUIDs,
    setSnapshotID,
    setDraftKey,
    setSelectedPrompt,
    setAgentError,
    setPluginInputRequest,
    setFailedUploads,
    setActiveThinkingOptions,
    setIsStreaming,
    setActiveSystemMessage,
    showEstimatedCost,
    showNextLatestArtifact,
    showOpenInCodePen,
    snapshotID,
    selectedPrompt,
    agentError,
    pluginInputRequest,
    failedUploads,
    activeThinkingOptions,
    isStreaming,
    syncSettingsEnabledMap,
    activeSystemMessage,
    titleGenerationSettings,
    sideChatSettings,
  };
}
