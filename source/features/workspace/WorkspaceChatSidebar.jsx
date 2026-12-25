import { ChatSidebar } from "../chat/sidebar/ChatSidebar.jsx";

/** The list of chats, wired to the workspace state. */
export function WorkspaceChatSidebar({ workspace, setSidebarOpen }) {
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
    part,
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
      moveChatsToFolder={workspaceActions.handleScheduleSync}
      chatsLoaded={chatsLoaded}
      onArchiveChat={part.archiveChat}
      onArchiveMultipleChats={workspaceSession.chatActions.archiveChats}
      onUnarchiveChat={part.unarchiveChat}
      onUnarchiveMultipleChats={part.unarchiveChats}
      onDeleteChats={workspaceSession.chatActions.handleDeleteChatsByIDs}
      onEditChatTitle={part.renameChat}
      onUpdateChatTags={part.handleScheduleSync}
      onDuplicateChat={workspaceSession.chatActions.duplicateChat}
      onNewChatRequested={workspaceSession.chatActions.handleNewChatRequested}
      onCreateNewChatInFolder={workspaceSession.chatActions.startChatInFolder}
      onChatSelected={workspaceSession.openChat}
      setSidebarOpen={setSidebarOpen}
      setOpenBuy={setOpenBuy}
      hostConfig={hostConfig}
      onToggleFavorite={part.handleToggleFavorite}
      globalLoading={globalLoading}
      onProfileClick={part.handleProfileClick}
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
      onReviewUnsyncedChats={part.updateIsOpen}
      getAgentByID={findCharacterByID}
    />
  );
}
