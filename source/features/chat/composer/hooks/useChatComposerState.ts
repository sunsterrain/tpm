import type { MessageHistoryHandle } from "../../conversation/useMessageScrolling.ts";
import type { LoadedChat } from "../chatPage.ts";
import type {
  Agent,
  Attachment,
  Chat,
  Message,
  MessagesUpdate,
  Plugin,
  Prompt,
  SideChat,
} from "../../../../shared/types";
import { type ChatFeatures, isChatFeatureEnabled } from "../../chatFeatures.ts";
import type { ChatController } from "../../generation/ChatController.ts";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { getTextOrContent } from "../../generation/mergeIntoMessageField.ts";
import { ChatUploads } from "../ChatUploads.ts";
import { useShortcutRenderer } from "../../useShortcutRenderer.ts";
import { useEnableBackgroundMode } from "../../../models/modelPreferences.ts";
import { useMemorySettings } from "../../../agents/agentPreferences.ts";
import { usePinArtifacts, useEnableFloatingToolbar } from "../../../canvas/canvasPreferences.ts";
import { useContentWidth } from "../../../settings/appearancePreferences.ts";
import { useSyncSettingsEnabledMap } from "../../../backup/syncPreferences.ts";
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
} from "../../chatPreferences.ts";
import { usePluginOAuthTokens } from "../../../plugins/pluginPreferences.ts";
import { getMessageText } from "../../conversation/messageText.ts";
import { chatTitlePrompt } from "../../generation/prompts.ts";
import { DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD } from "../../history/chatList.ts";
import { DEFAULT_QUEUE_DELAY_SECONDS } from "../../generation/requestPreparation.ts";
import { DEFAULT_HIDDEN_COMPOSER_ACTIONS } from "../../chatActions.tsx";
import { useChatModel } from "./useChatModel.ts";
import { useDraftAttachments } from "./useDraftAttachments.ts";
import { useOutputSettings } from "./useOutputSettings.ts";
import { useComposerPreferences } from "./useComposerPreferences.ts";
import { useComposerDialogs } from "./useComposerDialogs.ts";
import { useSidePanel } from "./useSidePanel.ts";
import { useArtifactSelection } from "../actions/useArtifactSelection.ts";
import { useAvailablePlugins } from "../../../agents/SkillArchiveUtilities.ts";
import { DEFAULT_MEMORY_SETTINGS } from "../../../agents/MemoryCommandRuntime.ts";
import { useUserMemories } from "../../../../services/sync/useUserMemories.ts";
import { DEFAULT_CONTENT_WIDTH } from "../../../../shared/constants/ApplicationConstants.ts";
import { useMcpClients } from "../../../plugins/OAuthClient.ts";
import { useDraftActions } from "./useDraftActions.ts";
import { useClickOutside } from "../../../../shared/hooks/InteractionHooks.ts";
import { useChatScroll } from "./useChatScroll.ts";
import { useComposerInput } from "./useComposerInput.ts";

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
}: {
  allowChangeModel: boolean;
  chatController: ChatController;
  chatFeatures: ChatFeatures;
  chatID: string;
  defaultEditingIndex: number;
  defaultSelectedCharacter: boolean;
  initialChatSystemMessage: string;
  onCloseDesktopSidebar: () => void;
  onUnauthorized: (() => void) | null;
  orgDefaultModel: any;
  preloadChatData: Chat | null;
  preloadUserData: LoadedChat["preloadUserData"];
  sidebarOpen: boolean;
  sidebarWidth: number;
  systemCharacters: Agent[];
}) {
  const onUnauthorizedRef = useRef(onUnauthorized);
  useEffect(() => {
    onUnauthorizedRef.current = onUnauthorized;
  }, [onUnauthorized]);
  const [draftContent, setDraftContent] = useDraftContent({});
  const initialDraftKey = preloadChatData ? chatID : "GLOBAL_NEW_CHAT_DRAFT_ID";
  const [draftKey, setDraftKey] = useState(initialDraftKey);
  const draftContentEntry = draftContent?.[draftKey];
  const [messages, setMessages] = useState<Message[]>(preloadChatData?.messages || []);
  const [attachmentRegistry, setAttachmentRegistry] = useState<Record<string, Attachment>>(
    preloadChatData?.attachmentRegistry || {},
  );
  const [chatTitle, setChatTitle] = useState(preloadChatData?.chatTitle || "");
  const [pluginInputRequest, setPluginInputRequest] = useState<any>(null);
  const [isHeaderBusy, setIsHeaderBusy] = useState(false);
  const persistMessages = useCallback(
    (nextMessages: MessagesUpdate) => {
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
  const [deltaMessage, setDeltaMessage] = useState<Record<string, any>>({});
  const dialogs = useComposerDialogs({
    initiallyOpen: {
      outputSettings: (preloadChatData?.chatParams as any)?.showOutputSettings || "",
    },
  });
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
  const [failedUploads, setFailedUploads] = useState(new Set<any>());
  const [isTextInputFocused, setIsTextInputFocused] = useState(false);
  const [isInputMultiline, setIsInputMultiline] = useState(false);
  const shouldShowDraftEditorButton = !!content && isInputMultiline;
  const [openEditorClicked, setOpenEditorClicked] = useOpenEditorClicked(false);
  const [viewedCharacter, setViewedCharacter] = useState<Agent | null | false>(false);
  const [modelInfoDialogModel, setModelInfoDialogModel] = useState<string | null | false>(false);
  const [syncSettingsEnabledMap] = useSyncSettingsEnabledMap({});
  const [inputQueue, setInputQueue] = useState<any[]>([]);
  const [showEstimatedCost] = useShowEstimatedCost(false);
  const [isMessageSplitEnabled, setIsMessageSplitEnabled] = useState(true);
  const [pinArtifacts, setPinArtifacts] = usePinArtifacts(true);
  const [contextResults, setContextResults] = useState<any[]>([]);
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
  const [pluginNeedingSignIn, setPluginNeedingSignIn] = useState<Plugin | null>(null);
  const [character, setCharacter] = useState<Agent | null>(() => {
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
  const [openedToolCall, setOpenedToolCall] = useState<any>(null);
  const [responseInfo, setResponseInfo] = useState<any>(null);
  const generatorCleanupsRef = useRef(new Set<() => void>());
  const [queueDelaySeconds] = useQueueDelaySeconds(DEFAULT_QUEUE_DELAY_SECONDS);
  const [sideChats, setSideChats] = useState<SideChat[]>([]);
  const { mcpConnections, getClientSideMCPClient } = useMcpClients();
  const [hiddenInputActions, setHiddenInputActions] = useHiddenInputActions(
    DEFAULT_HIDDEN_COMPOSER_ACTIONS,
  );
  const { renderShortcut } = useShortcutRenderer();
  const [selectMode, setSelectMode] = useState(false);
  const [selectedMessageUUIDs, setSelectedMessageUUIDs] = useState(new Set<string>());
  const showOpenInCodePen = useMemo(
    () => isChatFeatureEnabled("openInCodePen", chatFeatures),
    [chatFeatures],
  );
  const canShowMultiResponseInfo = isChatFeatureEnabled("showMultiResponseInfo", chatFeatures);
  const canSelectMessages =
    chatFeatures?.actionButtons !== false &&
    isChatFeatureEnabled("actionButtons.select-mode", chatFeatures);
  const numberOfMessagesToLoad = parseInt(customNumberMessagesToLoad);
  const [selectedPrompt, setSelectedPrompt] = useState<Prompt | null>(null);
  const [enableFloatingToolbar] = useEnableFloatingToolbar(true);
  const [agentError, setAgentError] = useState<any>(null);
  const [snapshotID, setSnapshotID] = useState<string | null>(null);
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
  const outputSettingsMenuRef = useRef<HTMLDivElement>(null);
  const characterListRef = useRef<HTMLDivElement>(null);
  const chatMessagesScrollerRef = useRef<HTMLDivElement>(null);
  const messageHistoryRef = useRef<MessageHistoryHandle>(null);
  const uploadDocumentButtonRef = useRef<HTMLButtonElement>(null);
  const promptLibraryRef = useRef<HTMLDivElement>(null);
  const promptLibraryButtonRef = useRef<HTMLButtonElement>(null);
  const characterListButtonRef = useRef<HTMLButtonElement>(null);
  useClickOutside(outputSettingsMenuRef, () => composerState.setIsOutputSettingsOpen(false));
  useClickOutside(characterListRef, (event) => {
    if (!characterListButtonRef.current?.contains(event.target as Node)) {
      dialogs.agentList.setOpen(false);
    }
  });
  useClickOutside(promptLibraryRef, (event) => {
    if (!promptLibraryButtonRef.current?.contains(event.target as Node)) {
      dialogs.promptLibrary.setOpen(false);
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
    dialogs,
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
    viewedCharacter,
    isMessageSplitEnabled,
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
    openedToolCall,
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
    setViewedCharacter,
    setIsMessageSplitEnabled,
    setIsHeaderBusy,
    setIsTextInputFocused,
    setIsInputMultiline,
    setHiddenInputActions,
    setInputQueue,
    setOpenedToolCall,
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
