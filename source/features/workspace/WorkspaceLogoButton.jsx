import { WorkspaceLogoButtonCompactButton, WorkspaceLogoFrame } from "./WorkspaceBarElements.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { CoverImage } from "../../shared/ui/common/CoverImage.jsx";
import { OutdentListIcon } from "../../shared/icons/OutdentListIcon.jsx";
import { UndoArrowIcon } from "../../shared/icons/UndoArrowIcon.jsx";

export function WorkspaceLogoButton({
  currentTab,
  onClickChat,
  onOpenSidebar,
  resolvedSidebarTheme,
  hostConfig,
  isDarkMode,
}) {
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
      className={joinClassNames(
        "mb-4",
        resolvedSidebarTheme === "always-dark"
          ? "sm:hover:bg-white/20"
          : "sm:hover:bg-slate-900/20 sm:dark:hover:bg-white/20",
      )}
    >
      {currentTab === "chat" ? (
        <WorkspaceLogoFrame>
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
        </WorkspaceLogoFrame>
      ) : null}
      {currentTab === "chat" ? (
        <OutdentListIcon
          className={joinClassNames(
            resolvedSidebarTheme === "always-dark"
              ? "text-white/70"
              : "text-slate-900/70 dark:text-white/70",
            "w-[18px] h-[18px] flex-shrink-0 hidden group-hover:block",
          )}
        />
      ) : (
        <UndoArrowIcon
          className={joinClassNames(
            resolvedSidebarTheme === "always-dark"
              ? "text-white/70"
              : "text-slate-900/70 dark:text-white/70",
            "w-[18px] h-[18px] flex-shrink-0",
          )}
        />
      )}
    </WorkspaceLogoButtonCompactButton>
  );
}
