import { Button } from "../../../shared/ui/Button.jsx";
import { NewChatCard } from "./SidebarBeginningPartElements.jsx";
import { NewChatButton } from "./NewChatButton.jsx";
import { i18n } from "@lingui/core";
import { getHueBackgroundColor } from "../../../shared/utils/colors.ts";
import { isChatFeatureEnabled } from "../chatFeatures.ts";
import { UserProfileImage } from "../../account/UserProfileImage.jsx";
import { ScreenReaderText } from "../../../shared/ui/ScreenReaderText.jsx";
import { Trans } from "@lingui/react";
import { SidebarThemedIconButton } from "../../settings/ui/SidebarIconButton.jsx";
import { IndentListIcon } from "../../../shared/icons/IndentListIcon.jsx";

export function SidebarNewChatRow({
  startNewChat,
  hue,
  hostConfig,
  onProfileClick,
  resolvedSidebarTheme,
  isWorkspaceBarHidden,
  setSidebarOpen,
}) {
  return (
    <NewChatCard>
      <NewChatButton
        onClick={startNewChat}
        data-element-id="new-chat-button-in-side-bar"
        text={i18n._({
          id: "hIQkLb" /* New chat */,
        })}
        style={{
          backgroundColor: getHueBackgroundColor({
            hue,
          }),
        }}
      />
      {isChatFeatureEnabled("yourProfile", hostConfig.chatFeatures) ? (
        <Button
          data-element-id="sidebar-chat-profiles-button"
          onClick={onProfileClick}
          layout="rowCenter"
          rounded="15px"
          weight="medium"
          transition="colors"
          padding="icon"
          cursor="default"
          focusOutline="none"
          group
          noOutline
          pull="-1"
          shrinkNone
          column
          focusRingBy="0"
          hoverFill={resolvedSidebarTheme === "always-dark" ? "white" : "slate-900/15 | white/20"}
          focusFill={
            resolvedSidebarTheme === "always-dark" ? "white/20" : "slate-900/15 | white/20"
          }
        >
          <UserProfileImage className="w-11 h-11 rounded-xl" />
          <ScreenReaderText>
            <Trans id="lO1Uso" /* Chat Profiles */ />
          </ScreenReaderText>
        </Button>
      ) : null}
      {isWorkspaceBarHidden ? null : (
        <SidebarThemedIconButton
          data-element-id="sidebar-close-button"
          onClick={() => setSidebarOpen(false)}
          aria-label={i18n._({
            id: "62Ciis" /* Close sidebar */,
          })}
          icon={IndentListIcon}
          size="extra-medium"
        />
      )}
    </NewChatCard>
  );
}
