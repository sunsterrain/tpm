export const SORT_RECENT_FIRST = "opt-recent-chats-first";
const SORT_OLDEST_FIRST = "opt-oldest-chats-first";
export { SORT_OLDEST_FIRST };
const SORT_TITLE_A_Z = "opt-title-a-z";
export { SORT_TITLE_A_Z };
const SORT_TITLE_Z_A = "opt-title-z-a";
export { SORT_TITLE_Z_A };
export const sortChatsBySelectedOption = (items, selectedChatSortOption) => {
  const compareDates = (lastMessageCreatedAt, lastMessageCreatedAt2) =>
    !lastMessageCreatedAt && lastMessageCreatedAt2
      ? 1
      : lastMessageCreatedAt && !lastMessageCreatedAt2
        ? -1
        : new Date(lastMessageCreatedAt2).getTime() -
          new Date(lastMessageCreatedAt).getTime();
  const handleLocaleCompare = (title, title2) =>
    (title || "").localeCompare(title2 || "");
  return [...items].sort((left, right) => {
    if (!left.favoritedAt && right.favoritedAt) return 1;
    if (left.favoritedAt && !right.favoritedAt) return -1;
    const lastMessageCreatedAt = left.lastMessageCreatedAt ?? left.updatedAt;
    const lastMessageCreatedAt2 = right.lastMessageCreatedAt ?? right.updatedAt;
    switch (selectedChatSortOption) {
      case SORT_RECENT_FIRST:
        return compareDates(lastMessageCreatedAt, lastMessageCreatedAt2);
      case SORT_OLDEST_FIRST:
        return compareDates(lastMessageCreatedAt2, lastMessageCreatedAt);
      case SORT_TITLE_A_Z:
        return handleLocaleCompare(left.title, right.title);
      case SORT_TITLE_Z_A:
        return handleLocaleCompare(right.title, left.title);
      default:
        return compareDates(lastMessageCreatedAt, lastMessageCreatedAt2);
    }
  });
};
