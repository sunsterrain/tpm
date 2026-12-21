import { i18n } from "@lingui/core";
import { captureException } from "@sentry/browser";
export async function chatWorkspaceCallback3(
  { callback12, chatID, handleNewChatRequested, setIsOpen12, setState4 },
  value,
) {
  let setTimeoutResult;
  try {
    setTimeoutResult = setTimeout(() => {
      setIsOpen12(true);
    }, 150);
    let chatTitle =
        value.chatTitle ||
        i18n._({
          id: "q2-WzE",
        }),
      callback12Result = await callback12({
        ...value,
        chatTitle: i18n._({
          id: "gxplCC",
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
    setIsOpen12(false);
  } catch (error) {
    console.error("Restore chat error:", error);
    captureException(error, {
      extra: {
        source: "restore-chat-error",
        chatID,
      },
    });
    setState4(error);
    setIsOpen12(true);
  } finally {
    clearTimeout(setTimeoutResult);
  }
}
