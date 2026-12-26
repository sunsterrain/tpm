import { tooltip } from "../../../shared/ui/tooltip.ts";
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
      isTemporaryChat={isTemporaryChat}
      onClick={() => {
        if (canStartTemporaryChat) {
          setIsTemporaryChat(!isTemporaryChat);
        }
      }}
    >
      {isTemporaryChat ? (
        <ChatVerifiedIcon size="18px" noShrink />
      ) : (
        <DashedChatIcon size="18px" noShrink />
      )}
      {isTemporaryChat ? (
        <Text hidden from="inline-block">
          <Trans id="P_2ChW" /* Temporary */ />
        </Text>
      ) : null}
    </ChatHeaderTemporaryChatButton>
  );
}
