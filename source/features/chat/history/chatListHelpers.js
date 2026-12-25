import { getLastMessageDate, latestDate } from "../conversation/messages.js";
import { getMessageText } from "../conversation/messageText.js";

export const normalizeChats = (items) =>
  items
    .map((item) => {
      if (!item) return null;
      try {
        const filtered = (item.messages || []).filter(
          (message) => message.role === "user" || message.role === "assistant",
        );
        let lastMessageCreatedAt = (item?.messages ?? []).length
          ? getLastMessageDate(item.messages[item.messages.length - 1])
          : null;
        if (!lastMessageCreatedAt) {
          lastMessageCreatedAt =
            item.lastMessageCreatedAt ??
            item.updatedAt ??
            new Date("2024-05-01");
        }
        const mapped = (item?.messages ?? [])
          .filter((message) => message?.type === "tm_multi_responses")
          .map((message) => getLastMessageDate(message));
        lastMessageCreatedAt = latestDate([lastMessageCreatedAt, ...mapped]);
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
          preview: (() => {
            try {
              const message = filtered
                .filter(
                  (message) =>
                    message.role === "assistant" || message.role === "user",
                )
                .slice(-1)[0];
              if (!message) return "";
              const messageText = getMessageText(message.content);
              if (messageText) return messageText.substring(0, 100);
              if (message.tool_calls?.length > 0) {
                const name = message.tool_calls[0].function?.name;
                return name ? `Using ${name || "tool"}...` : "";
              }
              return "";
            } catch (error) {
              return "";
            }
          })(),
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
