import { tooltip } from "../../../shared/ui/tooltip.ts";
import { Dropdown } from "../../../shared/ui/Dropdown.tsx";
import { ChatFileActionsTrigger, ChatFileActionsPanel } from "./ChatFileActionsElements.tsx";
import { i18n } from "@lingui/core";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { MoreVerticalIcon } from "../../../shared/icons/MoreVerticalIcon.tsx";
import { MenuItem } from "@headlessui/react";
import { ChatBubbleEmptyIcon } from "../../../shared/icons/ChatBubbleEmptyIcon.tsx";
import { Trans } from "@lingui/react";
import { DownloadIcon } from "../../../shared/icons/DownloadIcon.tsx";
import { ConfirmationButton } from "../../../shared/ui/ConfirmationButton.tsx";
import { TrashIcon } from "../../../shared/icons/TrashIcon.tsx";
import type { Attachment } from "../../../shared/types";
import type { ComponentProps, ElementType, ReactNode } from "react";

type ChatFileMenuItemProps = Omit<ComponentProps<"button">, "Icon" | "children"> & {
  Icon: ElementType<any>;
  children: ReactNode;
};

function ChatFileMenuItem({ Icon, children, ...props }: ChatFileMenuItemProps) {
  return (
    <MenuItem>
      <button type="button" {...props}>
        <Icon aria-hidden="true" className="w-4 h-4" />
        {children}
      </button>
    </MenuItem>
  );
}

interface ChatFileMenuProps {
  className: string;
  buttonClassName: string;
  onOpenMessage: (event: Attachment) => void;
  attachment: Attachment;
  downloading: boolean;
  onDownload: (attachment: Attachment) => void;
  onDelete: (attachment: Attachment) => void;
}

export function ChatFileMenu({
  className,
  buttonClassName,
  onOpenMessage,
  attachment,
  downloading,
  onDownload,
  onDelete,
}: ChatFileMenuProps) {
  return (
    <Dropdown
      position="relative"
      onClick={(event: any) => event.stopPropagation()}
      onKeyDown={(event: any) => event.stopPropagation()}
    >
      {({ close }) => (
        <>
          <ChatFileActionsTrigger
            data-element-id="chat-files-actions-menu-button"
            aria-label={i18n._({
              id: "JcD7qf" /* More actions */,
            })}
            {...tooltip(
              i18n._({
                id: "7L01XJ" /* Actions */,
              }),
            )}
            className={joinClassNames(
              "data-[open]:bg-slate-900/15 dark:data-[open]:bg-white/15",
              className,
            )}
          >
            <MoreVerticalIcon size="4" />
          </ChatFileActionsTrigger>
          <ChatFileActionsPanel
            data-element-id="chat-files-actions-menu"
            anchor="bottom end"
            width="200"
          >
            <ChatFileMenuItem
              data-element-id="chat-files-find-in-chat-menu-item"
              className={buttonClassName}
              onClick={() => onOpenMessage(attachment)}
              Icon={ChatBubbleEmptyIcon}
            >
              <Trans id="pF1b7U" /* Find in chat */ />
            </ChatFileMenuItem>
            <ChatFileMenuItem
              data-element-id="chat-files-download-menu-item"
              className={buttonClassName}
              disabled={downloading}
              onClick={() => onDownload(attachment)}
              Icon={DownloadIcon}
            >
              <Trans id="mzI_c-" /* Download */ />
            </ChatFileMenuItem>
            {onDelete ? (
              <ConfirmationButton
                data-element-id="chat-files-delete-menu-item"
                tone="danger"
                className={buttonClassName}
                onConfirmed={() => {
                  close();
                  onDelete(attachment);
                }}
              >
                <TrashIcon aria-hidden="true" size="4" />
                <Trans id="cnGeoo" /* Delete */ />
              </ConfirmationButton>
            ) : null}
          </ChatFileActionsPanel>
        </>
      )}
    </Dropdown>
  );
}
