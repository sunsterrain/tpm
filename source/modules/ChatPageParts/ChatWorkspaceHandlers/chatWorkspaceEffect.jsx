export function chatWorkspaceEffect({
  callback15,
  callback5,
  ref,
  ref3,
  setFlag23,
  setFlag24,
  syncEventRef,
  syncInitiatedOnDevice,
}) {
  let current, value, value3, value4, value5;
  current = syncEventRef.current;
  value = () => {
    syncInitiatedOnDevice || callback15() || setFlag23(true);
  };
  value3 = ({ chatsChanged = true } = {}) => {
    let callback2 = () => {
      setFlag23(false);
      setFlag24(true);
    };
    chatsChanged ? callback5().then(callback2) : callback2();
    ref3.current();
    current.off("syncStarted", value);
  };
  value4 = (value6) => {
    let value7 = ref.current[value6];
    value7 && value7.reloadMessages();
  };
  value5 = (value6) => {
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
