import { getWorkspaceTabs } from "./getWorkspaceTabs.js";
import { WorkspaceTabButton } from "./WorkspaceTabButton.jsx";
import { WorkspaceLogoButton } from "./WorkspaceLogoButton.jsx";

import { useTheme } from "../../application/useTheme.js";
import { FOLLOW_APP_THEME } from "../../shared/constants/ApplicationConstants.js";
import { useResolvedSidebarTheme } from "../settings/useResolvedSidebarTheme.js";
import { ChangelogButton } from "./ChangelogButton.jsx";
import { WorkspaceProfileButton } from "./WorkspaceProfileButton.jsx";
import { Row } from "../../shared/ui/Row.jsx";

import { joinClassNames } from "../../shared/utils/joinClassNames.js";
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
    <div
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
      className={joinClassNames(
        isAlwaysDark
          ? "bg-[--workspace-color]"
          : expandedMode
            ? "bg-slate-100 dark:bg-[--workspace-color]"
            : "border-e border-slate-100 dark:border-white/10 bg-white dark:bg-[--main-dark-color] hover:bg-slate-50 dark:hover:bg-[--workspace-color] transition-colors",
        "group absolute start-0 bottom-0 w-screen h-[var(--workspace-height)] pb-safe md:h-svh md:top-0 md:w-[--workspace-width] md:flex-col gap-x-3 md:gap-x-4 justify-between z-[70] pt-0 ps-1 pe-2 md:px-1 hide-when-print bg-[var(--workspace-color)]",
        expandedMode ? "flex md:py-2 " : "hidden md:flex cursor-e-resize md:pt-2 md:pb-0.5 ",
      )}
    >
      <NewChatRow
        style={{
          msOverflowStyle: "none",
          scrollbarWidth: "none",
        }}
      >
        <NewChatSection
          className={joinClassNames(
            "min-w-max md:flex-col sm:pe-0",
            expandedMode ? "md:gap-2" : "",
          )}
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
      <Row noShrink gap="1" className="md:flex-col">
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
    </div>
  );
}
