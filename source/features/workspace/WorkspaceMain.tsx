import type { ChatWorkspaceView } from "./hooks/useChatWorkspaceView.ts";
import { Column } from "../../shared/ui/Column.tsx";
import {
  LazyAgents,
  LazyModels,
  LazyPlugins,
  LazyFiles,
  LazyMemories,
  LazyTeams,
  LazyTestPanel,
  LazyPromptsPage,
} from "./lazyWorkspaceTabs.tsx";
import { isWideViewport } from "../../shared/utils/browser.ts";
import { isChatFeatureEnabled } from "../chat/chatFeatures.ts";
import { MfaRequiredBanner } from "../authentication/MfaRequiredBanner.tsx";
import { ServerLicenseWarningBar } from "./WorkspaceLayoutElements.tsx";
import { WorkspaceConversation } from "./WorkspaceConversation.tsx";
import { WorkspaceSettings } from "./WorkspaceSettings.tsx";
import { Trans } from "@lingui/react";

interface WorkspaceMainProps {
  workspace: ChatWorkspaceView;
  sidebarOpen: boolean | null | undefined;
  sidebarWidth: number;
  setSidebarOpen: (value: boolean | ((previousSidebarOpen: boolean) => boolean)) => void;
  closeDesktopSidebar: any;
}

/** The main area next to the sidebar: warnings on top, then the screen of the current tab. */
export function WorkspaceMain({
  workspace,
  sidebarOpen,
  sidebarWidth,
  setSidebarOpen,
  closeDesktopSidebar,
}: WorkspaceMainProps) {
  const {
    hostConfig,
    currentTab,
    workspaceActions,
    isWorkspaceReady,
    workspaceSession,
    setOpenCloudLoginPopup,
    setTarget,
    licensePayload,
    chatItemActions,
    cloudTokenPayload,
    isServerLicenseExpired,
    serverHostConfig,
    setCharacter,
    router,
  } = workspace;
  return (
    <Column
      as="main"
      position="relative"
      overflow="yAuto"
      h={currentTab === "chat" ? "100svh" : "calc(100svh-var(--workspace-height))"}
      hSm={currentTab === "chat" ? undefined : "100svh"}
    >
      {hostConfig.mfaRequirement?.state === "upcoming" ? (
        <MfaRequiredBanner
          fullWidth={true}
          requirement={hostConfig.mfaRequirement}
          orgID={hostConfig.orgID}
          workspaceName={hostConfig.name}
          onOpenSecurity={() => setTarget("security")}
        />
      ) : null}
      {isServerLicenseExpired ? (
        <ServerLicenseWarningBar>
          <Trans
            id="PXyZ44" /* Action Required: This server license has expired. Please contact your server administrator... */
          />
        </ServerLicenseWarningBar>
      ) : null}
      {isWorkspaceReady ? (
        currentTab === "chat" ? (
          <WorkspaceConversation
            workspace={workspace}
            sidebarOpen={sidebarOpen}
            sidebarWidth={sidebarWidth}
            setSidebarOpen={setSidebarOpen}
            closeDesktopSidebar={closeDesktopSidebar}
          />
        ) : currentTab === "agents" ? (
          <LazyAgents
            onCharacterSelected={(event) => {
              chatItemActions.startCharacterChat(event);
              if (sidebarOpen && !isWideViewport()) {
                setSidebarOpen(false);
              }
            }}
            systemCharacters={serverHostConfig?.systemCharacters}
            onShare={(event: any) => {
              setCharacter(event);
            }}
          />
        ) : currentTab === "models" ? (
          <LazyModels />
        ) : currentTab === "plugins" ? (
          <LazyPlugins
            onOpenManageSharedLinks={
              licensePayload && cloudTokenPayload
                ? workspaceActions.handleOpenManageSharedLinks
                : undefined
            }
            onLoginCloudSync={() => {
              setOpenCloudLoginPopup(true);
            }}
          />
        ) : currentTab === "files" ? (
          <LazyFiles
            goToAgentPage={() => {
              workspaceSession.chatActions.updateCurrentTab("agents");
            }}
            onLoginCloudSync={() => {
              setOpenCloudLoginPopup(true);
            }}
          />
        ) : currentTab === "memories" ? (
          <LazyMemories />
        ) : currentTab === "teams" ? (
          <LazyTeams />
        ) : currentTab === "test" ? (
          <LazyTestPanel />
        ) : currentTab === "settings" ? (
          <WorkspaceSettings workspace={workspace} />
        ) : currentTab === "prompts" ? (
          <LazyPromptsPage
            usePrompt={(prompt) => {
              workspaceSession.chatActions.updateCurrentTab("chat");
              router.replace(
                {
                  pathname: "/",
                  query: {
                    message: prompt?.prompt,
                  },
                },
                undefined,
                {
                  shallow: true,
                },
              );
              if (sidebarOpen && !isWideViewport()) {
                setSidebarOpen(false);
              }
            }}
            orgPrompts={serverHostConfig?.systemPrompts}
            canUseCommunityPrompts={isChatFeatureEnabled(
              "communityPrompts",
              hostConfig.chatFeatures,
            )}
          />
        ) : null
      ) : null}
    </Column>
  );
}
