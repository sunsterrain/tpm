import { useWorkspace } from "./WorkspaceContext.ts";
import { WorkspaceNavigationBar } from "./WorkspaceNavigationBar.tsx";
import { WorkspaceChatSidebar } from "./WorkspaceChatSidebar.tsx";
import { WorkspaceMain } from "./WorkspaceMain.tsx";
import { WorkspaceDialogs } from "./WorkspaceDialogs.tsx";

import { PageMetadata } from "../marketing/PageMetadata.tsx";
import { Navigation } from "../marketing/Navigation.tsx";
import { isChatFeatureEnabled } from "../chat/chatFeatures.ts";

export function WorkspaceLayout() {
  const {
    hostConfig,
    showNotification,
    chatTitle,
    currentTab,
    workspaceActions,
    isWorkspaceReady,
  } = useWorkspace();

  return (
    <div className="custom-theme">
      {hostConfig.hosted ? (
        <PageMetadata
          showNotification={showNotification}
          hostConfig={hostConfig}
          title={chatTitle ? `${chatTitle} - ${hostConfig?.name || "TypingMind.com"}` : undefined}
          key="hosted"
        />
      ) : (
        <PageMetadata
          showNotification={showNotification}
          title={chatTitle ? `${chatTitle} - ${hostConfig?.name || "TypingMind.com"}` : undefined}
          key="cloud"
        />
      )}
      <Navigation
        currentTab={currentTab}
        showNav={isChatFeatureEnabled("navBar", hostConfig.chatFeatures)}
        showWorkspaceBar={workspaceActions.isChatFeatureEnabledResult}
        renderWorkspace={
          isWorkspaceReady && workspaceActions.isChatFeatureEnabledResult
            ? ({ sidebarOpen, setSidebarOpen }) => (
                <WorkspaceNavigationBar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
              )
            : null
        }
        renderNav={
          currentTab === "chat"
            ? ({ setSidebarOpen }) => <WorkspaceChatSidebar setSidebarOpen={setSidebarOpen} />
            : null
        }
      >
        {(sidebar) => <WorkspaceMain {...sidebar} />}
      </Navigation>
      <WorkspaceDialogs />
    </div>
  );
}
