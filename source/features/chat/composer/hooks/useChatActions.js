import { useCallback, useMemo } from "react";
import Cookies from "js-cookie";
import { useModelSelection } from "../../../models/useModelSelection.js";
import { useModelSettings } from "../../../models/useModelSettings.js";

export function useChatActions({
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
  dialogs,
  setIsTemporaryChat,
  setIsKbWelcomeDialogOpen,
  setWebSearchSources,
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
    setWebSearchSources({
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
    dialogs.pinnedMessages.setOpen(true);
  }, []);
  const handleOpenShareChatPopup = useCallback(() => {
    onOpenShareChatPopup?.(chatID);
  }, [chatID, onOpenShareChatPopup]);
  const requestPluginInput = useCallback(({ source, inputParams }) => {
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
    dialogs.chatSnapshot.setOpen(true);
  }, []);
  const modelSettings = useModelSettings({
    dialog: dialogs.modelSettings,
    selectModel,
    setSelectedModelIDs: setSelectedMultimodelIDs,
    focusTextInput,
  });
  function setKnowledgeBaseEnabled(enabled) {
    if (Cookies.get("typingmindcloud_token")) {
      setEnableKB(enabled);
    } else if (enableKB) {
      setEnableKB(false);
    } else {
      setIsKbWelcomeDialogOpen(true);
    }
  }
  return {
    availableProviderToolIDs,
    handleMessageSelected,
    handleModelsSelected,
    modelSettings,
    handleRegenerateTitleClicked,
    handleViewSnapshot,
    handleWebSearchSourcesClick,
    setKnowledgeBaseEnabled,
    responseModels,
    forkChat: handleForkChat,
    pinnedChatMessages,
    openPinnedMessages: updateIsOpen,
    openShareChatPopup: handleOpenShareChatPopup,
    shareArtifact: requestPluginInput,
    changeIsTemporaryChat: updateIsTemporaryChat,
  };
}
