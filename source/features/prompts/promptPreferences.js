import { createPersistedState } from "../../services/storage/persistedState.js";

export const usePromptSettings = createPersistedState("usePromptSettings");
export const useDeletedPromptIDs = createPersistedState("useDeletedPromptIDs");
export const usePromptLibrarySortBy = createPersistedState(
  "usePromptLibrarySortBy",
);

export const usePromptListLayout = createPersistedState("usePromptListLayout");
