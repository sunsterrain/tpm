import { Button } from "../../../shared/ui/Button.tsx";
import { NewChatCard } from "./SidebarBeginningPartElements.tsx";
import { ChatBubbleIcon } from "../../../shared/icons/ChatBubbleIcon.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";
import { i18n } from "@lingui/core";
import { getHueBackgroundColor } from "../../../shared/utils/colors.ts";
import { isChatFeatureEnabled } from "../chatFeatures.ts";
import { UserProfileImage } from "../../account/UserProfileImage.tsx";
import { ScreenReaderText } from "../../../shared/ui/ScreenReaderText.tsx";
import { Trans } from "@lingui/react";
import { SidebarThemedIconButton } from "../../settings/ui/SidebarIconButton.tsx";
import { IndentListIcon } from "../../../shared/icons/IndentListIcon.tsx";
import type { HostConfig } from "../../../shared/types";
import type { MouseEventHandler, ComponentProps } from "react";

function ButtonHoverLayer() {
  return (
    <Text
      position="absolute"
      fullWidth
      edges="all"
      transition="opacity"
      behind
      className="opacity-0 sm:hover:opacity-100 sm:hover:bg-white/20 active:bg-white/25"
    />
  );
}

function NewChatButtonLabel(props: TextProps) {
  return (
    <Text
      tone="white"
      weight="semibold"
      layout="center"
      leading="tight"
      leadingSm="normal"
      scale="sm"
      textSizeSm="base"
      className="ms-2 hidden @[250px]:inline"
      {...props}
    />
  );
}

/** Sidebar button that starts a chat; shows only its icon when the sidebar is narrow. */
function NewChatButton({
  text,
  ...props
}: Omit<ComponentProps<"button">, "text"> & { text: string }) {
  return (
    <button
      className="justify-center items-center inline-flex cursor-default focus-visible:outline-blue-600 focus-visible:outline-offset-2 transition-colors overflow-hidden relative w-full px-2 ps-3 pe-4 !px-2 @[250px]:!ps-3 @[250px]:!pe-4 h-11 rounded-xl bg-blue-600 text-white"
      {...props}
    >
      <ButtonHoverLayer />
      <ChatBubbleIcon className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
      {text && <NewChatButtonLabel>{text}</NewChatButtonLabel>}
    </button>
  );
}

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
