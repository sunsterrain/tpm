import { getLastMessageDate, latestDate } from "../conversation/messages.ts";
import { getMessageText } from "../conversation/messageText.ts";
import type { Message } from "../../../shared/types";
import type { Chat } from "../../../shared/types";

function getChatPreview(messages: Message[]) {
  try {
    const message = messages
      .filter((message: Message) => message.role === "assistant" || message.role === "user")
      .slice(-1)[0];
    if (!message) return "";
    const messageText = getMessageText(message.content);
    if (messageText) return messageText.substring(0, 100);
    const name = message.tool_calls?.[0]?.function?.name;
    return name ? `Using ${name}...` : "";
  } catch (error) {
    return "";
  }
}

/** Reduces saved chats to what the lists need. */
export const normalizeChats = (items: Chat[]) =>
  items
    .map((item) => {
      if (!item) return null;
      try {
        const messages = item.messages || [];
        const matchingMessages = messages.filter(
          (message: Message) => message.role === "user" || message.role === "assistant",
        );
        let lastMessageCreatedAt = messages.length
          ? getLastMessageDate(messages[messages.length - 1])
          : null;
        if (!lastMessageCreatedAt) {
          lastMessageCreatedAt =
            item.lastMessageCreatedAt ?? item.updatedAt ?? new Date("2024-05-01");
        }
        const messageDates = messages
          .filter((message: Message) => message?.type === "tm_multi_responses")
          .map((message: Message) => getLastMessageDate(message));
        lastMessageCreatedAt = latestDate([lastMessageCreatedAt, ...messageDates]);
        return {
          id: item.id || item.chatID,
          chatID: item.id || item.chatID,
          folderID: item.folderID,
          model: item.model,
          modelInfo: item.modelInfo,
          selectedMultimodelIDs: item.selectedMultimodelIDs,
          createdAt: item.createdAt,
          updatedAt: item.updatedAt,
          deletedAt: item.deletedAt,
          lastMessageCreatedAt,
          syncedAt: item.syncedAt,
          favoritedAt: item.favoritedAt,
          archivedAt: item.archivedAt,
          preview: getChatPreview(matchingMessages),
          title: item.chatTitle,
          chatTitle: item.chatTitle,
          character: item.character
            ? {
                id: item.character.id,
                avatarURL: item.character.avatarURL,
                title: item.character.title,
              }
            : undefined,
          tags: item.tags,
        };
      } catch (error) {
        console.error(error);
        return null;
      }
    })
    .filter(Boolean);
