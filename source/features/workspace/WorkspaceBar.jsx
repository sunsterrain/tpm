import { WorkspaceBarFrame } from "./WorkspaceBarElements.jsx";
import { getWorkspaceTabs } from "./getWorkspaceTabs.ts";
import { WorkspaceTabButton } from "./WorkspaceTabButton.jsx";
import { WorkspaceLogoButton } from "./WorkspaceLogoButton.jsx";

import { useTheme } from "../../application/useTheme.ts";
import { FOLLOW_APP_THEME } from "../../shared/constants/ApplicationConstants.ts";
import { useResolvedSidebarTheme } from "../settings/useResolvedSidebarTheme.ts";
import { ChangelogButton } from "./ChangelogButton.jsx";
import { WorkspaceProfileButton } from "./WorkspaceProfileButton.jsx";
import { Row } from "../../shared/ui/Row.jsx";

import { NewChatRow, NewChatSection } from "./WorkspaceBarElements.jsx";

export function WorkspaceBar({
  onNewChatRequested,
  expandedMode = true,
  onOpenSidebar,
  onClickChat,
  setOpenCharacterList,
  setOpenGlobalModelSettings,
  openPluginsSettings,
  onClickTeams,
  onClickTestPage,
  onClickSettings,
  onClickFiles,
  onClickMemories,
  currentTab,
  hostConfig,
  setIsBackupSyncDialogOpen,
  setOpenCloudLoginPopup,
  setOpenAccountPopup,
  setOpenBuy,
  licensePayload,
  setOpenSupportPopup,
  setOpenAPIKeysPopup,
  hasAPIKey,
  showAgentsTab,
  setOpenPrompts,
  onExpand,
}) {
  const showChangelog = !hostConfig.hosted && !hostConfig.managed;
  const [resolvedSidebarTheme] = useResolvedSidebarTheme(FOLLOW_APP_THEME);
  const { isDarkMode } = useTheme();
  const isAlwaysDark = resolvedSidebarTheme === "always-dark";
  const tabs = getWorkspaceTabs({
    expandedMode,
    currentTab,
    hostConfig,
    showAgentsTab,
    onNewChatRequested,
    onOpenSidebar,
    onClickChat,
    setOpenCharacterList,
    setOpenPrompts,
    openPluginsSettings,
    setOpenGlobalModelSettings,
    onClickFiles,
    onClickMemories,
    onClickTeams,
    onClickSettings,
  });
  return (
    <WorkspaceBarFrame
      data-element-id="workspace-bar"
      onClick={(event) => {
        const isInsideTarget = event.currentTarget.contains(event.target);
        if (
          !(
            expandedMode ||
            !isInsideTarget ||
            event.target.closest("button") ||
            event.target.closest('[role="button"]')
          )
        ) {
          onExpand?.();
        }
      }}
      expandedMode={expandedMode}
      isAlwaysDark={isAlwaysDark}
    >
      <NewChatRow
        style={{
          msOverflowStyle: "none",
          scrollbarWidth: "none",
        }}
      >
        <NewChatSection
          minWidth="max"
          peSm="0"
          directionMd="col"
          gapMd={expandedMode ? "2" : undefined}
        >
          {expandedMode ? null : (
            <WorkspaceLogoButton
              currentTab={currentTab}
              onClickChat={onClickChat}
              onOpenSidebar={onOpenSidebar}
              resolvedSidebarTheme={resolvedSidebarTheme}
              hostConfig={hostConfig}
              isDarkMode={isDarkMode}
            />
          )}
          {tabs.map((tab) => (
            <WorkspaceTabButton
              key={tab.elementID || tab.label}
              {...tab}
              expandedMode={expandedMode}
              isAlwaysDark={isAlwaysDark}
            />
          ))}
        </NewChatSection>
      </NewChatRow>
      <Row noShrink gap="1" directionMd="col">
        <ChangelogButton
          showChangelog={showChangelog}
          currentVersion={hostConfig.vercelGitSHA}
          small={!expandedMode}
        />
        <WorkspaceProfileButton
          hostConfig={hostConfig}
          setIsBackupSyncDialogOpen={setIsBackupSyncDialogOpen}
          setOpenCloudLoginPopup={setOpenCloudLoginPopup}
          setOpenAccountPopup={setOpenAccountPopup}
          setOpenBuy={setOpenBuy}
          licensePayload={licensePayload}
          setOpenSupportPopup={setOpenSupportPopup}
          setOpenAPIKeysPopup={setOpenAPIKeysPopup}
          hasAPIKey={hasAPIKey}
          small={!expandedMode}
        />
      </Row>
    </WorkspaceBarFrame>
  );
}
