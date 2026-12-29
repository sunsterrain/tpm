export function subscribeToSyncEvents({
  isFirstMessageLink,
  refreshChats,
  mountedChatsRef,
  verifyLicenseKeyRef,
  setIsSyncScreenOpen,
  setIsInitialSyncDone,
  syncEventRef,
  syncInitiatedOnDevice,
}: {
  isFirstMessageLink: () => any;
  refreshChats: () => any;
  mountedChatsRef: { current: any };
  verifyLicenseKeyRef: { current: any };
  setIsSyncScreenOpen: (value: boolean) => void;
  setIsInitialSyncDone: (value: boolean) => void;
  syncEventRef: { current: any };
  syncInitiatedOnDevice: boolean;
}) {
  const syncEvents = syncEventRef.current;
  const handleSyncStarted = () => {
    if (!(syncInitiatedOnDevice || isFirstMessageLink())) {
      setIsSyncScreenOpen(true);
    }
  };
  const handleSyncCompleted = ({ chatsChanged = true }: { chatsChanged?: boolean } = {}) => {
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
    syncEvents.off("syncStarted", handleSyncStarted);
  };
  const handleChatUpdated = (chatID: string) => {
    const chatController = mountedChatsRef.current[chatID];
    if (chatController) {
      chatController.reloadMessages();
    }
  };
  const handleAttachmentRegistryUpdated = (chatID: string) => {
    mountedChatsRef.current[chatID]?.reloadChatAttachmentRegistry();
  };
  syncEvents.on("syncStarted", handleSyncStarted);
  syncEvents.on("syncCompleted", handleSyncCompleted);
  syncEvents.on("syncChatUpdated", handleChatUpdated);
  syncEvents.on("syncChatAttachmentRegistryUpdated", handleAttachmentRegistryUpdated);
  return () => {
    syncEvents.off("syncStarted", handleSyncStarted);
    syncEvents.off("syncCompleted", handleSyncCompleted);
    syncEvents.off("syncChatUpdated", handleChatUpdated);
    syncEvents.off("syncChatAttachmentRegistryUpdated", handleAttachmentRegistryUpdated);
  };
}
