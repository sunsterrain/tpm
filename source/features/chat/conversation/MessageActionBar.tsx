import { type Dispatch, type SetStateAction, memo, useEffect, useState } from "react";
import { EyeOffIcon } from "../../../shared/icons/EyeOffIcon.tsx";
import { EyeIcon } from "../../../shared/icons/EyeIcon.tsx";
import { ClipboardCheckIcon } from "../../../shared/icons/ClipboardCheckIcon.tsx";
import { PlayIcon } from "../../../shared/icons/PlayIcon.tsx";
import { CodeFileIcon } from "../../../shared/icons/CodeFileIcon.tsx";
import { TrashIcon } from "../../../shared/icons/TrashIcon.tsx";
import { PinOutlineIcon } from "../../../shared/icons/PinOutlineIcon.tsx";
import { ResponseTimestampMenu } from "./blocks/ResponseTimestampMenu.tsx";
import { useLingui } from "@lingui/react";
import { useChatRuntimeContext } from "../ChatRuntimeContext.tsx";
import { ChecklistFilledIcon } from "../../../shared/icons/ChecklistFilledIcon.tsx";
import { BranchSplitIcon } from "../../../shared/icons/BranchSplitIcon.tsx";
import { formatLocalizedDate } from "../../../shared/utils/formatLocalizedDate.ts";
import { isChatFeatureEnabled } from "../chatFeatures.ts";
import { useTextDirection } from "../../../i18n/useTextDirection.ts";
import type { Message } from "../../../shared/types";
import { useResetAfterDelay } from "../../../shared/hooks/useResetAfterDelay.ts";

const MESSAGE_ACTIONS = [
  "edit",
  "delete",
  "copy",
  "show-raw",
  "play",
  "fork",
  "pin",
  "regenerate",
  "exclude-context",
];

interface MessageActionBarProps {
  index?: number;
  message: Message;
  onDelete: any;
  onEditMessage: any;
  setShowRaw: Dispatch<SetStateAction<boolean>>;
  showRawButton: boolean;
  showDeleteButton?: boolean;
  showCopy?: any;
  showRaw: boolean;
  showEdit: boolean;
  editDisabled?: any;
  showFork?: boolean;
  textContent: string;
  showPlayButton: boolean | undefined;
  onPlay: any;
  showPin?: boolean;
  onPin?: any;
  pinned?: any;
  onForkChat?: ((index: number | undefined) => void) | null;
  showTimestamp?: any;
  pinMessageToUrl?: any;
  onlyShowActions?: string[] | undefined;
  showRegenerate?: boolean;
  changeExcludeContextStatus?: ((change: { messageUUID: string; exclude: boolean }) => void) | null;
  onRegenerateMessage?: any;
  selectMode?: any;
  onToggleSelectMode?: ((messageUUID: string) => void) | null;
}

/** The row of buttons under a message. */
export const MessageActionBar = memo(function MessageActionBar({
  index,
  message,
  onDelete,
  onEditMessage,
  setShowRaw,
  showRawButton,
  showDeleteButton = true,
  showCopy = true,
  showRaw,
  showEdit,
  editDisabled,
  showFork = true,
  textContent,
  showPlayButton,
  onPlay,
  showPin,
  onPin,
  pinned,
  onForkChat,
  showTimestamp,
  pinMessageToUrl,
  onlyShowActions = MESSAGE_ACTIONS,
  showRegenerate = false,
  changeExcludeContextStatus,
  onRegenerateMessage,
  selectMode = false,
  onToggleSelectMode,
}: MessageActionBarProps) {
  const { _: translate } = useLingui();
  const { inlineStartPlace } = useTextDirection();
  const { chatFeatures } = useChatRuntimeContext().serverHostConfig || {};
  const [isCopied, setIsCopied] = useState(false);
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  useResetAfterDelay(isConfirmingDelete, () => setIsConfirmingDelete(false), 2000);
  useEffect(() => {
    if (isCopied) {
      const timeoutID = setTimeout(() => {
        setIsCopied(false);
      }, 2000);
      return () => clearTimeout(timeoutID);
    }
  }, [isCopied]);
  if (!isChatFeatureEnabled("messageActions", chatFeatures)) return null;
  const moreMenuItems = [
    isChatFeatureEnabled("messageActions.pin", chatFeatures) &&
    showPin &&
    onlyShowActions.includes("pin")
      ? {
          Icon: PinOutlineIcon,
          onClick: () => onPin(index),
          id: "pin-message-button",
          label: pinned ? translate("Unpin") : translate("Pin"),
        }
      : null,
    isChatFeatureEnabled("messageActions.delete", chatFeatures) &&
    showDeleteButton &&
    onlyShowActions.includes("delete")
      ? {
          Icon: TrashIcon,
          id: "delete-message-button",
          onClick: (event: any) => {
            if (isConfirmingDelete) {
              if (message.uuid) {
                onDelete(message.uuid);
              } else {
                console.error("Fail to delete because message UUID is missing", message);
              }
            } else {
              event.stopPropagation();
              setIsConfirmingDelete(true);
            }
          },
          label: isConfirmingDelete ? translate("Sure?") : translate("Delete"),
          className: isConfirmingDelete && "!bg-red-500 text-white",
        }
      : null,
    isChatFeatureEnabled("messageActions.show-raw", chatFeatures) &&
    showRawButton &&
    onlyShowActions.includes("show-raw")
      ? {
          Icon: CodeFileIcon,
          onClick: () => setShowRaw(!showRaw),
          id: "show-raw-message-button",
          label: showRaw ? translate("Hide raw") : translate("Show raw"),
        }
      : null,
    isChatFeatureEnabled("messageActions.play", chatFeatures) &&
    showPlayButton &&
    onlyShowActions.includes("play")
      ? {
          Icon: PlayIcon,
          onClick: () => onPlay(index),
          id: "play-message-button",
          label: translate("Play"),
        }
      : null,
    isChatFeatureEnabled("messageActions.fork", chatFeatures) &&
    showFork &&
    onlyShowActions.includes("fork")
      ? {
          Icon: BranchSplitIcon,
          onClick: () => onForkChat!(index),
          id: "fork-chat-message-button",
          label: translate("Fork chat from here"),
        }
      : null,
    isChatFeatureEnabled("messageActions.copy", chatFeatures) &&
    showCopy &&
    onlyShowActions.includes("copy")
      ? {
          Icon: ClipboardCheckIcon,
          id: "copy-with-formatting-button",
          onClick: () => {
            let copiedHTML = "";
            document
              .querySelectorAll(
                `[data-element-id='ai-response'][data-message-uuid='${message.uuid}'] > *:not(${["thinking-block", "citations-block", "additional-actions-of-response-container"].map((item) => `[data-element-id='${item}']`).join(",")})`,
              )
              .forEach((item) => {
                copiedHTML += item.outerHTML;
              });
            const blob = new Blob([copiedHTML], {
              type: "text/html",
            });
            const textBlob = new Blob([textContent], {
              type: "text/plain",
            });
            navigator.clipboard.write([
              new ClipboardItem({
                ...(copiedHTML.length
                  ? {
                      "text/html": blob,
                    }
                  : {}),
                "text/plain": textBlob,
              }),
            ]);
          },
          label: translate("Copy with formatting"),
        }
      : null,
    isChatFeatureEnabled("messageActions.exclude-context", chatFeatures) &&
    onlyShowActions.includes("exclude-context")
      ? {
          Icon: message.contextClearedAt ? EyeIcon : EyeOffIcon,
          id: "toggle-exclude-from-context-button",
          onClick: () =>
            changeExcludeContextStatus!({
              messageUUID: message.uuid,
              exclude: !message.contextClearedAt,
            }),
          label: message.contextClearedAt
            ? translate("Include in context")
            : translate("Exclude from context"),
          tooltip: message.contextClearedAt
            ? translate(
                "Include this message in the conversation context so the AI can see it in future responses",
              )
            : translate(
                "Exclude this message from the conversation context so the AI won't see it in future responses",
              ),
        }
      : null,
    onToggleSelectMode
      ? {
          Icon: ChecklistFilledIcon,
          id: "toggle-select-mode-button",
          onClick: () => onToggleSelectMode(message.uuid),
          label: selectMode ? translate("Exit select mode") : translate("Enter select mode"),
        }
      : null,
  ].filter(Boolean);
  const createdAtLabel =
    showTimestamp && message.createdAt
      ? formatLocalizedDate(new Date(message.createdAt), "dd MMM yyyy, HH:mm:ss")
      : null;
  const timestampText =
    showTimestamp && message.updatedAt
      ? formatLocalizedDate(new Date(message.updatedAt), "dd MMM yyyy, HH:mm:ss")
      : null;
  return (
    <ResponseTimestampMenu
      translate={translate}
      showTimestamp={showTimestamp}
      message={message}
      createdAtLabel={createdAtLabel}
      timestampText={timestampText}
      pinMessageToUrl={pinMessageToUrl}
      chatFeatures={chatFeatures}
      showRegenerate={showRegenerate}
      onlyShowActions={onlyShowActions}
      onRegenerateMessage={onRegenerateMessage}
      showEdit={showEdit}
      editDisabled={editDisabled}
      onEditMessage={onEditMessage}
      index={index}
      showCopy={showCopy}
      isCopied={isCopied}
      textContent={textContent}
      setIsCopied={setIsCopied}
      moreMenuItems={moreMenuItems}
      inlineStartPlace={inlineStartPlace}
    />
  );
});
