export function haveChatsChanged(items, allChats) {
  if (items.length !== allChats.length) return true;
  if (items.length === 0) return false;
  const map = new Map();
  for (const item of items) {
    if (!item || item.id == null || item.updatedAt == null) {
      console.warn(
        "Malformed chat object detected in oldChats during comparison:",
        item,
      );
      return true;
    } else map.set(item.id, item.updatedAt);
  }
  for (const chat of allChats) {
    if (!chat || chat.id == null || chat.updatedAt == null) {
      console.warn(
        "Malformed chat object detected in newChats during comparison:",
        chat,
      );
      return true;
    } else {
      const oldUpdatedAt = map.get(chat.id);
      if (oldUpdatedAt === undefined) return true;
      const timestamp = new Date(oldUpdatedAt).getTime();
      const timestamp2 = new Date(chat.updatedAt).getTime();
      if (isNaN(timestamp) || isNaN(timestamp2)) {
        console.warn("Invalid Date format encountered during comparison:", {
          oldUpdatedAt,
          newUpdatedAt: chat.updatedAt,
        });
        if (String(oldUpdatedAt) !== String(chat.updatedAt)) return true;
      } else if (timestamp !== timestamp2) return true;
    }
  }
  return false;
}
