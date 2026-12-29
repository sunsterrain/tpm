import { createPersistedState } from "../../services/storage/persistedState.ts";

export const usePromptSettings = createPersistedState<Record<string, any>>("usePromptSettings");
export const useDeletedPromptIDs = createPersistedState<string[]>("useDeletedPromptIDs");
export const usePromptLibrarySortBy = createPersistedState<string>("usePromptLibrarySortBy");

export const usePromptListLayout = createPersistedState<string>("usePromptListLayout");
