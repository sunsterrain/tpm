import type { Message } from "../../../../shared/types";
import { useCallback, useMemo } from "react";
import Cookies from "js-cookie";
import { useModelSelection } from "../../../models/useModelSelection.ts";
import { useModelSettings } from "../../../models/useModelSettings.ts";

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
}: {
  messageHistoryRef: { current: any };
  selectModel: any;
  focusTextInput: (...args: any[]) => any;
  createChatTitle: (...args: any[]) => any;
  clearDraft: (...args: any[]) => any;
  chatID: string;
  enableKB: boolean;
  getModelInfo: (...args: any[]) => any;
  needsDefaultModel: any;
  messages: Message[];
  onForkChat: (...args: any[]) => any;
  onOpenShareChatPopup: (...args: any[]) => any;
  selectedMultimodelIDs: string[];
  setDefaultModel: (value: any) => void;
  setEnableKB: (value: any) => void;
  dialogs: any;
  setIsTemporaryChat: (value: any) => void;
  setIsKbWelcomeDialogOpen: (value: any) => void;
  setWebSearchSources: (value: any) => void;
  setSelectedMultimodelIDs: (value: any) => void;
  setSnapshotID: (value: any) => void;
  setPluginInputRequest: (value: any) => void;
  setUserInstalledModelIDs: (value: any) => void;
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
    async (...args: any[]) => {
      onForkChat(...args);
    },
    [onForkChat],
  );
  const handleWebSearchSourcesClick = useCallback(({ sources }: { sources: any }) => {
    setWebSearchSources({
      open: true,
      sources: sources || [],
    });
  }, []);
  const handleMessageSelected = useCallback((messageUUID: string) => {
    messageHistoryRef.current?.scrollToMessageUUID(messageUUID);
  }, []);
  const pinnedChatMessages = useMemo(
    () => messages.filter((message: Message) => message.isPinned),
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
  const requestPluginInput = useCallback(
    ({ source, inputParams }: { source: any; inputParams: any }) => {
      setPluginInputRequest({
        source,
        inputParams,
      });
    },
    [],
  );
  const updateIsTemporaryChat = useCallback(
    (isTemporaryChat: boolean) => {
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
  const handleViewSnapshot = useCallback((snapshotID: any) => {
    setSnapshotID(snapshotID);
    dialogs.chatSnapshot.setOpen(true);
  }, []);
  const modelSettings = useModelSettings({
    dialog: dialogs.modelSettings,
    selectModel,
    setSelectedModelIDs: setSelectedMultimodelIDs,
    focusTextInput,
  });
  function setKnowledgeBaseEnabled(enabled: boolean) {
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
