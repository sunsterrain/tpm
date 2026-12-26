import { asArray } from "../../../shared/utils/data.js";
import { i18n } from "@lingui/core";

// The ids of every folder below the given one.
export const collectDescendantFolderIDs = (id, folders) => {
  const folderIDs = [];
  for (const folder of folders.filter((childFolder) => childFolder.parentID === id)) {
    folderIDs.push(folder.id);
    folderIDs.push(...collectDescendantFolderIDs(folder.id, folders));
  }
  return folderIDs;
};

// Chats that are in no folder, or in one that no longer exists, end up under ROOT.
export const groupChatsByFolder = (filteredChats, folderList) => {
  const result = {
    ROOT: [],
  };
  for (const folder of asArray(folderList)) result[folder.id] = [];
  filteredChats.forEach((filteredChat) => {
    if (filteredChat.folderID && result[filteredChat.folderID]) {
      result[filteredChat.folderID].push(filteredChat);
    } else {
      result.ROOT.push(filteredChat);
    }
  });
  return result;
};

// Puts a new, empty subfolder after the folder's direct children and renumbers the order.
export const insertSubfolder = (folders, parentID, newFolderID) => {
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
