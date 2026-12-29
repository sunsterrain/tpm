import type { ComponentProps, Dispatch, SetStateAction } from "react";

import { joinClassNames } from "../../shared/utils/joinClassNames.ts";

import { getWorkspaceTabs } from "./getWorkspaceTabs.ts";
import { WorkspaceTabButton, type WorkspaceTabButtonProps } from "./WorkspaceTabButton.tsx";
import { WorkspaceLogoButton } from "./WorkspaceLogoButton.tsx";

import { useTheme } from "../../application/useTheme.ts";
import { FOLLOW_APP_THEME } from "../../shared/constants/ApplicationConstants.ts";
import { useResolvedSidebarTheme } from "../settings/useResolvedSidebarTheme.ts";
import { ChangelogButton } from "./ChangelogButton.tsx";
import { WorkspaceProfileButton } from "./WorkspaceProfileButton.tsx";

import type { HostConfig, LicensePayload } from "../../shared/types";

interface WorkspaceBarProps {
  onNewChatRequested: () => void;
  expandedMode?: boolean;
  onOpenSidebar: (args: any[] | undefined) => void;
  onClickChat: (args: any[] | undefined) => void;
  setOpenCharacterList: () => void;
  setOpenGlobalModelSettings: () => void;
  openPluginsSettings: () => void;
  onClickTeams: () => void;
  onClickTestPage: () => void;
  onClickSettings: () => void;
  onClickFiles: () => void;
  onClickMemories: () => void;
  currentTab: string;
  hostConfig: HostConfig;
  setIsBackupSyncDialogOpen: Dispatch<SetStateAction<boolean>>;
  setOpenCloudLoginPopup: Dispatch<SetStateAction<boolean>>;
  setOpenAccountPopup: (value: string) => void;
  setOpenBuy: Dispatch<SetStateAction<boolean>>;
  licensePayload: LicensePayload;
  setOpenSupportPopup: Dispatch<SetStateAction<boolean>>;
  setOpenAPIKeysPopup: Dispatch<SetStateAction<boolean>>;
  hasAPIKey: boolean;
  showAgentsTab: boolean;
  setOpenPrompts: () => void;
  onExpand: () => void;
}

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
}: WorkspaceBarProps) {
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
      onClick={(event: any) => {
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
      <div
        className="flex items-center justify-start flex-1 overflow-x-auto fade-right-edge scrollbar-hide sm:block"
        style={{
          msOverflowStyle: "none",
          scrollbarWidth: "none",
        }}
      >
        <NewChatSection
          className={`min-w-max sm:pe-0 md:flex-col ${expandedMode ? "md:gap-2" : ""}`}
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
          {(tabs as WorkspaceTabButtonProps[]).map((tab) => (
            <WorkspaceTabButton
              key={tab.elementID || tab.label}
              {...tab}
              expandedMode={expandedMode}
              isAlwaysDark={isAlwaysDark}
            />
          ))}
        </NewChatSection>
      </div>
      <div className="flex items-center shrink-0 gap-1 md:flex-col">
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
      </div>
    </WorkspaceBarFrame>
  );
}

function NewChatSection({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`flex items-center justify-start gap-1 w-full h-full pe-5 ${className ?? ""}`}
      {...props}
    />
  );
}

type WorkspaceBarFrameProps = Omit<ComponentProps<"div">, "expandedMode" | "isAlwaysDark"> & {
  expandedMode: boolean;
  isAlwaysDark: boolean;
};

function WorkspaceBarFrame({ expandedMode, isAlwaysDark, ...props }: WorkspaceBarFrameProps) {
  return (
    <div
      className={`bottom-0 start-0 justify-between absolute gap-x-3 md:gap-x-4 md:px-1 pb-safe pt-0 group z-[70] ps-1 pe-2 h-[var(--workspace-height)] w-screen hide-when-print md:h-svh md:w-[--workspace-width] md:flex-col md:top-0 ${joinClassNames(
        "bg-[var(--workspace-color)]",
        expandedMode ? "flex md:py-2 " : "hidden md:flex cursor-e-resize md:pt-2 md:pb-0.5 ",
        isAlwaysDark
          ? "bg-[--workspace-color]"
          : expandedMode
            ? "bg-slate-100 dark:bg-[--workspace-color]"
            : "border-e border-slate-100 dark:border-white/10 bg-white dark:bg-[--main-dark-color] hover:bg-slate-50 dark:hover:bg-[--workspace-color] transition-colors",
      )}`}
      {...props}
    />
  );
}
