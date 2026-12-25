import { useCallback, useMemo } from "react";
import Cookies from "js-cookie";
import "../ChatComposerSections/ChatSpaceBackground.jsx";
export function useChatComposerHandleModelsSelected({
  _ViewlSRef,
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
  const availableProviderToolIDs = useMemo(() => {
    const filtered = (selectedMultimodelIDs || [])
      .map((multimodelID) => getModelInfo(multimodelID))
      .filter(Boolean);
    return filtered.length
      ? filtered
          .map((item) =>
            Array.isArray(item.providerTools) ? item.providerTools : [],
          )
          .reduce((accumulator, providerTool) =>
            accumulator.filter((commonTool) =>
              providerTool.includes(commonTool),
            ),
          )
      : [];
  }, [selectedMultimodelIDs, getModelInfo]);
  const responseModels = useMemo(
    () =>
      (selectedMultimodelIDs || [])
        .map((multimodelID) => getModelInfo(multimodelID))
        .filter(Boolean),
    [selectedMultimodelIDs, getModelInfo],
  );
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
    _ViewlSRef.current?.scrollToMessageUUID(messageUUID);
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
  const handleModelsSelected = useCallback(
    (selectedModels) => {
      const filtered = (
        Array.isArray(selectedModels) ? selectedModels : []
      ).filter((item) => getModelInfo(item));
      if (filtered.length) {
        setUserInstalledModelIDs((previousUserInstalledModelIDs) => {
          const items = previousUserInstalledModelIDs || [];
          const filtered2 = filtered.filter((item) => !items.includes(item));
          return filtered2.length ? [...filtered2, ...items] : items;
        });
        setSelectedMultimodelIDs(filtered);
        selectModel(filtered[0]);
        if (needsDefaultModel) {
          setDefaultModel(filtered.length === 1 ? filtered[0] : filtered);
        }
        setTimeout(() => {
          focusTextInput();
        }, 400);
      }
    },
    [
      focusTextInput,
      getModelInfo,
      setSelectedMultimodelIDs,
      setDefaultModel,
      setUserInstalledModelIDs,
      needsDefaultModel,
      selectModel,
    ],
  );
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
