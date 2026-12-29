import { normalizeChats } from "../../features/chat/history/chatListHelpers.ts";
import { createSearchRegex, getChatSearchMatch } from "./chatStorageHelpers.ts";
import type { Chat } from "../../shared/types";

/** Finds chats by title, message text or attachment name. `highlighted` holds the matching text of each, unmarked. */
export async function searchChats(
  allChats: Chat[],
  text: string,
  { limit = 50, onFilter }: { limit?: number; onFilter?: (chat: Chat) => boolean } = {},
) {
  if (!text.trim())
    return {
      filteredChats: [],
      highlighted: {},
    };
  const searchRegex = createSearchRegex(text);
  const matchingChats = allChats.filter(onFilter || (() => true));
  matchingChats.sort((left: any, right: any) => right.updatedAt - left.updatedAt);
  const highlighted: Record<string, any> = {};
  const items = [];
  for (const item of matchingChats) {
    if (items.length >= limit) break;
    const chatSearchMatch = getChatSearchMatch(item, searchRegex);
    if (chatSearchMatch) {
      highlighted[(item.id || item.chatID) as string] = chatSearchMatch;
      items.push(item);
    }
  }
  return {
    filteredChats: normalizeChats(items),
    highlighted,
    searchRegex,
  };
}
