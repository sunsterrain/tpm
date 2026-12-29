import { type ButtonProps, Button } from "../../../shared/ui/Button.tsx";
import { tooltip } from "../../../shared/ui/tooltip.ts";

import { i18n as CoreI18n } from "@lingui/core";
import { ChatVerifiedIcon } from "../../../shared/icons/ChatVerifiedIcon.tsx";
import { DashedChatIcon } from "../../../shared/icons/DashedChatIcon.tsx";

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
          ? CoreI18n._("Temporary chat ({0})", {
              0: renderShortcut("toggleTempChat"),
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
        <ChatVerifiedIcon className="w-[18px] h-[18px] shrink-0" />
      ) : (
        <DashedChatIcon className="w-[18px] h-[18px] shrink-0" />
      )}
      {isTemporaryChat ? (
        <span className="hidden sm:inline-block">
          <Trans id="Temporary" />
        </span>
      ) : null}
    </ChatHeaderTemporaryChatButton>
  );
}

function ChatHeaderTemporaryChatButton({
  isTemporaryChat,
  ...props
}: Omit<ButtonProps, "isTemporaryChat"> & { isTemporaryChat: boolean }) {
  return (
    <Button
      className={`focus-visible:outline-slate-500 rounded-lg font-semibold inline-flex items-center justify-center gap-2 transition-all text-sm relative focus-visible:outline-offset-2 disabled:cursor-default group h-9 ${
        isTemporaryChat
          ? "px-2 text-slate-900 dark:text-white bg-slate-900/20 dark:bg-white/20"
          : "w-9 aspect-square text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
      }`}
      {...props}
    />
  );
}
