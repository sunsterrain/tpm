import { asArray } from "../../../shared/utils/data.ts";
import { i18n } from "@lingui/core";

// The ids of every folder below the given one.
export const collectDescendantFolderIDs = (id: string, folders: any) => {
  const folderIDs: any[] = [];
  for (const folder of folders.filter((childFolder: any) => childFolder.parentID === id)) {
    folderIDs.push(folder.id);
    folderIDs.push(...collectDescendantFolderIDs(folder.id, folders));
  }
  return folderIDs;
};

// Chats that are in no folder, or in one that no longer exists, end up under ROOT.
export const groupChatsByFolder = (filteredChats: any, folderList: any) => {
  const result: Record<string, any> = {
    ROOT: [],
  };
  for (const folder of asArray(folderList) as any[]) result[folder.id] = [];
  filteredChats.forEach((filteredChat: any) => {
    if (filteredChat.folderID && result[filteredChat.folderID]) {
      result[filteredChat.folderID].push(filteredChat);
    } else {
      result.ROOT.push(filteredChat);
    }
  });
  return result;
};

// Puts a new, empty subfolder after the folder's direct children and renumbers the order.
export const insertSubfolder = (folders: any, parentID: any, newFolderID: any) => {
  const newFolder = {
    id: newFolderID,
    title: i18n._({
      id: "cD8LMQ" /* New Subfolder */,
    }),
    createdAt: new Date(),
    updatedAt: new Date(),
    syncedAt: null,
    parentID,
  };
  const orderedFolders = [...folders].sort((left, right) => (left.order || 0) - (right.order || 0));
  const parentIndex = orderedFolders.findIndex((folder) => folder.id === parentID);
  let insertAt = 0;
  if (parentIndex !== -1) {
    insertAt = parentIndex + 1;
    while (insertAt < orderedFolders.length && orderedFolders[insertAt].parentID === parentID)
      insertAt++;
  }
  return [...orderedFolders.slice(0, insertAt), newFolder, ...orderedFolders.slice(insertAt)].map(
    (folder, order) => ({ ...folder, order }),
  );
};
