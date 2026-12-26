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

/** The saved folder list and everything the sidebar can do with a folder: move, rename, add, delete. */
export function useFolderActions({
  moveChatsToFolder,
  listedChats,
  onDeleteChats,
}: {
  moveChatsToFolder: any;
  listedChats: any;
  onDeleteChats: (...args: any[]) => any;
}) {
  const [folderList, setFolderList] = useFolderList([]);
  const updateFolderList = useCallback(
    (nextFolderList: any) => {
      setFolderList((previousFolderList: any) =>
        normalizeFolderOrder(
          typeof nextFolderList == "function" ? nextFolderList(previousFolderList) : nextFolderList,
        ),
      );
    },
    [setFolderList],
  );
  const [deletedFolderIDs, setDeletedFolderIDs] = useDeletedFolderIDs([]);
  const [savedFolderOpenState, setSavedFolderOpenState] = useSavedFolderOpenState({});
  const [folderPicker, setFolderPicker] = useState<any>(null);
  const [folderDeletion, setFolderDeletion] = useState<any>(null);
  const [newFolderIDs, setNewFolderIDs] = useState(new Set<any>());
  const moveToFolder = useCallback(
    ({
      onFolderSelected,
      excludedFolderIDs = [],
    }: {
      onFolderSelected: (...args: any[]) => any;
      excludedFolderIDs?: any;
    }) => {
      setFolderPicker({
        onFolderSelected,
        excludedFolderIDs,
      });
    },
    [],
  );
  const handleMoveToFolder = useCallback(
    (listedChat: any) => {
      moveToFolder({
        onFolderSelected: async (targetFolderID: any) => {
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
    (id: string, parentID: any) => {
      updateFolderList((items: any) => {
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
    (folder: any) => {
      const descendantIDs = collectDescendantFolderIDs(folder.id, asArray(folderList));
      moveToFolder({
        onFolderSelected: async (targetFolderID: any) => {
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
  const handleEdit = (folder: any) => {
    updateFolderList((items: any) => {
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
      const visibleChats = listedChats.filter((getChat: any) =>
        folderIDs.includes(getChat.folderID),
      );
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
      setDeletedFolderIDs((previousDeletedFolderIDs: any) => [
        ...previousDeletedFolderIDs,
        ...folderIDs,
      ]);
      updateFolderList(asArray(folderList).filter((folder: any) => !folderIDs.includes(folder.id)));
      const selectedDeletableChatIDs = listedChats
        .filter((getChat: any) => folderIDs.includes(getChat.folderID))
        .map((getChat: any) => getChat.id);
      if (selectedDeletableChatIDs.length > 0) {
        onDeleteChats(selectedDeletableChatIDs);
      }
    },
    [folderList, listedChats, onDeleteChats, setDeletedFolderIDs, updateFolderList],
  );
  const handleDeleteFolder = useCallback(
    (folder: any) => {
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
  const addSubfolder = (parentID: any) => {
    const newFolderID = "fo-" + uuidv4();
    updateFolderList((folders: any) => insertSubfolder(folders, parentID, newFolderID));
    setSavedFolderOpenState((previousSavedFolderOpenState: any) => ({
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
