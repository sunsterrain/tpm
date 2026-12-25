import { createPersistedState } from "../../services/storage/persistedState.js";

export const useCanvasPrompts = createPersistedState("useCanvasPrompts");
export const useFloatingToolbarPosition = createPersistedState(
  "useFloatingToolbarPosition",
);

export const useEnableFloatingToolbar = createPersistedState(
  "useEnableFloatingToolbar",
);

export const usePinArtifacts = createPersistedState("usePinArtifacts");
