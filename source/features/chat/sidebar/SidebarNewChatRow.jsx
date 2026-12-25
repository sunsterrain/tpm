import { NewChatCard } from "./SidebarBeginningPartElements.jsx";
import { IconTextButton } from "../ui/IconTextButton.jsx";
import { i18n } from "@lingui/core";
import { ChatBubbleIcon } from "../../../shared/icons/ChatBubbleIcon.jsx";
import { getHueBackgroundColor } from "../../../shared/utils/colors.js";
import { isChatFeatureEnabled } from "../chatFeatures.js";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { UserProfileImage } from "../../account/UserProfileImage.jsx";
import { ScreenReaderText } from "../../../shared/ui/ScreenReaderText.jsx";
import { Trans } from "@lingui/react";
import { SidebarThemedIconButton } from "../../settings/ui/SidebarIconButton.jsx";
import { IndentListIcon } from "../../../shared/icons/IndentListIcon.jsx";

export function SidebarNewChatRow({
  handleIconTextButtonClick,
  hue,
  hostConfig,
  onProfileClick,
  resolvedSidebarTheme,
  isWorkspaceBarHidden,
  setSidebarOpen,
}) {
  return (
    <NewChatCard>
      <IconTextButton
        onClick={handleIconTextButtonClick}
        data-element-id="new-chat-button-in-side-bar"
        text={i18n._({
          id: "hIQkLb" /* New chat */,
        })}
        icon={ChatBubbleIcon}
        iconPosition="first"
        size="medium"
        className="w-full !px-2 @[250px]:!ps-3 @[250px]:!pe-4"
        textClassName="hidden @[250px]:inline"
        style={{
          backgroundColor: getHueBackgroundColor({
            hue,
          }),
        }}
      />
      {isChatFeatureEnabled("yourProfile", hostConfig.chatFeatures) ? (
        <button
          data-element-id="sidebar-chat-profiles-button"
          onClick={onProfileClick}
          className={
            "jsx-7078ffb922cb3c38 " +
            (joinClassNames(
              resolvedSidebarTheme === "always-dark"
                ? "hover:bg-white/20 focus:bg-white/20"
                : "hover:bg-slate-900/15 focus:bg-slate-900/15 dark:hover:bg-white/20 dark:focus:bg-white/20",
              "p-1 -m-1 cursor-default group flex items-center justify-center font-medium flex-col focus:outline-none focus:ring-0 rounded-[15px] flex-shrink-0 focus:outline-0 transition-colors",
            ) || "")
          }
        >
          <UserProfileImage className="w-11 h-11 rounded-xl" />
          <ScreenReaderText className="jsx-7078ffb922cb3c38">
            <Trans id="lO1Uso" /* Chat Profiles */ />
          </ScreenReaderText>
        </button>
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
