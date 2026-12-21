export let normalizeFolderOrder = (items) => {
  if (!items || 0 === items.length) return items;
  let sorted = [...items].sort(
      (left, right) => (left.order || 0) - (right.order || 0),
    ),
    items4 = [],
    set = new Set(),
    callback2 = (value) => {
      if (!set.has(value.id)) {
        items4.push(value);
        set.add(value.id);
        sorted
          .filter((item) => item.parentID === value.id && !set.has(item.id))
          .forEach((item) => callback2(item));
      }
    };
  sorted.forEach((item) => {
    item.parentID || set.has(item.id) || callback2(item);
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
