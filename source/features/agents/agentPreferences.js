import { createPersistedState } from "../../services/storage/persistedState.js";

export const useDeletedCharacterIDs = createPersistedState(
  "useDeletedCharacterIDs",
);

export const useCharacterSettings = createPersistedState(
  "useCharacterSettings",
);

export const useCharacterListSortBy = createPersistedState(
  "useCharacterListSortBy",
);

export const usePinnedCharacterOrder = createPersistedState(
  "usePinnedCharacterOrder",
);

export const useCharacterListLayout = createPersistedState(
  "useCharacterListLayout",
);

export const usePinnedCharacterLayout = createPersistedState(
  "usePinnedCharacterLayout",
);

export const useMemorySettings = createPersistedState("useMemorySettings");
export const useDeletedMemoryIDs = createPersistedState("useDeletedMemoryIDs");
