import type { ChatWorkspaceView } from "./hooks/useChatWorkspaceView.ts";
import { ChatSidebar } from "../chat/sidebar/ChatSidebar.tsx";
import type { Dispatch, SetStateAction } from "react";

/** The list of chats, wired to the workspace state. */
export function WorkspaceChatSidebar({
  workspace,
  setSidebarOpen,
}: {
  workspace: ChatWorkspaceView;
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
  } = workspace;
  return (
    <ChatSidebar
      setOpenSecurityPopup={openAccountSecurity}
      chatID={chatID}
      chats={chats}
      syncFailureReasonByChatID={unsyncedReasonByChat}
      searchChats={workspaceActions.handleSearchChats}
      moveChatsToFolder={workspaceActions.moveChatsToFolder}
      chatsLoaded={chatsLoaded}
      onArchiveChat={chatItemActions.archiveChat}
      onArchiveMultipleChats={workspaceSession.chatActions.archiveChats}
      onUnarchiveChat={chatItemActions.unarchiveChat}
      onUnarchiveMultipleChats={chatItemActions.unarchiveChats}
      onDeleteChats={workspaceSession.chatActions.handleDeleteChatsByIDs}
      onEditChatTitle={chatItemActions.renameChat}
      onUpdateChatTags={chatItemActions.updateChatTags}
      onDuplicateChat={workspaceSession.chatActions.duplicateChat}
      onNewChatRequested={workspaceSession.chatActions.handleNewChatRequested}
      onCreateNewChatInFolder={workspaceSession.chatActions.startChatInFolder}
      onChatSelected={workspaceSession.openChat}
      setSidebarOpen={setSidebarOpen}
      setOpenBuy={setOpenBuy}
      hostConfig={hostConfig}
      onToggleFavorite={chatItemActions.handleToggleFavorite}
      globalLoading={globalLoading}
      onProfileClick={chatItemActions.handleProfileClick}
      onExportChats={workspaceActions.handleExportChats}
      setOpenDecrypt={setIsDecryptKeysDialogOpen}
      setOpenAPIKeysPopup={setOpenAPIKeysPopup}
      licenseVerified={licenseVerified}
      licensePlan={licensePayload?.payload?.plan}
      setOpenCloudLoginPopup={setOpenCloudLoginPopup}
      onProjectSettingsClick={setCurrentOpenProjectSettingsPopup}
      onOpenShareChatPopup={workspaceActions.updateChatID}
      showBuyButton={workspaceSession.isLicenseRequired}
      showLicenseUpgradeButton={
        hostConfig.hosted
          ? hostConfig.requireLicenseKey
          : licenseVerified === true && licensePayload?.payload?.plan !== "premium"
      }
      viewArchivedChats={viewArchivedChats}
      setViewArchivedChats={setViewArchivedChats}
      cloudTokenPayload={cloudTokenPayload}
      onReviewUnsyncedChats={chatItemActions.openUnsyncedChatsDialog}
      getAgentByID={findCharacterByID}
    />
  );
}
