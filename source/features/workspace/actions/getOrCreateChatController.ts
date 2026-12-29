import type { Chat } from "../../../shared/types";
import { ChatController } from "../../chat/generation/ChatController.ts";
import type { ChatWorkspaceView } from "../hooks/useChatWorkspaceView.ts";

/**
 * Every opened chat has one controller, which keeps answering while another chat is on screen.
 * It is kept in `mountedChatsRef` until it is destroyed.
 */
export function getOrCreateChatController(
  workspace: ChatWorkspaceView,
  { chatID, preloadChatData }: { chatID: string; preloadChatData: Chat | null },
) {
  const {
    createGenerator,
    getChatStore,
    getModelInfo,
    mountedChatsRef,
    setChatTitle,
    setGlobalLoading,
    temporaryChatStoreRef,
    workspaceSession,
  } = workspace;
  mountedChatsRef.current = mountedChatsRef.current || {};
  const existingController = mountedChatsRef.current[chatID];
  if (existingController) {
    return existingController;
  }
  const chatController = new ChatController({
    chatID,
    saveChatData: workspaceSession.chatActions.updateChatFields,
    getLatestChatWithLock: (readChat) => getChatStore(chatID).getChatDataWithLock(chatID, readChat),
    createGenerator,
    getModelInfo,
    updateMemory: workspaceSession.workspaceData.handleMemoryAction,
    attachmentRegistry: preloadChatData?.attachmentRegistry,
  });
  chatController.on("destroyed", () => {
    delete mountedChatsRef.current[chatID];
    temporaryChatStoreRef.current.deleteChatsByIDs([chatID]);
  });
  chatController.on("titleUpdated", (chatTitle: string) => {
    if (chatID === workspace.chatID) {
      setChatTitle(chatTitle);
    }
  });
  chatController.on("loadingStateUpdated", (isLoading: boolean) => {
    setGlobalLoading((loadingByChat) => {
      const { [chatID]: _wasLoading, ...otherChats } = loadingByChat;
      return isLoading ? { ...loadingByChat, [chatID]: true } : otherChats;
    });
  });
  if (preloadChatData?.savedControllerState) {
    chatController.restore(preloadChatData.savedControllerState);
  }
  mountedChatsRef.current[chatID] = chatController;
  return chatController;
}
