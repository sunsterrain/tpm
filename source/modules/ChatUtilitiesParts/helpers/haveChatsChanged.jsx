export function haveChatsChanged(items, items2) {
  if (items.length !== items2.length) return true;
  if (items.length === 0) return false;
  let map = new Map();
  for (let item of items)
    if (!item || item.id == null || item.updatedAt == null) {
      console.warn(
        "Malformed chat object detected in oldChats during comparison:",
        item,
      );
      return true;
    } else map.set(item.id, item.updatedAt);
  for (let item of items2)
    if (!item || item.id == null || item.updatedAt == null) {
      console.warn(
        "Malformed chat object detected in newChats during comparison:",
        item,
      );
      return true;
    } else {
      let value2 = map.get(item.id);
      if (value2 === undefined) return true;
      let timestamp = new Date(value2).getTime(),
        timestamp2 = new Date(item.updatedAt).getTime();
      if (isNaN(timestamp) || isNaN(timestamp2)) {
        console.warn("Invalid Date format encountered during comparison:", {
          oldUpdatedAt: value2,
          newUpdatedAt: item.updatedAt,
        });
        if (String(value2) !== String(item.updatedAt)) return true;
      } else if (timestamp !== timestamp2) return true;
    }
  return false;
}
