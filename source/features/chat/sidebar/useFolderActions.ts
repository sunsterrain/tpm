import {
  useFolderList,
  useDeletedFolderIDs,
  useSavedFolderOpenState,
} from "../history/chatListPreferences.ts";
import { useCallback, useState } from "react";
import { normalizeFolderOrder } from "./normalizeFolderOrder.ts";
import { asArray } from "../../../shared/utils/data.ts";
import { collectDescendantFolderIDs, insertSubfolder } from "./sidebarFolders.ts";
import { v4 as uuidv4 } from "uuid";
import type { ChatListItem, Folder, Chat } from "../../../shared/types";

/** The saved folder list and everything the sidebar can do with a folder: move, rename, add, delete. */
export function useFolderActions({
  moveChatsToFolder,
  listedChats,
  onDeleteChats,
}: {
  moveChatsToFolder: (value: string[], value2: string | null) => void;
  listedChats: Chat[];
  onDeleteChats: (...args: any[]) => any;
}) {
  const [folderList, setFolderList] = useFolderList([]);
  const updateFolderList = useCallback(
    (
      nextFolderList:
        | ((items: any) => any)
        | ((items: any) => any[])
        | unknown[]
        | ((folders: any) => Record<string, any>[]),
    ) => {
      setFolderList((previousFolderList) =>
        normalizeFolderOrder(
          typeof nextFolderList == "function" ? nextFolderList(previousFolderList) : nextFolderList,
        ),
      );
    },
    [setFolderList],
  );
  const [deletedFolderIDs, setDeletedFolderIDs] = useDeletedFolderIDs([]);
  const [savedFolderOpenState, setSavedFolderOpenState] = useSavedFolderOpenState({});
  const [folderPicker, setFolderPicker] = useState<{
    onFolderSelected: (targetFolderID: string) => Promise<void>;
    excludedFolderIDs: string[];
  } | null>(null);
  const [folderDeletion, setFolderDeletion] = useState<{
    folder: Folder;
    onConfirmed: () => void;
  } | null>(null);
  const [newFolderIDs, setNewFolderIDs] = useState(new Set<any>());
  const moveToFolder = useCallback(
    ({
      onFolderSelected,
      excludedFolderIDs = [],
    }: {
      onFolderSelected: (targetFolderID: string) => Promise<void>;
      excludedFolderIDs?: string[];
    }) => {
      setFolderPicker({
        onFolderSelected,
        excludedFolderIDs,
      });
    },
    [],
  );
  const handleMoveToFolder = useCallback(
    (listedChat: ChatListItem) => {
      moveToFolder({
        onFolderSelected: async (targetFolderID: string) => {
          await moveChatsToFolder(
            [listedChat.id],
            targetFolderID === "ROOT" ? null : targetFolderID,
          );
        },
      });
    },
    [moveToFolder, moveChatsToFolder],
  );
  const moveFolder = useCallback(
    (id: string, parentID: string) => {
      updateFolderList((items) => {
        const index = asArray(items).findIndex((item: any) => item.id === id);
        if (index === -1) return items;
        const updatedFolders = [...items];
        updatedFolders[index] = {
          ...updatedFolders[index],
          parentID: parentID === "ROOT" ? null : parentID,
          updatedAt: new Date(),
          syncedAt: null,
        };
        return updatedFolders;
      });
    },
    [updateFolderList],
  );
  const onMoveToFolder = useCallback(
    (folder: Folder) => {
      const descendantIDs = collectDescendantFolderIDs(folder.id, asArray(folderList));
      moveToFolder({
        onFolderSelected: async (targetFolderID: string) => {
          moveFolder(folder.id, targetFolderID);
        },
        excludedFolderIDs: [folder.id, ...descendantIDs],
      });
    },
    [moveToFolder, moveFolder, folderList],
  );
  const handleFolderSelected = useCallback(
    async (folderID: string) => {
      if (folderPicker?.onFolderSelected) {
        await folderPicker.onFolderSelected(folderID);
      }
      setFolderPicker(null);
    },
    [folderPicker],
  );
  const handleEdit = (folder: Folder) => {
    updateFolderList((items) => {
      const index = asArray(items).findIndex((item: any) => item.id === folder.id);
      const updatedFolders = [...items];
      updatedFolders[index] = {
        ...folder,
        updatedAt: new Date(),
        syncedAt: null,
      };
      return updatedFolders;
    });
  };
  const getDeletionCounts = useCallback(
    (id: string) => {
      const folderIDs = [id, ...collectDescendantFolderIDs(id, asArray(folderList))];
      const visibleChats = listedChats.filter((getChat) => folderIDs.includes(getChat.folderID));
      const subfoldersCount = folderIDs.length - 1;
      return {
        chatsCount: visibleChats.length,
        subfoldersCount,
      };
    },
    [folderList, listedChats],
  );
  const deleteFolder = useCallback(
    (id: string) => {
      const folderIDs = [id, ...collectDescendantFolderIDs(id, asArray(folderList))];
      setDeletedFolderIDs((previousDeletedFolderIDs: string[]) => [
        ...previousDeletedFolderIDs,
        ...folderIDs,
      ]);
      updateFolderList(asArray(folderList).filter((folder) => !folderIDs.includes(folder.id)));
      const selectedDeletableChatIDs = listedChats
        .filter((getChat) => folderIDs.includes(getChat.folderID))
        .map((getChat) => getChat.id);
      if (selectedDeletableChatIDs.length > 0) {
        onDeleteChats(selectedDeletableChatIDs);
      }
    },
    [folderList, listedChats, onDeleteChats, setDeletedFolderIDs, updateFolderList],
  );
  const handleDeleteFolder = useCallback(
    (folder: Folder) => {
      const deletionCounts = getDeletionCounts(folder.id);
      if (deletionCounts.chatsCount === 0 && deletionCounts.subfoldersCount === 0) {
        deleteFolder(folder.id);
      } else {
        setFolderDeletion({
          folder,
          onConfirmed: () => {
            deleteFolder(folder.id);
          },
        });
      }
    },
    [getDeletionCounts, deleteFolder],
  );
  const addSubfolder = (parentID: string) => {
    const newFolderID = "fo-" + uuidv4();
    updateFolderList((folders) => insertSubfolder(folders, parentID, newFolderID));
    setSavedFolderOpenState((previousSavedFolderOpenState) => ({
      ...previousSavedFolderOpenState,
      [parentID]: true,
    }));
    setNewFolderIDs((previousState) => new Set([...previousState, newFolderID]));
  };
  const forgetNewFolder = (folderID: string) => {
    setNewFolderIDs((previousState) => {
      const previousStateSet = new Set(previousState);
      previousStateSet.delete(folderID);
      return previousStateSet;
    });
  };
  return {
    folderList,
    updateFolderList,
    savedFolderOpenState,
    setSavedFolderOpenState,
    folderPicker,
    setFolderPicker,
    folderDeletion,
    setFolderDeletion,
    newFolderIDs,
    setNewFolderIDs,
    moveToFolder,
    handleMoveToFolder,
    onMoveToFolder,
    handleFolderSelected,
    handleEdit,
    getDeletionCounts,
    handleDeleteFolder,
    addSubfolder,
    forgetNewFolder,
  };
}
