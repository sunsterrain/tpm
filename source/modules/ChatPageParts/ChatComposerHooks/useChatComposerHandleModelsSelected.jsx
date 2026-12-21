import * as React from "react";
import JsCookieJsCookie from "js-cookie";
import { ChatSpaceBackground } from "../ChatComposerSections/ChatSpaceBackground.jsx";
export function useChatComposerHandleModelsSelected({
  _ViewlSRef,
  callback16,
  callback17,
  callback40,
  callback9,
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
  setIsOpen2,
  setIsOpen3,
  setIsOpen7,
  setIsTemporaryChat,
  setKBWelcomePopup,
  setRecord,
  setSelectedMultimodelIDs,
  setSnapshotID,
  setState2,
  setUserInstalledModelIDs,
}) {
  let availableProviderToolIDs = React.useMemo(() => {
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
  }, [selectedMultimodelIDs, getModelInfo]);
  let responseModels = React.useMemo(
    () =>
      (selectedMultimodelIDs || [])
        .map((item) => getModelInfo(item))
        .filter(Boolean),
    [selectedMultimodelIDs, getModelInfo],
  );
  let value52 = React.useCallback(
    async (...args) => {
      onForkChat(...args);
    },
    [onForkChat],
  );
  let handleWebSearchSourcesClick = React.useCallback(({ sources }) => {
    setRecord({
      open: true,
      sources: sources || [],
    });
  }, []);
  let handleMessageSelected = React.useCallback((value6) => {
    _ViewlSRef.current?.scrollToMessageUUID(value6);
  }, []);
  let value53 = React.useMemo(
    () => messages.filter((message) => message.isPinned),
    [messages],
  );
  let handleRegenerateTitleClicked = React.useCallback(
    () => callback40(messages),
    [callback40, messages],
  );
  let value54 = React.useCallback(() => {
    setIsOpen3(true);
  }, []);
  let value55 = React.useCallback(() => {
    onOpenShareChatPopup?.(chatID);
  }, [chatID, onOpenShareChatPopup]);
  let value56 = React.useCallback(({ source, inputParams }) => {
    setState2({
      source,
      inputParams,
    });
  }, []);
  let value57 = React.useCallback(
    (isTemporaryChat2) => {
      setIsTemporaryChat(isTemporaryChat2);
      isTemporaryChat2 && callback9();
      setTimeout(() => {
        callback17();
      }, 200);
    },
    [callback9, callback17, setIsTemporaryChat],
  );
  let handleViewSnapshot = React.useCallback((snapshotID2) => {
    setSnapshotID(snapshotID2);
    setIsOpen7(true);
  }, []);
  let handleModelSettingsClick = React.useCallback(() => {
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
    value52,
    value53,
    value54,
    value55,
    value56,
    value57,
  };
}
