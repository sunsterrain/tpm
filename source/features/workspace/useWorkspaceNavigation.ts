import { isWideViewport } from "../../shared/utils/browser.ts";
import { isChatFeatureEnabled } from "../chat/chatFeatures.ts";
import { useWorkspace } from "./WorkspaceContext.ts";
import type { Dispatch, SetStateAction } from "react";

export interface WorkspaceNavigationBarProps {
  sidebarOpen: boolean;
  setSidebarOpen: Dispatch<SetStateAction<boolean>>;
}

export function useWorkspaceNavigation({
  sidebarOpen,
  setSidebarOpen,
}: WorkspaceNavigationBarProps) {
  const {
    hostConfig,
    currentTab,
    workspaceActions,
    workspaceSession,
    chatID,
    setIsBackupSyncDialogOpen,
    setOpenCloudLoginPopup,
    setTarget,
    setOpenBuy,
    licensePayload,
    setOpenSupportPopup,
    setOpenAPIKeysPopup,
    hasValidActiveProvider,
  } = useWorkspace();
  return {
    onNewChatRequested: workspaceSession.chatActions.handleNewChatRequested,
    expandedMode: sidebarOpen || !isWideViewport(),
    onOpenSidebar: () => setSidebarOpen(true),
    currentTab,
    onClickChat: () => {
      workspaceSession.chatActions.updateCurrentTab("chat");
      if (chatID) {
        window.history.replaceState({}, undefined as any, "#chat=" + chatID);
      }
    },
    setOpenCharacterList: () => workspaceSession.chatActions.updateCurrentTab("agents"),
    setOpenGlobalModelSettings: () => workspaceSession.chatActions.updateCurrentTab("models"),
    openPluginsSettings: () => workspaceSession.chatActions.updateCurrentTab("plugins"),
    onClickTeams: () => workspaceSession.chatActions.updateCurrentTab("teams"),
    onClickTestPage: () => workspaceSession.chatActions.updateCurrentTab("test"),
    onClickFiles: () => workspaceSession.chatActions.updateCurrentTab("files"),
    onClickMemories: () => workspaceSession.chatActions.updateCurrentTab("memories"),
    onClickSettings: () => workspaceSession.chatActions.updateCurrentTab("settings"),
    hostConfig,
    setIsBackupSyncDialogOpen,
    setOpenCloudLoginPopup,
    setOpenAccountPopup: setTarget,
    setOpenBuy,
    licensePayload,
    setOpenSupportPopup,
    setOpenAPIKeysPopup,
    hasAPIKey: hasValidActiveProvider,
    showAgentsTab:
      isChatFeatureEnabled("pickCharacters", hostConfig.chatFeatures) &&
      !workspaceActions.orgForcedCharacter,
    setOpenPrompts: () => workspaceSession.chatActions.updateCurrentTab("prompts"),
    onExpand: () => setSidebarOpen(true),
  };
}
