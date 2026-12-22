import { useCallback, useMemo } from "react";
import Cookies from "js-cookie";
import "../ChatComposerSections/ChatSpaceBackground.jsx";
export function useChatComposerHandleModelsSelected({
  _ViewlSRef,
  selectModel,
  focusTextInput,
  callback40,
  clearDraft,
  chatID,
  enableKB,
  getModelInfo,
  isMissing,
  messages,
  onForkChat,
  onOpenShareChatPopup,
  selectedMultimodelIDs,
  setDefaultModel,
  setEnableKB,
  setIsOpen2: setIsOpen,
  setIsOpen3,
  setIsOpen7,
  setIsTemporaryChat,
  setKBWelcomePopup,
  setRecord,
  setSelectedMultimodelIDs,
  setSnapshotID,
  setState2: setState,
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
            accumulator.filter((item2) => providerTool.includes(item2)),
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
  const handleMessageSelected = useCallback((value6) => {
    _ViewlSRef.current?.scrollToMessageUUID(value6);
  }, []);
  const getMessages = useMemo(
    () => messages.filter((message) => message.isPinned),
    [messages],
  );
  const handleRegenerateTitleClicked = useCallback(
    () => callback40(messages),
    [callback40, messages],
  );
  const updateIsOpen = useCallback(() => {
    setIsOpen3(true);
  }, []);
  const handleOpenShareChatPopup = useCallback(() => {
    onOpenShareChatPopup?.(chatID);
  }, [chatID, onOpenShareChatPopup]);
  const updateState = useCallback(({ source, inputParams }) => {
    setState({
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
    setIsOpen7(true);
  }, []);
  const handleModelSettingsClick = useCallback(() => {
    setIsOpen(true);
  }, []);
  function helper8(enableKB2) {
    if (Cookies.get("typingmindcloud_token")) {
      setEnableKB(enableKB2);
    } else if (enableKB) {
      setEnableKB(false);
    } else {
      setKBWelcomePopup(true);
    }
  }
  const handleModelsSelected = useCallback(
    (value6) => {
      const filtered = (Array.isArray(value6) ? value6 : []).filter((item) =>
        getModelInfo(item),
      );
      if (filtered.length) {
        setUserInstalledModelIDs((previousUserInstalledModelIDs) => {
          const items = previousUserInstalledModelIDs || [];
          const filtered2 = filtered.filter((item) => !items.includes(item));
          return filtered2.length ? [...filtered2, ...items] : items;
        });
        setSelectedMultimodelIDs(filtered);
        selectModel(filtered[0]);
        if (isMissing) {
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
      isMissing,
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
    helper8,
    responseModels,
    value52: handleForkChat,
    value53: getMessages,
    value54: updateIsOpen,
    value55: handleOpenShareChatPopup,
    value56: updateState,
    value57: updateIsTemporaryChat,
  };
}
