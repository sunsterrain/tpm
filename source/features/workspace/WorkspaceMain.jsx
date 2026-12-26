import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import {
  LazyAgents,
  LazyModels,
  LazyPlugins,
  LazyFiles,
  LazyMemories,
  LazyTeams,
  LazyTestPanel,
  LazyPromptsPage,
} from "./lazyWorkspaceTabs.jsx";
import { isWideViewport } from "../../shared/utils/browser.js";
import { isChatFeatureEnabled } from "../chat/chatFeatures.js";
import { MfaRequiredBanner } from "../authentication/MfaRequiredBanner.jsx";
import { ServerLicenseWarningBar } from "./WorkspaceLayoutElements.jsx";
import { WorkspaceConversation } from "./WorkspaceConversation.jsx";
import { WorkspaceSettings } from "./WorkspaceSettings.jsx";
import { Trans } from "@lingui/react";

/** The main area next to the sidebar: warnings on top, then the screen of the current tab. */
export function WorkspaceMain({
  workspace,
  sidebarOpen,
  sidebarWidth,
  setSidebarOpen,
  closeDesktopSidebar,
}) {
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
    list: chatWorkspaceViewList,
  } = workspace;
  return (
    <main
      className={joinClassNames(
        "relative flex flex-col overflow-y-auto",
        currentTab === "chat"
          ? "h-[100svh]"
          : "h-[calc(100svh-var(--workspace-height))] sm:h-[100svh]",
      )}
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
            onShare={(event) => {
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
              chatWorkspaceViewList.replace(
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
    </main>
  );
}
