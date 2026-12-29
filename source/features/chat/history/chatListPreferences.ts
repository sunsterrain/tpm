import { createPersistedState } from "../../../services/storage/persistedState.ts";
import type { Folder } from "../../../shared/types";

export const useFolderList = createPersistedState<Folder[]>("useFolderList");
export const useChatUniqueTags =
  createPersistedState<{ id: string; name: string }[]>("useChatUniqeTags");
export const useDeletedFolderIDs = createPersistedState<string[]>("useDeletedFolderIDs");
export const useSelectedChatSortOption = createPersistedState<string>("useSelectedChatSortOption");

export const useFolderCategoryExpanded = createPersistedState<boolean>("useFolderCategoryExpanded");

export const useSavedFolderOpenState =
  createPersistedState<Record<string, boolean>>("useSavedFolderOpenState");

export const useDeletedChatIDs = createPersistedState<string[]>("useDeletedChatIDs");
export const useLastOpenedChatID = createPersistedState<string | null | undefined>(
  "useLastOpenedChatID",
);
export const useReopenPreviousChat = createPersistedState<boolean>("useReopenPreviousChat");

export const useAutoArchiveOldChats = createPersistedState<number | string>(
  "useAutoArchiveOldChats",
);

export const useAutoDeleteArchivedChats = createPersistedState<number | string>(
  "useAutoDeleteArchivedChats",
);
