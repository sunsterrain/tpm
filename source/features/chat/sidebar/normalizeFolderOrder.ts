import type { Folder } from "../../../shared/types";

export const normalizeFolderOrder = (items: any[]) => {
  if (!items || items.length === 0) return items;
  const orderedItems = [...items].sort((left, right) => (left.order || 0) - (right.order || 0));
  const orderedFolders: any[] = [];
  const visitedFolders = new Set<any>();
  const visitFolder = (folder: Folder) => {
    if (!visitedFolders.has(folder.id)) {
      orderedFolders.push(folder);
      visitedFolders.add(folder.id);
      orderedItems
        .filter((item) => item.parentID === folder.id && !visitedFolders.has(item.id))
        .forEach((item) => visitFolder(item));
    }
  };
  orderedItems.forEach((item) => {
    if (!(item.parentID || visitedFolders.has(item.id))) {
      visitFolder(item);
    }
  });
  orderedItems.forEach((item) => {
    if (!visitedFolders.has(item.id)) {
      orderedFolders.push(item);
      visitedFolders.add(item.id);
    }
  });
  return orderedFolders.map((orderedFolder, index) => ({
    ...orderedFolder,
    order: index,
  }));
};
