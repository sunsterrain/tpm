import { isWideViewport } from "../../shared/utils/browser.js";
import { isChatFeatureEnabled } from "../chat/chatFeatures.js";
import { WorkspaceBar } from "./WorkspaceBar.jsx";

/** The narrow bar with the main tabs, wired to the workspace state. */
export function WorkspaceNavigationBar({ workspace, sidebarOpen, setSidebarOpen }) {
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
          window.history.replaceState({}, undefined, "#chat=" + chatID);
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
