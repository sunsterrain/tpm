import { captureException } from "@sentry/browser";
export async function chatWorkspaceCallback2(
  {
    callback12,
    chatID,
    chatStoreRef,
    handleNewChatRequested,
    setIsOpen12,
    setState4,
  },
  value,
  { defaultEditting, responseID, responseMessageIndex } = {},
) {
  let setTimeoutResult;
  if (chatID)
    try {
      let value3 = await chatStoreRef.current.getChatData(chatID);
      if (!value3) return;
      setTimeoutResult = setTimeout(() => {
        setIsOpen12(true);
      }, 150);
      let found = value3.messages[value]?.responses?.find(
        (value4) => value4.id === responseID,
      );
      if (responseID && !found)
        throw Error("Multi-model response not found while forking chat");
      let items = responseID
          ? [
              ...value3.messages.slice(0, value),
              ...found.messages.slice(0, responseMessageIndex + 1),
            ]
          : value3.messages.slice(0, value + 1),
        callback12Result = await callback12({
          ...value3,
          messages: items,
        });
      handleNewChatRequested({
        clonedChat: callback12Result,
        defaultEditting,
      });
      setIsOpen12(false);
    } catch (error) {
      console.error("Fork chat error:", error);
      captureException(error, {
        extra: {
          source: "fork-chat-error",
          chatID,
        },
      });
      setState4(error);
      setIsOpen12(true);
    } finally {
      clearTimeout(setTimeoutResult);
    }
}
