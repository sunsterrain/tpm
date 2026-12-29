import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { type ButtonProps, Button } from "../../shared/ui/Button.tsx";

import { CoverImage } from "../../shared/ui/common/CoverImage.tsx";
import { OutdentListIcon } from "../../shared/icons/OutdentListIcon.tsx";
import { UndoArrowIcon } from "../../shared/icons/UndoArrowIcon.tsx";
import type { HostConfig } from "../../shared/types";

interface WorkspaceLogoButtonProps {
  currentTab: string;
  onClickChat: (args?: any[] | undefined) => void;
  onOpenSidebar: (args?: any[] | undefined) => void;
  resolvedSidebarTheme: string;
  hostConfig: HostConfig;
  isDarkMode: boolean;
}

export function WorkspaceLogoButton({
  currentTab,
  onClickChat,
  onOpenSidebar,
  resolvedSidebarTheme,
  hostConfig,
  isDarkMode,
}: WorkspaceLogoButtonProps) {
  return (
    <WorkspaceLogoButtonCompactButton
      data-element-id="workspace-logo-button-compact"
      onClick={() => {
        if (currentTab !== "chat") {
          onClickChat?.();
        } else {
          onOpenSidebar?.();
        }
      }}
      className="mb-4"
      alwaysDark={resolvedSidebarTheme === "always-dark"}
    >
      {currentTab === "chat" ? (
        <span className="h-7 w-7 rounded-lg overflow-hidden flex-shrink-0 group-hover:hidden">
          {hostConfig.logoURL ? (
            <CoverImage
              src={
                (isDarkMode && hostConfig.darkLogoURL) ||
                hostConfig.logoURL ||
                "/favicon-192x192.png"
              }
              alt={hostConfig.brand}
              data-element-id="brand-icon"
            />
          ) : (
            <CoverImage src="/logo.png" alt="TypingMind" />
          )}
        </span>
      ) : null}
      {currentTab === "chat" ? (
        <OutdentListIcon
          className={`w-[18px] h-[18px] flex-shrink-0 hidden group-hover:block ${resolvedSidebarTheme === "always-dark" ? "text-white/70" : "text-slate-900/70 dark:text-white/70"}`}
        />
      ) : (
        <UndoArrowIcon
          className={`w-[18px] h-[18px] flex-shrink-0 ${resolvedSidebarTheme === "always-dark" ? "text-white/70" : "text-slate-900/70 dark:text-white/70"}`}
        />
      )}
    </WorkspaceLogoButtonCompactButton>
  );
}

function WorkspaceLogoButtonCompactButton({
  alwaysDark,
  ...props
}: Omit<ButtonProps, "alwaysDark"> & { alwaysDark: boolean }) {
  return (
    <Button
      {...props}
      className={joinClassNames(
        `rounded-[10px] flex items-center justify-center transition-colors h-9 w-9 cursor-default shrink-0 focus:outline-0 ${alwaysDark ? "sm:hover:bg-white/20" : "sm:hover:bg-slate-900/20 sm:dark:hover:bg-white/20"}`,
        props.className,
      )}
    />
  );
}
