import { useCallback, useMemo } from "react";
import Cookies from "js-cookie";
import { useModelSelection } from "../../../models/useModelSelection.js";

export function useChatComposerHandleModelsSelected({
  messageHistoryRef,
  selectModel,
  focusTextInput,
  createChatTitle,
  clearDraft,
  chatID,
  enableKB,
  getModelInfo,
  needsDefaultModel,
  messages,
  onForkChat,
  onOpenShareChatPopup,
  selectedMultimodelIDs,
  setDefaultModel,
  setEnableKB,
  setIsModelSettingsDialogOpen,
  setIsPinnedMessagesOpen,
  setIsChatSnapshotViewerDialogOpen,
  setIsTemporaryChat,
  setKBWelcomePopup,
  setRecord,
  setSelectedMultimodelIDs,
  setSnapshotID,
  setPluginInputRequest,
  setUserInstalledModelIDs,
}) {
  const { responseModels, availableProviderToolIDs, handleModelsSelected } = useModelSelection({
    selectedModelIDs: selectedMultimodelIDs,
    getModelInfo,
    needsDefaultModel,
    selectModel,
    setSelectedModelIDs: setSelectedMultimodelIDs,
    setUserInstalledModelIDs,
    setDefaultModel,
    focusTextInput,
  });
  const handleForkChat = useCallback(
    async (...args) => {
      onForkChat(...args);
    },
    [onForkChat],
  );
  const handleWebSearchSourcesClick = useCallback(({ sources }) => {
    setRecord({
      open: true,
      sources: sources || [],
    });
  }, []);
  const handleMessageSelected = useCallback((messageUUID) => {
    messageHistoryRef.current?.scrollToMessageUUID(messageUUID);
  }, []);
  const pinnedChatMessages = useMemo(
    () => messages.filter((message) => message.isPinned),
    [messages],
  );
  const handleRegenerateTitleClicked = useCallback(
    () => createChatTitle(messages),
    [createChatTitle, messages],
  );
  const updateIsOpen = useCallback(() => {
    setIsPinnedMessagesOpen(true);
  }, []);
  const handleOpenShareChatPopup = useCallback(() => {
    onOpenShareChatPopup?.(chatID);
  }, [chatID, onOpenShareChatPopup]);
  const updateState = useCallback(({ source, inputParams }) => {
    setPluginInputRequest({
      source,
      inputParams,
    });
  }, []);
  const updateIsTemporaryChat = useCallback(
    (isTemporaryChat) => {
      setIsTemporaryChat(isTemporaryChat);
      if (isTemporaryChat) {
        clearDraft();
      }
      setTimeout(() => {
        focusTextInput();
      }, 200);
    },
    [clearDraft, focusTextInput, setIsTemporaryChat],
  );
  const handleViewSnapshot = useCallback((snapshotID) => {
    setSnapshotID(snapshotID);
    setIsChatSnapshotViewerDialogOpen(true);
  }, []);
  const handleModelSettingsClick = useCallback(() => {
    setIsModelSettingsDialogOpen(true);
  }, []);
  function setKnowledgeBaseEnabled(enableKB2) {
    if (Cookies.get("typingmindcloud_token")) {
      setEnableKB(enableKB2);
    } else if (enableKB) {
      setEnableKB(false);
    } else {
      setKBWelcomePopup(true);
    }
  }
  return {
    availableProviderToolIDs,
    handleMessageSelected,
    handleModelSettingsClick,
    handleModelsSelected,
    handleRegenerateTitleClicked,
    handleViewSnapshot,
    handleWebSearchSourcesClick,
    setKnowledgeBaseEnabled,
    responseModels,
    forkChat: handleForkChat,
    pinnedChatMessages,
    openPinnedMessages: updateIsOpen,
    openShareChatPopup: handleOpenShareChatPopup,
    shareArtifact: updateState,
    changeIsTemporaryChat: updateIsTemporaryChat,
  };
}
