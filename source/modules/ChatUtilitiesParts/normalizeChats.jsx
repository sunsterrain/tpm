import {
  getLastMessageDate,
  latestDate,
  getMessageText,
} from "../ChatUtilities.jsx";
export const normalizeChats = (items) =>
  items
    .map((item) => {
      if (!item) return null;
      try {
        let filtered = (item.messages || []).filter(
            (item2) => item2.role === "user" || item2.role === "assistant",
          ),
          value = (item?.messages ?? []).length
            ? getLastMessageDate(item.messages[item.messages.length - 1])
            : null;
        value ||
          (value =
            item.lastMessageCreatedAt ??
            item.updatedAt ??
            new Date("2024-05-01"));
        let mapped = (item?.messages ?? [])
          .filter((item2) => item2?.type === "tm_multi_responses")
          .map((item2) => getLastMessageDate(item2));
        value = latestDate([value, ...mapped]);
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
          lastMessageCreatedAt: value,
          syncedAt: item.syncedAt,
          favoritedAt: item.favoritedAt,
          archivedAt: item.archivedAt,
          preview: (() => {
            try {
              let value2 = filtered
                .filter(
                  (item2) =>
                    item2.role === "assistant" || item2.role === "user",
                )
                .slice(-1)[0];
              if (!value2) return "";
              let messageText = getMessageText(value2.content);
              if (messageText) return messageText.substring(0, 100);
              if (value2.tool_calls?.length > 0) {
                let name = value2.tool_calls[0].function?.name;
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
