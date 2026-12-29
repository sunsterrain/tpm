import { Button } from "../../../shared/ui/Button.tsx";
import { NewChatCard } from "./SidebarBeginningPartElements.tsx";
import { NewChatButton } from "./NewChatButton.tsx";
import { i18n } from "@lingui/core";
import { getHueBackgroundColor } from "../../../shared/utils/colors.ts";
import { isChatFeatureEnabled } from "../chatFeatures.ts";
import { UserProfileImage } from "../../account/UserProfileImage.tsx";
import { ScreenReaderText } from "../../../shared/ui/ScreenReaderText.tsx";
import { Trans } from "@lingui/react";
import { SidebarThemedIconButton } from "../../settings/ui/SidebarIconButton.tsx";
import { IndentListIcon } from "../../../shared/icons/IndentListIcon.tsx";
import type { HostConfig } from "../../../shared/types";
import type { MouseEventHandler } from "react";

interface SidebarNewChatRowProps {
  startNewChat: MouseEventHandler<HTMLButtonElement>;
  hue: number;
  hostConfig: HostConfig;
  onProfileClick: MouseEventHandler<HTMLButtonElement>;
  resolvedSidebarTheme: string;
  isWorkspaceBarHidden: boolean;
  setSidebarOpen: (value: boolean) => void;
}

export function SidebarNewChatRow({
  startNewChat,
  hue,
  hostConfig,
  onProfileClick,
  resolvedSidebarTheme,
  isWorkspaceBarHidden,
  setSidebarOpen,
}: SidebarNewChatRowProps) {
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
