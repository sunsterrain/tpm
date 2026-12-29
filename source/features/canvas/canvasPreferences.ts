import { createPersistedState } from "../../services/storage/persistedState.ts";

export const useCanvasPrompts = createPersistedState<Record<string, any>>("useCanvasPrompts");
export const useFloatingToolbarPosition = createPersistedState<string>("useFloatingToolbarPosition");

export const useEnableFloatingToolbar = createPersistedState<boolean>("useEnableFloatingToolbar");

export const usePinArtifacts = createPersistedState<boolean>("usePinArtifacts");
