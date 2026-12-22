export const normalizeFolderOrder = (items) => {
  if (!items || items.length === 0) return items;
  const sorted = [...items].sort(
    (left, right) => (left.order || 0) - (right.order || 0),
  );
  const items4 = [];
  const set = new Set();
  const callback2 = (value) => {
    if (!set.has(value.id)) {
      items4.push(value);
      set.add(value.id);
      sorted
        .filter((item) => item.parentID === value.id && !set.has(item.id))
        .forEach((item) => callback2(item));
    }
  };
  sorted.forEach((item) => {
    if (!(item.parentID || set.has(item.id))) {
      callback2(item);
    }
  });
  sorted.forEach((item) => {
    if (!set.has(item.id)) {
      items4.push(item);
      set.add(item.id);
    }
  });
  return items4.map((item, index) => ({
    ...item,
    order: index,
  }));
};
