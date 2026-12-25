import { i18n } from "@lingui/core";
import { captureException } from "@sentry/browser";
export async function restoreChatSnapshot(
  {
    handleSaveSharedChatCopy,
    chatID,
    handleNewChatRequested,
    setIsOpen12: setIsOpen,
    setState4: setState,
  },
  snapshot,
) {
  let setTimeoutResult;
  try {
    setTimeoutResult = setTimeout(() => {
      setIsOpen(true);
    }, 150);
    const chatTitle =
      snapshot.chatTitle ||
      i18n._({
        id: "q2-WzE" /* New Chat */,
      });
    const callback12Result = await handleSaveSharedChatCopy({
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
      clonedChat: callback12Result,
    });
    setIsOpen(false);
  } catch (error) {
    console.error("Restore chat error:", error);
    captureException(error, {
      extra: {
        source: "restore-chat-error",
        chatID,
      },
    });
    setState(error);
    setIsOpen(true);
  } finally {
    clearTimeout(setTimeoutResult);
  }
}
