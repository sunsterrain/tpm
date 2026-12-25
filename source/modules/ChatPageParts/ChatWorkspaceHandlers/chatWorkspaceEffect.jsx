export function chatWorkspaceEffect({
  hasSendFirstMessage,
  recordResultCallback: refreshChats,
  ref,
  recordResultRef: verifyLicenseKeyRef,
  setFlag23: setFlag,
  setFlag24,
  syncEventRef,
  syncInitiatedOnDevice,
}) {
  let current;
  current = syncEventRef.current;
  const handleSyncStarted = () => {
    if (!(syncInitiatedOnDevice || hasSendFirstMessage())) {
      setFlag(true);
    }
  };
  const handleSyncCompleted = ({ chatsChanged = true } = {}) => {
    const finishSync = () => {
      setFlag(false);
      setFlag24(true);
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
    const chatController = ref.current[chatID];
    if (chatController) {
      chatController.reloadMessages();
    }
  };
  const handleAttachmentRegistryUpdated = (chatID) => {
    ref.current[chatID]?.reloadChatAttachmentRegistry();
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
