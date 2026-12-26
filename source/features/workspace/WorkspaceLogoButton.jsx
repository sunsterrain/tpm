import { WorkspaceLogoButtonCompactButton, WorkspaceLogoFrame } from "./WorkspaceBarElements.jsx";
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
      mb="4"
      alwaysDark={resolvedSidebarTheme === "always-dark"}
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
          size="18px"
          shrinkNone
          hidden
          tone={resolvedSidebarTheme === "always-dark" ? "white/70" : "slate-900/70 | white/70"}
          className="group-hover:block"
        />
      ) : (
        <UndoArrowIcon
          size="18px"
          shrinkNone
          tone={resolvedSidebarTheme === "always-dark" ? "white/70" : "slate-900/70 | white/70"}
        />
      )}
    </WorkspaceLogoButtonCompactButton>
  );
}
