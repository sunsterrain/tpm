import type { Folder } from "../../../shared/types";
import type { Chat } from "../../../shared/types";
import { useState, useMemo, useCallback, useEffect } from "react";
import { groupChatsByFolder } from "./sidebarFolders.ts";
import { buildFolderTree } from "../history/chatList.ts";
import { asArray } from "../../../shared/utils/data.ts";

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
}: {
  filteredChats: Chat[];
  folderList: Folder[];
  savedFolderOpenState: Record<string, boolean>;
  searchText: string;
  tags: string[];
  selectedModelIDs: string[];
  viewArchivedChats: boolean;
  chats: Chat[];
  chatID: string;
}) {
  const [visibleRangeByFolder, setVisibleRangeByFolder] = useState<Record<string, any>>({});
  const [visibleChatIDs, setVisibleChatIDs] = useState<string[]>([]);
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
    (childFolder: any): any => {
      if (!childFolder.parentID) return true;
      const matchingFolder = folders.find((folder: Folder) => folder.id === childFolder.parentID);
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
        .filter((folder: Folder) => areParentsOpen(folder))
        .filter((folder: Folder) => {
          const folderChats = chatsByFolder[folder.id] || [];
          return (
            (!searchText && !tags.length && !selectedModelIDs.length && !viewArchivedChats) ||
            !!folderChats.length
          );
        }),
    [folders, chatsByFolder, areParentsOpen, searchText, tags, selectedModelIDs, viewArchivedChats],
  );
  const matchingChat = useMemo(
    () => chats.find((chat: Chat) => chat.id === chatID),
    [chats, chatID],
  );
  useEffect(() => {
    if (!matchingChat) return;
    const folderID =
      matchingChat.folderID && chatsByFolder[matchingChat.folderID]
        ? matchingChat.folderID
        : "ROOT";
    const index = (chatsByFolder[folderID] || [])?.findIndex(
      (item: any) => item.id === matchingChat.id,
    );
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
        ...asArray(folderList).map((folder: Folder) => chatsByFolder[folder.id] || []),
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
