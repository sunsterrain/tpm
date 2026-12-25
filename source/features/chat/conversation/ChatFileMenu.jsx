import { Dropdown } from "../../../shared/ui/Dropdown.jsx";
import { ChatFileActionsTrigger, ChatFileActionsPanel } from "./ChatFileActionsElements.jsx";
import { i18n } from "@lingui/core";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { MoreVerticalIcon } from "../../../shared/icons/MoreVerticalIcon.jsx";
import { MenuItem } from "@headlessui/react";
import { ChatBubbleEmptyIcon } from "../../../shared/icons/ChatBubbleEmptyIcon.jsx";
import { Trans } from "@lingui/react";
import { DownloadIcon } from "../../../shared/icons/DownloadIcon.jsx";
import { ConfirmationButton } from "../../../shared/ui/ConfirmationButton.jsx";
import { TrashIcon } from "../../../shared/icons/TrashIcon.jsx";

export function ChatFileMenu({
  className,
  buttonClassName,
  onOpenMessage,
  attachment,
  downloading,
  onDownload,
  onDelete,
}) {
  return (
    <Dropdown
      position="relative"
      onClick={(event) => event.stopPropagation()}
      onKeyDown={(event) => event.stopPropagation()}
    >
      {({ close }) => (
        <>
          <ChatFileActionsTrigger
            data-element-id="chat-files-actions-menu-button"
            aria-label={i18n._({
              id: "JcD7qf" /* More actions */,
            })}
            data-tooltip-id="global"
            data-tooltip-content={i18n._({
              id: "7L01XJ" /* Actions */,
            })}
            className={joinClassNames(
              "data-[open]:bg-slate-900/15 dark:data-[open]:bg-white/15",
              className,
            )}
          >
            <MoreVerticalIcon className="w-4 h-4" />
          </ChatFileActionsTrigger>
          <ChatFileActionsPanel
            data-element-id="chat-files-actions-menu"
            anchor="bottom end"
            width="200"
          >
            <MenuItem>
              <button
                data-element-id="chat-files-find-in-chat-menu-item"
                type="button"
                className={buttonClassName}
                onClick={() => onOpenMessage(attachment)}
              >
                <ChatBubbleEmptyIcon aria-hidden="true" className="w-4 h-4" />
                <Trans id="pF1b7U" /* Find in chat */ />
              </button>
            </MenuItem>
            <MenuItem>
              <button
                data-element-id="chat-files-download-menu-item"
                type="button"
                className={buttonClassName}
                disabled={downloading}
                onClick={() => onDownload(attachment)}
              >
                <DownloadIcon aria-hidden="true" className="w-4 h-4" />
                <Trans id="mzI_c-" /* Download */ />
              </button>
            </MenuItem>
            {onDelete ? (
              <ConfirmationButton
                data-element-id="chat-files-delete-menu-item"
                tone="danger"
                className={joinClassNames(buttonClassName)}
                onConfirmed={() => {
                  close();
                  onDelete(attachment);
                }}
              >
                <TrashIcon aria-hidden="true" className="w-4 h-4" />
                <Trans id="cnGeoo" /* Delete */ />
              </ConfirmationButton>
            ) : null}
          </ChatFileActionsPanel>
        </>
      )}
    </Dropdown>
  );
}
