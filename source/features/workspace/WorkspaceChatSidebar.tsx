import { useWorkspace } from "./WorkspaceContext.ts";
import { useStableObject } from "../../shared/hooks/useStableObject.ts";
import { ChatSidebar } from "../chat/sidebar/ChatSidebar.tsx";
import type { Dispatch, SetStateAction } from "react";

/** The list of chats, wired to the workspace state. */
export function WorkspaceChatSidebar({
  setSidebarOpen,
}: {
  setSidebarOpen: Dispatch<SetStateAction<boolean>>;
}) {
  const {
    hostConfig,
    workspaceActions,
    workspaceSession,
    chatID,
    setOpenCloudLoginPopup,
    setOpenBuy,
    licensePayload,
    setOpenAPIKeysPopup,
    openAccountSecurity,
    chats,
    unsyncedReasonByChat,
    chatsLoaded,
    chatItemActions,
    globalLoading,
    setIsDecryptKeysDialogOpen,
    licenseVerified,
    setCurrentOpenProjectSettingsPopup,
    viewArchivedChats,
    setViewArchivedChats,
    cloudTokenPayload,
    findCharacterByID,
  } = useWorkspace();
  const chatActions = useStableObject({
    searchChats: workspaceActions.handleSearchChats,
    moveChatsToFolder: workspaceActions.moveChatsToFolder,
    onArchiveChat: chatItemActions.archiveChat,
    onArchiveMultipleChats: workspaceSession.chatActions.archiveChats,
    onUnarchiveChat: chatItemActions.unarchiveChat,
    onUnarchiveMultipleChats: chatItemActions.unarchiveChats,
    onDeleteChats: workspaceSession.chatActions.handleDeleteChatsByIDs,
    onEditChatTitle: chatItemActions.renameChat,
    onNewChatRequested: workspaceSession.chatActions.handleNewChatRequested,
    onCreateNewChatInFolder: workspaceSession.chatActions.startChatInFolder,
    onChatSelected: workspaceSession.openChat,
    onToggleFavorite: chatItemActions.handleToggleFavorite,
    onUpdateChatTags: chatItemActions.updateChatTags,
    onDuplicateChat: workspaceSession.chatActions.duplicateChat,
    onProfileClick: chatItemActions.handleProfileClick,
    onExportChats: workspaceActions.handleExportChats,
    onProjectSettingsClick: setCurrentOpenProjectSettingsPopup,
    onOpenShareChatPopup: workspaceActions.updateChatID,
    getAgentByID: findCharacterByID,
  });
  const account = useStableObject({
    setOpenDecrypt: setIsDecryptKeysDialogOpen,
    setOpenAPIKeysPopup: setOpenAPIKeysPopup,
    setOpenCloudLoginPopup: setOpenCloudLoginPopup,
    licenseVerified: licenseVerified,
    setOpenBuy: setOpenBuy,
    licensePlan: licensePayload?.payload?.plan,
    cloudTokenPayload: cloudTokenPayload,
    onReviewUnsyncedChats: chatItemActions.openUnsyncedChatsDialog,
    setOpenSecurityPopup: openAccountSecurity,
  });
  return (
    <ChatSidebar
      chats={chats}
      syncFailureReasonByChatID={unsyncedReasonByChat}
      chatsLoaded={chatsLoaded}
      chatID={chatID}
      setSidebarOpen={setSidebarOpen}
      hostConfig={hostConfig}
      globalLoading={globalLoading}
      viewArchivedChats={viewArchivedChats}
      setViewArchivedChats={setViewArchivedChats}
      chatActions={chatActions}
      account={account}
    />
  );
}
