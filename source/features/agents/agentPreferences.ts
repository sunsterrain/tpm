import { createPersistedState } from "../../services/storage/persistedState.ts";
import type { MemorySettings } from "../../shared/types";

export const useDeletedCharacterIDs = createPersistedState<string[]>("useDeletedCharacterIDs");

export const useCharacterSettings = createPersistedState<Record<string, any>>("useCharacterSettings");

export const useCharacterListSortBy = createPersistedState<string>("useCharacterListSortBy");

export const usePinnedCharacterOrder = createPersistedState<string[] | null>("usePinnedCharacterOrder");

export const useCharacterListLayout = createPersistedState<string>("useCharacterListLayout");

export const usePinnedCharacterLayout = createPersistedState<string>("usePinnedCharacterLayout");

export const useMemorySettings = createPersistedState<MemorySettings>("useMemorySettings");
export const useDeletedMemoryIDs = createPersistedState<string[]>("useDeletedMemoryIDs");
