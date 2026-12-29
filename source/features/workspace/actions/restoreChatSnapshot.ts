import type { Dispatch } from "react";
import { i18n } from "@lingui/core";
import { captureException } from "@sentry/browser";

export async function restoreChatSnapshot(
  {
    handleSaveSharedChatCopy,
    chatID,
    handleNewChatRequested,
    setIsForkingChat,
    setForkError,
  }: {
    handleSaveSharedChatCopy: (sharedChat: any[]) => Promise<any>;
    chatID: string;
    handleNewChatRequested: (...args: any[]) => any;
    setIsForkingChat: (value: boolean) => void;
    setForkError: Dispatch<any>;
  },
  snapshot: any,
) {
  let timeoutID;
  try {
    timeoutID = setTimeout(() => {
      setIsForkingChat(true);
    }, 150);
    const chatTitle =
      snapshot.chatTitle ||
      i18n._({
        id: "q2-WzE" /* New Chat */,
      });
    const savedCopy = await handleSaveSharedChatCopy({
      ...snapshot,
      chatTitle: i18n._({
        id: "gxplCC" /* (Restored) {restoredChatTitle} */,
        values: {
          restoredChatTitle: chatTitle,
        },
      }),
      createdAt: new Date(),
      updatedAt: new Date(),
      syncedAt: null,
    });
    handleNewChatRequested({
      clonedChat: savedCopy,
    });
    setIsForkingChat(false);
  } catch (error) {
    console.error("Restore chat error:", error);
    captureException(error, {
      extra: {
        source: "restore-chat-error",
        chatID,
      },
    });
    setForkError(error);
    setIsForkingChat(true);
  } finally {
    clearTimeout(timeoutID);
  }
}
