import {
  getLastMessageDate,
  latestDate,
  getMessageText,
} from "../ChatUtilities.jsx";
export const normalizeChats = (e) =>
  e
    .map((e) => {
      if (!e) return null;
      try {
        let t = (e.messages || []).filter(
            (e) => "user" === e.role || "assistant" === e.role,
          ),
          r = (e?.messages ?? []).length
            ? getLastMessageDate(e.messages[e.messages.length - 1])
            : null;
        r ||
          (r = e.lastMessageCreatedAt ?? e.updatedAt ?? new Date("2024-05-01"));
        let o = (e?.messages ?? [])
          .filter((e) => e?.type === "tm_multi_responses")
          .map((e) => getLastMessageDate(e));
        r = latestDate([r, ...o]);
        return {
          id: e.id || e.chatID,
          chatID: e.id || e.chatID,
          folderID: e.folderID,
          model: e.model,
          modelInfo: e.modelInfo,
          selectedMultimodelIDs: e.selectedMultimodelIDs,
          createdAt: e.createdAt,
          updatedAt: e.updatedAt,
          deletedAt: e.deletedAt,
          lastMessageCreatedAt: r,
          syncedAt: e.syncedAt,
          favoritedAt: e.favoritedAt,
          archivedAt: e.archivedAt,
          preview: (() => {
            try {
              let e = t
                .filter((e) => "assistant" === e.role || "user" === e.role)
                .slice(-1)[0];
              if (!e) return "";
              let r = getMessageText(e.content);
              if (r) return r.substring(0, 100);
              if (e.tool_calls?.length > 0) {
                let t = e.tool_calls[0].function?.name;
                return t ? `Using ${t || "tool"}...` : "";
              }
              return "";
            } catch (error) {
              return "";
            }
          })(),
          title: e.chatTitle,
          chatTitle: e.chatTitle,
          character: e.character
            ? {
                id: e.character.id,
                avatarURL: e.character.avatarURL,
                title: e.character.title,
              }
            : void 0,
          tags: e.tags,
        };
      } catch (error) {
        console.error(error);
        return null;
      }
    })
    .filter(Boolean);
