export function chatWorkspaceEffect({
  hasSendFirstMessage,
  recordResultCallback: refreshChats,
  mountedChatsRef,
  recordResultRef: verifyLicenseKeyRef,
  setIsSyncScreenOpen,
  setIsInitialSyncDone,
  syncEventRef,
  syncInitiatedOnDevice,
}) {
  const current = syncEventRef.current;
  const handleSyncStarted = () => {
    if (!(syncInitiatedOnDevice || hasSendFirstMessage())) {
      setIsSyncScreenOpen(true);
    }
  };
  const handleSyncCompleted = ({ chatsChanged = true } = {}) => {
    const finishSync = () => {
      setIsSyncScreenOpen(false);
      setIsInitialSyncDone(true);
    };
    if (chatsChanged) {
      refreshChats().then(finishSync);
    } else {
      finishSync();
    }
    verifyLicenseKeyRef.current();
    current.off("syncStarted", handleSyncStarted);
  };
  const handleChatUpdated = (chatID) => {
    const chatController = mountedChatsRef.current[chatID];
    if (chatController) {
      chatController.reloadMessages();
    }
  };
  const handleAttachmentRegistryUpdated = (chatID) => {
    mountedChatsRef.current[chatID]?.reloadChatAttachmentRegistry();
  };
  current.on("syncStarted", handleSyncStarted);
  current.on("syncCompleted", handleSyncCompleted);
  current.on("syncChatUpdated", handleChatUpdated);
  current.on(
    "syncChatAttachmentRegistryUpdated",
    handleAttachmentRegistryUpdated,
  );
  return () => {
    current.off("syncStarted", handleSyncStarted);
    current.off("syncCompleted", handleSyncCompleted);
    current.off("syncChatUpdated", handleChatUpdated);
    current.off(
      "syncChatAttachmentRegistryUpdated",
      handleAttachmentRegistryUpdated,
    );
  };
}
