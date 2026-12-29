import { MenuTrigger } from "../../../shared/ui/MenuTrigger.tsx";
import { MenuPanel } from "../../../shared/ui/MenuPanel.tsx";
import { tooltip } from "../../../shared/ui/tooltip.ts";

import { i18n } from "@lingui/core";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { MoreVerticalIcon } from "../../../shared/icons/MoreVerticalIcon.tsx";
import { Menu, MenuItem } from "@headlessui/react";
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
    <Menu
      as="div"
      className="relative"
      onClick={(event: any) => event.stopPropagation()}
      onKeyDown={(event: any) => event.stopPropagation()}
    >
      {({ close }) => (
        <>
          <MenuTrigger
            className={joinClassNames(
              "flex items-center justify-center rounded-lg transition-colors p-2 aspect-square data-[open]:bg-slate-900/15 dark:data-[open]:bg-white/15",
              className,
            )}
            data-element-id="chat-files-actions-menu-button"
            aria-label={i18n._("More actions")}
            {...tooltip(i18n._("Actions"))}
          >
            <MoreVerticalIcon className="w-4 h-4" />
          </MenuTrigger>
          <MenuPanel
            surface="popup"
            className="rounded-[16px] p-2 [--anchor-gap:4px] mt-1 z-[80] w-[200px]"
            data-element-id="chat-files-actions-menu"
            anchor="bottom end"
          >
            <ChatFileMenuItem
              data-element-id="chat-files-find-in-chat-menu-item"
              className={buttonClassName}
              onClick={() => onOpenMessage(attachment)}
              Icon={ChatBubbleEmptyIcon}
            >
              <Trans id="Find in chat" />
            </ChatFileMenuItem>
            <ChatFileMenuItem
              data-element-id="chat-files-download-menu-item"
              className={buttonClassName}
              disabled={downloading}
              onClick={() => onDownload(attachment)}
              Icon={DownloadIcon}
            >
              <Trans id="Download" />
            </ChatFileMenuItem>
            {onDelete ? (
              <ConfirmationButton
                data-element-id="chat-files-delete-menu-item"
                className={joinClassNames("text-red-600 dark:text-red-400", buttonClassName)}
                onConfirmed={() => {
                  close();
                  onDelete(attachment);
                }}
              >
                <TrashIcon aria-hidden="true" className="w-4 h-4" />
                <Trans id="Delete" />
              </ConfirmationButton>
            ) : null}
          </MenuPanel>
        </>
      )}
    </Menu>
  );
}
