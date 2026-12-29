import type { Chat, DateValue } from "../../../shared/types";
export const SORT_RECENT_FIRST = "opt-recent-chats-first";
export const SORT_OLDEST_FIRST = "opt-oldest-chats-first";
export const SORT_TITLE_A_Z = "opt-title-a-z";
export const SORT_TITLE_Z_A = "opt-title-z-a";

// Newest first, chats without a date last
function compareDates(date: string | number | Date, otherDate: string | number | Date) {
  if (!date && otherDate) return 1;
  if (date && !otherDate) return -1;
  return new Date(otherDate).getTime() - new Date(date).getTime();
}

function compareTitles(title: string, otherTitle: string) {
  return (title || "").localeCompare(otherTitle || "");
}

// Favourites always come first, then the order the user picked
export const sortChatsBySelectedOption = (chats: Chat[], selectedChatSortOption: string) =>
  [...chats].sort((left: any, right: any) => {
    if (!left.favoritedAt && right.favoritedAt) return 1;
    if (left.favoritedAt && !right.favoritedAt) return -1;
    const leftDate = left.lastMessageCreatedAt ?? left.updatedAt;
    const rightDate = right.lastMessageCreatedAt ?? right.updatedAt;
    switch (selectedChatSortOption) {
      case SORT_OLDEST_FIRST:
        return compareDates(rightDate, leftDate);
      case SORT_TITLE_A_Z:
        return compareTitles(left.title, right.title);
      case SORT_TITLE_Z_A:
        return compareTitles(right.title, left.title);
      case SORT_RECENT_FIRST:
      default:
        return compareDates(leftDate, rightDate);
    }
  });
