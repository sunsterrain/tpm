import { isWideViewport } from "../../shared/utils/browser.ts";
import { isChatFeatureEnabled } from "../chat/chatFeatures.ts";
import { WorkspaceBar } from "./WorkspaceBar.tsx";
import type { useChatWorkspaceView } from "./hooks/useChatWorkspaceView.ts";
import type { Dispatch, SetStateAction } from "react";

interface WorkspaceNavigationBarProps {
  workspace: ReturnType<typeof useChatWorkspaceView>;
  sidebarOpen: boolean;
  setSidebarOpen: Dispatch<SetStateAction<boolean>>;
}

/** The narrow bar with the main tabs, wired to the workspace state. */
export function WorkspaceNavigationBar({
  workspace,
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
  } = workspace;
  return (
    <WorkspaceBar
      onNewChatRequested={workspaceSession.chatActions.handleNewChatRequested}
      expandedMode={sidebarOpen || !isWideViewport()}
      onOpenSidebar={() => setSidebarOpen(true)}
      currentTab={currentTab}
      onClickChat={() => {
        workspaceSession.chatActions.updateCurrentTab("chat");
        if (chatID) {
          window.history.replaceState({}, undefined as any, "#chat=" + chatID);
        }
      }}
      setOpenCharacterList={() => workspaceSession.chatActions.updateCurrentTab("agents")}
      setOpenGlobalModelSettings={() => workspaceSession.chatActions.updateCurrentTab("models")}
      openPluginsSettings={() => workspaceSession.chatActions.updateCurrentTab("plugins")}
      onClickTeams={() => workspaceSession.chatActions.updateCurrentTab("teams")}
      onClickTestPage={() => workspaceSession.chatActions.updateCurrentTab("test")}
      onClickFiles={() => workspaceSession.chatActions.updateCurrentTab("files")}
      onClickMemories={() => workspaceSession.chatActions.updateCurrentTab("memories")}
      onClickSettings={() => workspaceSession.chatActions.updateCurrentTab("settings")}
      hostConfig={hostConfig}
      setIsBackupSyncDialogOpen={setIsBackupSyncDialogOpen}
      setOpenCloudLoginPopup={setOpenCloudLoginPopup}
      setOpenAccountPopup={setTarget}
      setOpenBuy={setOpenBuy}
      licensePayload={licensePayload}
      setOpenSupportPopup={setOpenSupportPopup}
      setOpenAPIKeysPopup={setOpenAPIKeysPopup}
      hasAPIKey={hasValidActiveProvider}
      showAgentsTab={
        isChatFeatureEnabled("pickCharacters", hostConfig.chatFeatures) &&
        !workspaceActions.orgForcedCharacter
      }
      setOpenPrompts={() => workspaceSession.chatActions.updateCurrentTab("prompts")}
      onExpand={() => setSidebarOpen(true)}
    />
  );
}
