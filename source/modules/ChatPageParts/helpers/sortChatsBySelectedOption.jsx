export let SORT_RECENT_FIRST = "opt-recent-chats-first";
let SORT_OLDEST_FIRST = "opt-oldest-chats-first";
export { SORT_OLDEST_FIRST };
let SORT_TITLE_A_Z = "opt-title-a-z";
export { SORT_TITLE_A_Z };
let SORT_TITLE_Z_A = "opt-title-z-a";
export { SORT_TITLE_Z_A };
export let sortChatsBySelectedOption = (items, value) => {
  let callback2 = (value2, value3) =>
      !value2 && value3
        ? 1
        : value2 && !value3
          ? -1
          : new Date(value3).getTime() - new Date(value2).getTime(),
    callback3 = (title, title2) => (title || "").localeCompare(title2 || "");
  return [...items].sort((left, right) => {
    if (!left.favoritedAt && right.favoritedAt) return 1;
    if (left.favoritedAt && !right.favoritedAt) return -1;
    let lastMessageCreatedAt = left.lastMessageCreatedAt ?? left.updatedAt,
      lastMessageCreatedAt2 = right.lastMessageCreatedAt ?? right.updatedAt;
    switch (value) {
      case SORT_RECENT_FIRST:
        return callback2(lastMessageCreatedAt, lastMessageCreatedAt2);
      case SORT_OLDEST_FIRST:
        return callback2(lastMessageCreatedAt2, lastMessageCreatedAt);
      case SORT_TITLE_A_Z:
        return callback3(left.title, right.title);
      case SORT_TITLE_Z_A:
        return callback3(right.title, left.title);
      default:
        return callback2(lastMessageCreatedAt, lastMessageCreatedAt2);
    }
  });
};
