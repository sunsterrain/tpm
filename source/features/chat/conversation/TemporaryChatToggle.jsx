import { tooltip } from "../../../shared/ui/tooltip.js";
import { ChatHeaderTemporaryChatButton } from "./ConversationStartElements.jsx";
import { i18n as CoreI18n } from "@lingui/core";
import { ChatVerifiedIcon } from "../../../shared/icons/ChatVerifiedIcon.jsx";
import { DashedChatIcon } from "../../../shared/icons/DashedChatIcon.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { Trans } from "@lingui/react";

/** Turns temporary chat on or off before the first message. */
export function TemporaryChatToggle({
  canStartTemporaryChat,
  renderShortcut,
  isTemporaryChat,
  setIsTemporaryChat,
}) {
  return (
    <ChatHeaderTemporaryChatButton
      data-element-id="chat-header-temporary-chat-button"
      {...tooltip(
        canStartTemporaryChat
          ? CoreI18n._({
              id: "UmV2MO" /* Temporary chat ({0}) */,
              values: {
                0: renderShortcut("toggleTempChat"),
              },
            })
          : null,
      )}
      disabled={!canStartTemporaryChat}
      variant={canStartTemporaryChat ? "toolbar" : undefined}
      className={
        isTemporaryChat
          ? "px-2 text-slate-900 dark:text-white bg-slate-900/20 dark:bg-white/20"
          : "w-9 aspect-square text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
      }
      onClick={() => {
        if (canStartTemporaryChat) {
          setIsTemporaryChat(!isTemporaryChat);
        }
      }}
    >
      {isTemporaryChat ? (
        <ChatVerifiedIcon className="w-[18px] h-[18px] shrink-0" />
      ) : (
        <DashedChatIcon className="w-[18px] h-[18px] shrink-0" />
      )}
      {isTemporaryChat ? (
        <Text hidden className="sm:inline-block">
          <Trans id="P_2ChW" /* Temporary */ />
        </Text>
      ) : null}
    </ChatHeaderTemporaryChatButton>
  );
}
