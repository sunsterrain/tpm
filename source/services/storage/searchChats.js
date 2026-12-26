import { normalizeChats } from "../../features/chat/history/chatListHelpers.js";
import { createSearchRegex, getChatSearchMatch } from "./chatStorageHelpers.js";

/** Finds chats by title, message text or attachment name. `highlighted` holds the matching text of each, unmarked. */
export async function searchChats(text, { limit = 50, onFilter } = {}) {
  if (!text.trim())
    return {
      filteredChats: [],
      highlighted: {},
    };
  const searchRegex = createSearchRegex(text);
  const matchingChats = (await this.getAllChatData()).filter(onFilter || (() => true));
  matchingChats.sort((left, right) => right.updatedAt - left.updatedAt);
  const highlighted = {};
  const items = [];
  for (const item of matchingChats) {
    if (items.length >= limit) break;
    const chatSearchMatch = getChatSearchMatch(item, searchRegex);
    if (chatSearchMatch) {
      highlighted[item.id || item.chatID] = chatSearchMatch;
      items.push(item);
    }
  }
  return {
    filteredChats: normalizeChats(items),
    highlighted,
    searchRegex,
  };
}
