export let SORT_RECENT_FIRST = "opt-recent-chats-first";
export let text3 = "opt-oldest-chats-first";
export let text4 = "opt-title-a-z";
export let text5 = "opt-title-z-a";
export let sortChatsBySelectedOption = (items, value) => {
  let callback2 = (value2, value3) =>
      !value2 && value3
        ? 1
        : value2 && !value3
          ? -1
          : new Date(value3).getTime() - new Date(value2).getTime(),
    callback3 = (value2, value3) => (value2 || "").localeCompare(value3 || "");
  return [...items].sort((left, right) => {
    if (!left.favoritedAt && right.favoritedAt) return 1;
    if (left.favoritedAt && !right.favoritedAt) return -1;
    let lastMessageCreatedAt = left.lastMessageCreatedAt ?? left.updatedAt,
      lastMessageCreatedAt2 = right.lastMessageCreatedAt ?? right.updatedAt;
    switch (value) {
      case SORT_RECENT_FIRST:
        return callback2(lastMessageCreatedAt, lastMessageCreatedAt2);
      case text3:
        return callback2(lastMessageCreatedAt2, lastMessageCreatedAt);
      case text4:
        return callback3(left.title, right.title);
      case text5:
        return callback3(right.title, left.title);
      default:
        return callback2(lastMessageCreatedAt, lastMessageCreatedAt2);
    }
  });
};
