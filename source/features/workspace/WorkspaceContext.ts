import { createContext, useContext } from "react";

import type { ChatWorkspaceView } from "./hooks/useChatWorkspaceView.ts";

/** Everything the chat workspace knows and can do; set once by `ChatWorkspace`. */
export const WorkspaceContext = createContext<ChatWorkspaceView | null>(null);

/** The workspace state and actions, for any component shown inside `ChatWorkspace`. */
export function useWorkspace(): ChatWorkspaceView {
  const workspace = useContext(WorkspaceContext);
  if (!workspace) throw new Error("useWorkspace must be used inside ChatWorkspace");
  return workspace;
}
