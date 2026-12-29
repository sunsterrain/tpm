import type { ChatWorkspaceView } from "./hooks/useChatWorkspaceView.ts";
import { WorkspaceNavigationBar } from "./WorkspaceNavigationBar.tsx";
import { WorkspaceChatSidebar } from "./WorkspaceChatSidebar.tsx";
import { WorkspaceMain } from "./WorkspaceMain.tsx";
import { WorkspaceDialogs } from "./WorkspaceDialogs.tsx";

import { PageMetadata } from "../marketing/PageMetadata.tsx";
import { Navigation } from "../marketing/Navigation.tsx";
import { isChatFeatureEnabled } from "../chat/chatFeatures.ts";

interface LocalInput {
  sidebarOpen: boolean;
  sidebarWidth: number;
  setSidebarOpen: (value: boolean | ((previousSidebarOpen: boolean) => boolean)) => void;
  closeDesktopSidebar: any;
}

export function WorkspaceLayout({ workspace }: { workspace: ChatWorkspaceView }) {
  const {
    hostConfig,
    showNotification,
    chatTitle,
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
            ? ({ sidebarOpen, setSidebarOpen }: { sidebarOpen: boolean; setSidebarOpen: any }) => (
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
            ? ({ setSidebarOpen }: { setSidebarOpen: any }) => (
                <WorkspaceChatSidebar workspace={workspace} setSidebarOpen={setSidebarOpen} />
              )
            : null
        }
      >
        {({ sidebarOpen, sidebarWidth, setSidebarOpen, closeDesktopSidebar }: LocalInput) => (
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
