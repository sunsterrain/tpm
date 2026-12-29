import { tooltip } from "../../../shared/ui/tooltip.ts";
import { ChatHeaderTemporaryChatButton } from "./ConversationStartElements.tsx";
import { i18n as CoreI18n } from "@lingui/core";
import { ChatVerifiedIcon } from "../../../shared/icons/ChatVerifiedIcon.tsx";
import { DashedChatIcon } from "../../../shared/icons/DashedChatIcon.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import { Trans } from "@lingui/react";

interface TemporaryChatToggleProps {
  canStartTemporaryChat: boolean;
  renderShortcut: (shortcutName: string) => string;
  isTemporaryChat: boolean;
  setIsTemporaryChat: (value: boolean) => void;
}

/** Turns temporary chat on or off before the first message. */
export function TemporaryChatToggle({
  canStartTemporaryChat,
  renderShortcut,
  isTemporaryChat,
  setIsTemporaryChat,
}: TemporaryChatToggleProps) {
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
