import {
  useFolderList,
  useDeletedFolderIDs,
  useSavedFolderOpenState,
} from "../history/chatListPreferences.js";
import { useCallback, useState } from "react";
import { normalizeFolderOrder } from "./normalizeFolderOrder.js";
import { asArray } from "../../../shared/utils/data.js";
import { collectDescendantFolderIDs, insertSubfolder } from "./sidebarFolders.js";
import { v4 as uuidv4 } from "uuid";

/** The saved folder list and everything the sidebar can do with a folder: move, rename, add, delete. */
export function useFolderActions({ moveChatsToFolder, listedChats, onDeleteChats }) {
  const [folderList, setFolderList] = useFolderList([]);
  const updateFolderList = useCallback(
    (nextFolderList) => {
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
  const [folderPicker, setFolderPicker] = useState(null);
  const [folderDeletion, setFolderDeletion] = useState(null);
  const [newFolderIDs, setNewFolderIDs] = useState(new Set());
  const moveToFolder = useCallback(({ onFolderSelected, excludedFolderIDs = [] }) => {
    setFolderPicker({
      onFolderSelected,
      excludedFolderIDs,
    });
  }, []);
  const handleMoveToFolder = useCallback(
    (listedChat) => {
      moveToFolder({
        onFolderSelected: async (targetFolderID) => {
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
    (id, parentID) => {
      updateFolderList((items) => {
        const index = asArray(items).findIndex((item) => item.id === id);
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
    (folder) => {
      const descendantIDs = collectDescendantFolderIDs(folder.id, asArray(folderList));
      moveToFolder({
        onFolderSelected: async (targetFolderID) => {
          moveFolder(folder.id, targetFolderID);
        },
        excludedFolderIDs: [folder.id, ...descendantIDs],
      });
    },
    [moveToFolder, moveFolder, folderList],
  );
  const handleFolderSelected = useCallback(
    async (folderID) => {
      if (folderPicker?.onFolderSelected) {
        await folderPicker.onFolderSelected(folderID);
      }
      setFolderPicker(null);
    },
    [folderPicker],
  );
  const handleEdit = (folder) => {
    updateFolderList((items) => {
      const index = asArray(items).findIndex((item) => item.id === folder.id);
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
    (id) => {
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
    (id) => {
      const folderIDs = [id, ...collectDescendantFolderIDs(id, asArray(folderList))];
      setDeletedFolderIDs((previousDeletedFolderIDs) => [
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
    (folder) => {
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
  const addSubfolder = (parentID) => {
    const newFolderID = "fo-" + uuidv4();
    updateFolderList((folders) => insertSubfolder(folders, parentID, newFolderID));
    setSavedFolderOpenState((previousSavedFolderOpenState) => ({
      ...previousSavedFolderOpenState,
      [parentID]: true,
    }));
    setNewFolderIDs((previousState) => new Set([...previousState, newFolderID]));
  };
  const forgetNewFolder = (folderID) => {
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
