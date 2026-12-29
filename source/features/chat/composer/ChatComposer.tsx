import type { ChatFeatures } from "../chatFeatures.ts";
import type { ChatController } from "../generation/ChatController.ts";
import { useMountEffect } from "../../../shared/hooks/useMountEffect.ts";
import { AttachmentViewerProvider } from "../../attachments/AttachmentAndImageViewer.tsx";
import { useActivePromotion } from "../../marketing/useActivePromotion.ts";
import "react-tooltip";
import { useCallback, useEffect, useState } from "react";
import { connectChatController } from "./actions/connectChatController.ts";
import { useMessageTextGetters } from "./hooks/useMessageTextGetters.ts";
import { useSelectedMessageActions } from "./hooks/useSelectedMessageActions.ts";
import { useComposerGuards } from "./hooks/useComposerGuards.ts";
import { useActiveChatSettings } from "./hooks/useActiveChatSettings.ts";
import { useComposerShortcuts } from "./hooks/useComposerShortcuts.ts";
import { useChatComposerState } from "./hooks/useChatComposerState.ts";
import { useResponseActions } from "./hooks/useResponseActions.tsx";
import { useChatActions } from "./hooks/useChatActions.ts";
import { ComposerProviders } from "./context/ComposerProviders.tsx";
import { ChatSpaceBackground } from "./ChatSpaceBackground.tsx";
import { useChatView } from "./hooks/useChatView.ts";
import { useModelSelection } from "./hooks/useModelSelection.ts";
import { useChatGeneration } from "./hooks/useChatGeneration.ts";
import { useMessageEditing } from "./hooks/useMessageEditing.ts";
import { useComposerSubmission } from "./hooks/useComposerSubmission.ts";
import { useLastMessageMinHeight } from "./hooks/useLastMessageMinHeight.ts";
import { useDraftInsertions } from "./hooks/useDraftInsertions.ts";
import { useSelectionHandler } from "./hooks/useSelectionHandler.ts";
import type {
  READ_KB_DOCUMENT_PLUGIN,
  SEARCH_KB_PLUGIN,
} from "../../../shared/constants/ApplicationConstants.ts";
import type { Agent, Chat, Folder, Plugin, Prompt } from "../../../shared/types";
import type { MEMORY_PLUGIN } from "../../agents/MemoryCommandRuntime.ts";
import type { ATTACHMENTS_PLUGIN } from "../../attachments/attachmentsPlugin.ts";
import type { TOOLBOX_PLUGIN } from "../../plugins/Toolbox.ts";
import type { Dispatch, SetStateAction } from "react";

const defaultPageProps = {
  onTemporaryChatStarted: async () => {},
  onNewChatPersisted: async () => {},
  onNewChatRequested: () => {},
  onCreateNewChatInFolder: () => {},
  onNotification: () => {},
  onUnauthorized: () => {},
  sidebarOpen: true,
  sidebarWidth: 0,
  useClientSideModel: true,
  defaultEditingIndex: -1,
  allowResetCharacter: true,
  showNavBar: true,
};

function applyDefaults<Props extends object>(props: Props, defaults: Partial<Props>): Props {
  const result: any = { ...props };
  for (const [name, value] of Object.entries(defaults)) {
    if (result[name] === undefined) {
      result[name] = value;
    }
  }
  return result;
}

export interface ChatComposerProps {
  getChatData: (targetChatID: string) => void;
  authenticated: any;
  onUnauthorized: (() => void) | null;
  setOpenBuy: Dispatch<SetStateAction<boolean>>;
  chatID: string;
  onMessagesCountChanged: (count: any) => void;
  onTemporaryChatStarted: (id: string) => void;
  onNewChatPersisted: (chat: Chat) => void;
  onNewChatRequested: (value?: {
    clonedChat?: Chat;
    defaultEditting?: boolean;
    character?: Agent;
  }) => void;
  onCreateNewChatInFolder: (folder: Folder) => void;
  customBrandSection: ((align?: any) => any) | null;
  useClientSideModel: boolean;
  onNotification: Dispatch<SetStateAction<boolean>>;
  preloadChatData: any;
  preloadUserData: any;
  defaultEditingIndex: number;
  overrideBotAvatarURL: string;
  sidebarOpen: boolean;
  sidebarWidth: number;
  onChatSelected: (event: any, historyState: { search: string }) => void;
  allowChangeModel: boolean;
  orgDefaultModel: any;
  welcomeMessage: any;
  showWelcomeMessage: boolean;
  chatFeatures: ChatFeatures;
  orgPrompts: Prompt[];
  chatController: ChatController;
  footerMessage: any;
  onSpeechSettingClick: () => void;
  allowCustomModel: boolean;
  showBuyButton: boolean | undefined;
  showNavBar?: boolean;
  onSidebarMenuClick: (event: any) => void;
  onCloseDesktopSidebar: () => void;
  orgModelSettings: any;
  systemCharacters: Agent[];
  systemModels: any;
  searchTarget: { messageIndex: number; matchedResponseID: string | undefined } | null;
  onUserProfileClick?: () => void;
  defaultSelectedCharacter: any;
  allowResetCharacter: boolean;
  orgForcedCharacter: Agent | undefined;
  requireSelectCharacterBeforeChat: any;
  onGlobalModelSettingsClick: () => void;
  onOpenPluginsSettings: (plugin?: any) => void;
  onForkChat: () => void;
  onOpenManageSharedLinks?: (shareType: string) => void;
  shouldScrollToMessage: string;
  setOpenCharacterList: (open: boolean) => void;
  onOpenShareChatPopup: (chatID: string) => void;
  onExportChat: (event: string) => void;
  allowToShowCostEstimation: boolean;
  showFirstMsgTooltip: boolean;
  setShowFirstMsgTooltip: Dispatch<SetStateAction<boolean>>;
  initialChatSystemMessage: string;
  setIsKbWelcomeDialogOpen: Dispatch<SetStateAction<boolean>>;
  onRequestCloudLogin: () => void;
  onRestoreToNewChat: (snapshot: any) => void;
  onOpenProjectSettings: (folderID?: string) => void;
  onEditChatTitle: (targetChatID: string, chatTitle: string) => void;
  onDeleteChat: (items: string[]) => void;
  setCloudStorageExceedPopupData: (value: any) => void;
}

export function ChatComposer(props: ChatComposerProps) {
  const page = applyDefaults(props, defaultPageProps);
  const {
    chatID,
    overrideBotAvatarURL,
    onUnauthorized,
    sidebarOpen,
    sidebarWidth,
    preloadChatData,
    preloadUserData,
    defaultEditingIndex,
    allowChangeModel,
    orgDefaultModel,
    chatFeatures,
    onCloseDesktopSidebar,
    orgModelSettings,
    systemCharacters,
    searchTarget,
    authenticated,
    onUserProfileClick,
    defaultSelectedCharacter,
    onOpenPluginsSettings,
    onForkChat,
    onOpenShareChatPopup,
    initialChatSystemMessage,
    chatController,
    setIsKbWelcomeDialogOpen,
    setCloudStorageExceedPopupData,
  } = page;

  const activePromotion = useActivePromotion();
  const [loading, setLoading] = useState(!!chatController?.getIsLoading());
  const [agentErrorText, setAgentErrorText] = useState("");
  const [agentErrorType, setAgentErrorType] = useState("");
  const composer = useChatComposerState({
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
  });
  useMountEffect(() =>
    connectChatController({
      messageHistoryRef: composer.messageHistoryRef,
      scrollChatInstantly: composer.scrollChatInstantly,
      focusTextInput: composer.composerInput.focusTextInput,
      updateLastMessageMinHeight,
      createResponseGenerator: generation.createResponseGenerator,
      getErrorMessage: generation.getErrorMessage,
      subscribeToGenerator: generation.subscribeToGenerator,
      checkIsExampleChat: view.checkIsExampleChat,
      cancelWaitingSend: composer.composerState.cancelWaitingSend,
      chatController,
      content: composer.content,
      customModels: composer.chatModel.customModels,
      defaultModel: composer.chatModel.defaultModel,
      composerAreaRef: composer.composerInput.composerAreaRef,
      composerContainerRef: composer.composerInput.composerContainerRef,
      generatorCleanupsRef: composer.generatorCleanupsRef,
      canUseOwnKeysInChat: composer.composerInput.canUseOwnKeysInChat,
      messages: composer.messages,
      orgDefaultModel,
      orgModelSettings,
      preloadChatData,
      isSendWaitingRef: composer.composerState.isSendWaitingRef,
      chatUploadsRef: composer.chatUploadsRef,
      textInputRef: composer.composerInput.textInputRef,
      composerInputRef: composer.composerInput.textFieldRef,
      setAttachmentRegistry: composer.setAttachmentRegistry,
      setChatTitle: composer.setChatTitle,
      setCloudStorageExceedPopupData,
      setDefaultModel: composer.chatModel.setDefaultModel,
      setEstimatedCost: composer.setEstimatedCost,
      setLoading,
      setMessages: composer.setMessages,
      setDraftAttachments: composer.composerState.setDraftAttachments,
      setPendingUploads: composer.composerState.setPendingUploads,
      setUploadProgressByFile: composer.composerState.setUploadProgressByFile,
      setFailedUploads: composer.setFailedUploads,
    }),
  );
  const { query, router } = composer.composerInput;
  const { handleMessageContentUpdate } = composer.draftActions;
  useEffect(() => {
    if (query.message && chatID) {
      handleMessageContentUpdate(query.message);
      router.replace({ pathname: "/" }, undefined, { shallow: true });
    }
  }, [chatID, query.message, router, handleMessageContentUpdate]);
  const composerSettings = useActiveChatSettings({
    messageHistoryRef: composer.messageHistoryRef,
    ...composer.composerState,
    allPlugins: composer.allPlugins,
    attachmentRegistry: composer.attachmentRegistry,
    chatFeatures,
    ...composer.chatModel,
    numberOfMessagesToLoad: composer.numberOfMessagesToLoad,
    usesManagedKeysOnly: composer.composerInput.usesManagedKeysOnly,
    isNewChat: composer.isNewChat,
    isTemporaryChat: composer.isTemporaryChat,
    messages: composer.messages,
    modelParameters: composer.modelParameters,
    overrideBotAvatarURL,
    preloadChatData,
    chatUploadsRef: composer.chatUploadsRef,
    searchTarget,
    showOutputSettings: composer.dialogs.outputSettings.isOpen,
    setModelParameters: composer.setModelParameters,
    setActiveThinkingOptions: composer.setActiveThinkingOptions,
    failedUploads: composer.failedUploads,
    activeThinkingOptions: composer.activeThinkingOptions,
    isStreaming: composer.isStreaming,
    syncSettingsEnabledMap: composer.syncSettingsEnabledMap,
    activeSystemMessage: composer.activeSystemMessage,
  });
  useComposerShortcuts({
    ...composer.composerInput,
    clearDraft: composer.draftActions.clearDraft,
    canUseTemporaryChats: composer.canUseTemporaryChats,
    chatController,
    chatID,
    ...composer.chatModel,
    inert: composer.composerState.inert,
    isTemporaryChat: composer.isTemporaryChat,
    persisted: composer.persisted,
    setActivatePlugins: composer.composerState.setActivatePlugins,
    dialogs: composer.dialogs,
    setIsTemporaryChat: composer.setIsTemporaryChat,
    activeThinkingOptions: composer.activeThinkingOptions,
    usedToolNames: composerSettings.usedToolNames,
    activeModelParameters: composerSettings.activeModelParameters,
  });
  const view = useChatView({ composer, page, loading });
  const modelSelection = useModelSelection({ composer, page });
  const textGetters = useMessageTextGetters({
    fallbackCharacter: composer.chatModel.fallbackCharacter,
    fallbackModel: composer.chatModel.fallbackModel,
    firstAssistantMessage: composer.composerState.firstAssistantMessage,
    getLatestUserMemories: composer.getLatestUserMemories,
    systemCharacters,
    userCharacters: composer.chatModel.userCharacters,
  });
  const generation = useChatGeneration({
    composer,
    page,
    settings: composerSettings,
    textGetters,
    clientSideModel: modelSelection.clientSideModel,
    setAgentErrorText,
    setAgentErrorType,
  });
  const guards = useComposerGuards({
    authenticated,
    persistMessages: composer.persistMessages,
    scrollChatTo: composer.scrollChatTo,
    ...generation,
    chatController,
    chatID,
    ...composer.composerState,
    ...composer.chatModel,
    enableBackgroundMode: composer.enableBackgroundMode,
    enableKB: composer.enableKB,
    i18n: composer.composerInput.i18n,
    inputQueue: composer.inputQueue,
    canUseOwnKeys: composer.composerInput.canUseOwnKeys,
    pluginsInUse: composerSettings.pluginsInUse,
    onUnauthorized,
    queueDelaySeconds: composer.queueDelaySeconds,
    setInputQueue: composer.setInputQueue,
    setPluginNeedingSignIn: composer.setPluginNeedingSignIn,
    setAgentErrorText,
    setAgentErrorType,
    activeThinkingOptions: composer.activeThinkingOptions,
    activeMemorySettings: composer.draftActions.activeMemorySettings,
    activeModelParameters: composerSettings.activeModelParameters,
  });
  const editing = useMessageEditing({
    composer,
    page,
    settings: composerSettings,
    guards,
    loading,
  });
  const submission = useComposerSubmission({
    composer,
    page,
    settings: composerSettings,
    guards,
    generation,
    modelSelection,
    textGetters,
    loading,
    regenerateFromMessage: editing.regenerateFromMessage,
    showRecentMessages: view.showRecentMessages,
  });
  const updateLastMessageMinHeight = useLastMessageMinHeight(composer);
  const draftInsertions = useDraftInsertions(composer);
  const handleComposerSelection = useSelectionHandler({
    composer,
    page,
    selectPrompt: draftInsertions.selectPrompt,
  });
  const handlePluginClick = useCallback(
    (
      pluginID:
        | Plugin
        | typeof MEMORY_PLUGIN
        | typeof TOOLBOX_PLUGIN
        | typeof SEARCH_KB_PLUGIN
        | typeof READ_KB_DOCUMENT_PLUGIN
        | typeof ATTACHMENTS_PLUGIN
        | undefined,
    ) => {
      onOpenPluginsSettings(pluginID);
    },
    [onOpenPluginsSettings],
  );
  const markCompleted = useCallback(() => {
    setTimeout(() => {
      guards.clearErrors();
      composer.composerInput.focusTextInput();
    }, 500);
  }, [composer.composerInput.focusTextInput]);
  const selection = useSelectedMessageActions({
    persistMessages: composer.persistMessages,
    chatController,
    messages: composer.messages,
    selectedMessageUUIDs: composer.selectedMessageUUIDs,
    dialogs: composer.dialogs,
    setSelectMode: composer.setSelectMode,
    setSelectedMessageUUIDs: composer.setSelectedMessageUUIDs,
  });
  const answers = useResponseActions({
    allPlugins: composer.allPlugins,
    persistMessages: composer.persistMessages,
    ...generation,
    chatController,
    chatID,
    ...composer.chatModel,
    enhancedRendering: composer.composerState.enhancedRendering,
    handlePluginClick,
    pluginsInUse: composerSettings.pluginsInUse,
    messages: composer.messages,
    onUserProfileClick,
    setViewedCharacter: composer.setViewedCharacter,
    setModelInfoDialogModel: composer.setModelInfoDialogModel,
    finalizeResponsePrompt: composer.composerState.finalizeResponsePrompt,
    currentUserProfile: composer.composerState.currentUserProfile,
    activeMemorySettings: composer.draftActions.activeMemorySettings,
    activeBotAvatarURL: composerSettings.activeBotAvatarURL,
    activeModelParameters: composerSettings.activeModelParameters,
  });
  const chatActions = useChatActions({
    messageHistoryRef: composer.messageHistoryRef,
    selectModel: composer.composerInput.selectModel,
    focusTextInput: composer.composerInput.focusTextInput,
    createChatTitle: submission.createChatTitle,
    clearDraft: composer.draftActions.clearDraft,
    chatID,
    enableKB: composer.enableKB,
    ...composer.chatModel,
    messages: composer.messages,
    onForkChat,
    onOpenShareChatPopup,
    setEnableKB: composer.setEnableKB,
    dialogs: composer.dialogs,
    setIsTemporaryChat: composer.setIsTemporaryChat,
    setIsKbWelcomeDialogOpen,
    setWebSearchSources: composer.composerState.setWebSearchSources,
    setSnapshotID: composer.setSnapshotID,
    setPluginInputRequest: composer.setPluginInputRequest,
  });
  return (
    <AttachmentViewerProvider
      attachmentRegistry={composer.attachmentRegistry}
      onViewAttachment={composer.sidePanel.handleViewAttachment}
      onViewImage={composer.sidePanel.handleViewImage}
    >
      <ComposerProviders
        page={page}
        composer={composer}
        settings={composerSettings}
        guards={guards}
        textGetters={textGetters}
        // @ts-expect-error passed by the site, not used by any provider
        selection={selection}
        answers={answers}
        chatActions={chatActions}
        view={view}
        modelSelection={modelSelection}
        generation={generation}
        editing={editing}
        submission={submission}
        draftInsertions={draftInsertions}
        status={{ loading, agentErrorType, agentErrorText }}
        activePromotion={activePromotion}
        handleComposerSelection={handleComposerSelection}
        markCompleted={markCompleted}
      >
        <ChatSpaceBackground key={chatID} />
      </ComposerProviders>
    </AttachmentViewerProvider>
  );
}
