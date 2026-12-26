import { useState, useMemo, useCallback, useEffect } from "react";
import { groupChatsByFolder } from "./sidebarFolders.js";
import { buildFolderTree } from "../history/chatList.js";
import { asArray } from "../../../shared/utils/data.js";

/** Groups the filtered chats by folder and keeps the open chat within the part of its folder that is shown. */
export function useVisibleChats({
  filteredChats,
  folderList,
  savedFolderOpenState,
  searchText,
  tags,
  selectedModelIDs,
  viewArchivedChats,
  chats,
  chatID,
}) {
  const [visibleRangeByFolder, setVisibleRangeByFolder] = useState({});
  const [visibleChatIDs, setVisibleChatIDs] = useState([]);
  const chatsByFolder = useMemo(
    () => groupChatsByFolder(filteredChats, folderList),
    [filteredChats, folderList],
  );
  const folders = useMemo(
    () =>
      buildFolderTree(asArray(folderList)).map((item) => {
        const childrenCount = (chatsByFolder[item.id] || []).length + (item.children?.length || 0);
        return {
          ...item,
          childrenCount,
        };
      }),
    [folderList, chatsByFolder],
  );
  const areParentsOpen = useCallback(
    (childFolder) => {
      if (!childFolder.parentID) return true;
      const matchingFolder = folders.find((folder) => folder.id === childFolder.parentID);
      return (
        !matchingFolder ||
        (!!savedFolderOpenState[matchingFolder.id] && areParentsOpen(matchingFolder))
      );
    },
    [folders, savedFolderOpenState],
  );
  const visibleFolders = useMemo(
    () =>
      folders
        .filter((folder) => areParentsOpen(folder))
        .filter((folder) => {
          const folderChats = chatsByFolder[folder.id] || [];
          return (
            (!searchText && !tags.length && !selectedModelIDs.length && !viewArchivedChats) ||
            !!folderChats.length
          );
        }),
    [folders, chatsByFolder, areParentsOpen, searchText, tags, selectedModelIDs, viewArchivedChats],
  );
  const matchingChat = useMemo(() => chats.find((chat) => chat.id === chatID), [chats, chatID]);
  useEffect(() => {
    if (!matchingChat) return;
    const folderID =
      matchingChat.folderID && chatsByFolder[matchingChat.folderID]
        ? matchingChat.folderID
        : "ROOT";
    const index = (chatsByFolder[folderID] || [])?.findIndex((item) => item.id === matchingChat.id);
    if (index < 0) return;
    const { start = 0, end = 19 } = visibleRangeByFolder[folderID] || {};
    if (!(index >= start && index <= end)) {
      setVisibleRangeByFolder((previousRecord) => ({
        ...previousRecord,
        [folderID]: {
          start: index,
          end: Math.min(chatsByFolder[folderID].length - 1, index + 20),
        },
      }));
    }
  }, [chatsByFolder, matchingChat, visibleRangeByFolder]);
  useEffect(() => {
    setVisibleChatIDs(() =>
      [
        ...asArray(folderList).map((folder) => chatsByFolder[folder.id] || []),
        chatsByFolder.ROOT || [],
      ]
        .flat()
        .map((item) => item.id),
    );
  }, [chatsByFolder, folderList]);
  return {
    visibleRangeByFolder,
    setVisibleRangeByFolder,
    visibleChatIDs,
    chatsByFolder,
    folders,
    visibleFolders,
  };
}
