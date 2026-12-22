export function chatWorkspaceEffect({
  hasSendFirstMessage,
  recordResultCallback: callback5,
  ref,
  recordResultRef: ref3,
  setFlag23: setFlag,
  setFlag24,
  syncEventRef,
  syncInitiatedOnDevice,
}) {
  let current;
  current = syncEventRef.current;
  const value = () => {
    if (!(syncInitiatedOnDevice || hasSendFirstMessage())) {
      setFlag(true);
    }
  };
  const value3 = ({ chatsChanged = true } = {}) => {
    const callback2 = () => {
      setFlag(false);
      setFlag24(true);
    };
    if (chatsChanged) {
      callback5().then(callback2);
    } else {
      callback2();
    }
    ref3.current();
    current.off("syncStarted", value);
  };
  const value4 = (value6) => {
    const value7 = ref.current[value6];
    if (value7) {
      value7.reloadMessages();
    }
  };
  const value5 = (value6) => {
    ref.current[value6]?.reloadChatAttachmentRegistry();
  };
  current.on("syncStarted", value);
  current.on("syncCompleted", value3);
  current.on("syncChatUpdated", value4);
  current.on("syncChatAttachmentRegistryUpdated", value5);
  return () => {
    current.off("syncStarted", value);
    current.off("syncCompleted", value3);
    current.off("syncChatUpdated", value4);
    current.off("syncChatAttachmentRegistryUpdated", value5);
  };
}
