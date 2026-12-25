import { createPersistedState } from "../../../services/storage/persistedState.js";

export const useFolderList = createPersistedState("useFolderList");
export const useChatUniqueTags = createPersistedState("useChatUniqeTags");
export const useDeletedFolderIDs = createPersistedState("useDeletedFolderIDs");
export const useSelectedChatSortOption = createPersistedState(
  "useSelectedChatSortOption",
);

export const useFolderCategoryExpanded = createPersistedState(
  "useFolderCategoryExpanded",
);

export const useSavedFolderOpenState = createPersistedState(
  "useSavedFolderOpenState",
);

export const useDeletedChatIDs = createPersistedState("useDeletedChatIDs");
export const useLastOpenedChatID = createPersistedState("useLastOpenedChatID");
export const useReopenPreviousChat = createPersistedState(
  "useReopenPreviousChat",
);

export const useAutoArchiveOldChats = createPersistedState(
  "useAutoArchiveOldChats",
);

export const useAutoDeleteArchivedChats = createPersistedState(
  "useAutoDeleteArchivedChats",
);
