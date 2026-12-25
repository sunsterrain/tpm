import { WorkspaceNavigationBar } from "./WorkspaceNavigationBar.jsx";
import { WorkspaceChatSidebar } from "./WorkspaceChatSidebar.jsx";
import { WorkspaceMain } from "./WorkspaceMain.jsx";
import { WorkspaceDialogs } from "./WorkspaceDialogs.jsx";

import { PageMetadata } from "../marketing/PageMetadata.jsx";
import { Navigation } from "../marketing/Navigation.jsx";
import { isChatFeatureEnabled } from "../chat/chatFeatures.js";

export function WorkspaceLayout({ workspace }) {
  const {
    hostConfig,
    showNotification,
    text: pageTitle,
    currentTab,
    workspaceActions,
    isWorkspaceReady,
  } = workspace;

  return (
    <div className="custom-theme">
      {hostConfig.hosted ? (
        <PageMetadata
          showNotification={showNotification}
          hostConfig={hostConfig}
          title={pageTitle ? `${pageTitle} - ${hostConfig?.name || "TypingMind.com"}` : undefined}
          key="hosted"
        />
      ) : (
        <PageMetadata
          showNotification={showNotification}
          title={pageTitle ? `${pageTitle} - ${hostConfig?.name || "TypingMind.com"}` : undefined}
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
                <WorkspaceNavigationBar
                  workspace={workspace}
                  sidebarOpen={sidebarOpen}
                  setSidebarOpen={setSidebarOpen}
                />
              )
            : null
        }
        renderNav={
          currentTab === "chat"
            ? ({ setSidebarOpen }) => (
                <WorkspaceChatSidebar workspace={workspace} setSidebarOpen={setSidebarOpen} />
              )
            : null
        }
      >
        {({ sidebarOpen, sidebarWidth, setSidebarOpen, closeDesktopSidebar }) => (
          <WorkspaceMain
            workspace={workspace}
            sidebarOpen={sidebarOpen}
            sidebarWidth={sidebarWidth}
            setSidebarOpen={setSidebarOpen}
            closeDesktopSidebar={closeDesktopSidebar}
          />
        )}
      </Navigation>
      <WorkspaceDialogs workspace={workspace} />
    </div>
  );
}
