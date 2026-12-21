import { normalizeChats } from "../ChatUtilities.jsx";
import { createSearchRegex, callback6 } from "../ChatStorage.jsx";
export async function searchChats(text, { limit = 50, onFilter } = {}) {
  if (!text.trim())
    return {
      filteredChats: [],
      highlighted: {},
    };
  let searchRegex = createSearchRegex(text),
    filtered = (await this.getAllChatData()).filter(onFilter || (() => true));
  filtered.sort((left, right) => right.updatedAt - left.updatedAt);
  let options = {},
    items = [];
  for (let item of filtered) {
    if (items.length >= limit) break;
    let callback6Result = callback6(item, searchRegex);
    if (callback6Result) {
      options[item.id || item.chatID] = callback6Result;
      items.push(item);
    }
  }
  return {
    filteredChats: normalizeChats(items),
    highlighted: options,
  };
}
