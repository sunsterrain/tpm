import type { Dispatch } from "react";
import { captureException } from "@sentry/browser";

export async function forkChatAtMessage(
  {
    handleSaveSharedChatCopy,
    chatID,
    chatStoreRef,
    handleNewChatRequested,
    setIsForkingChat,
    setForkError,
  }: {
    handleSaveSharedChatCopy: (sharedChat: any[]) => Promise<any>;
    chatID: string;
    chatStoreRef: { current: any };
    handleNewChatRequested: (...args: any[]) => any;
    setIsForkingChat: (value: boolean) => void;
    setForkError: Dispatch<any>;
  },
  args: any,
  {
    defaultEditting,
    responseID,
    responseMessageIndex,
  }: { defaultEditting?: any; responseID?: string; responseMessageIndex?: number } = {},
) {
  let timeoutID;
  if (chatID) {
    try {
      const chatData = await chatStoreRef.current.getChatData(chatID);
      if (!chatData) return;
      timeoutID = setTimeout(() => {
        setIsForkingChat(true);
      }, 150);
      const matchingResponse = chatData.messages[args]?.responses?.find(
        (response: any) => response.id === responseID,
      );
      if (responseID && !matchingResponse)
        throw Error("Multi-model response not found while forking chat");
      const messages = responseID
        ? [
            ...chatData.messages.slice(0, args),
            ...matchingResponse.messages.slice(0, responseMessageIndex! + 1),
          ]
        : chatData.messages.slice(0, args + 1);
      const savedCopy = await handleSaveSharedChatCopy({
        ...chatData,
        messages,
      });
      handleNewChatRequested({
        clonedChat: savedCopy,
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
      clearTimeout(timeoutID);
    }
  }
}
