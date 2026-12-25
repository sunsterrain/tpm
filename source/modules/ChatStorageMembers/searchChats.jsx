import { normalizeChats } from "../ChatUtilities.jsx";
import { createSearchRegex, getChatSearchMatch } from "../ChatStorage.jsx";
export async function searchChats(text, { limit = 50, onFilter } = {}) {
  if (!text.trim())
    return {
      filteredChats: [],
      highlighted: {},
    };
  const searchRegex = createSearchRegex(text);
  const filtered = (await this.getAllChatData()).filter(
    onFilter || (() => true),
  );
  filtered.sort((left, right) => right.updatedAt - left.updatedAt);
  const options = {};
  const items = [];
  for (const item of filtered) {
    if (items.length >= limit) break;
    const chatSearchMatch = getChatSearchMatch(item, searchRegex);
    if (chatSearchMatch) {
      options[item.id || item.chatID] = chatSearchMatch;
      items.push(item);
    }
  }
  return {
    filteredChats: normalizeChats(items),
    highlighted: options,
  };
}
