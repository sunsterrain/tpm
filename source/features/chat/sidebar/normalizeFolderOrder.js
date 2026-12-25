export const normalizeFolderOrder = (items) => {
  if (!items || items.length === 0) return items;
  const sorted = [...items].sort(
    (left, right) => (left.order || 0) - (right.order || 0),
  );
  const orderedFolders = [];
  const set = new Set();
  const visitFolder = (folder) => {
    if (!set.has(folder.id)) {
      orderedFolders.push(folder);
      set.add(folder.id);
      sorted
        .filter((item) => item.parentID === folder.id && !set.has(item.id))
        .forEach((item) => visitFolder(item));
    }
  };
  sorted.forEach((item) => {
    if (!(item.parentID || set.has(item.id))) {
      visitFolder(item);
    }
  });
  sorted.forEach((item) => {
    if (!set.has(item.id)) {
      orderedFolders.push(item);
      set.add(item.id);
    }
  });
  return orderedFolders.map((orderedFolder, index) => ({
    ...orderedFolder,
    order: index,
  }));
};
