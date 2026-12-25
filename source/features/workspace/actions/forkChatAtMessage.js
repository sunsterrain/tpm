import { captureException } from "@sentry/browser";

export async function forkChatAtMessage(
  {
    handleSaveSharedChatCopy,
    chatID,
    chatStoreRef,
    handleNewChatRequested,
    setIsForkingChat,
    setForkError,
  },
  args,
  { defaultEditting, responseID, responseMessageIndex } = {},
) {
  let setTimeoutResult;
  if (chatID) {
    try {
      const chatData = await chatStoreRef.current.getChatData(chatID);
      if (!chatData) return;
      setTimeoutResult = setTimeout(() => {
        setIsForkingChat(true);
      }, 150);
      const found = chatData.messages[args]?.responses?.find(
        (response) => response.id === responseID,
      );
      if (responseID && !found)
        throw Error("Multi-model response not found while forking chat");
      const messages = responseID
        ? [
            ...chatData.messages.slice(0, args),
            ...found.messages.slice(0, responseMessageIndex + 1),
          ]
        : chatData.messages.slice(0, args + 1);
      const callback12Result = await handleSaveSharedChatCopy({
        ...chatData,
        messages,
      });
      handleNewChatRequested({
        clonedChat: callback12Result,
        defaultEditting,
      });
      setIsForkingChat(false);
    } catch (error) {
      console.error("Fork chat error:", error);
      captureException(error, {
        extra: {
          source: "fork-chat-error",
          chatID,
        },
      });
      setForkError(error);
      setIsForkingChat(true);
    } finally {
      clearTimeout(setTimeoutResult);
    }
  }
}
