import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { type ComponentProps, type MouseEventHandler, Fragment } from "react";
import { IconButton } from "../../../shared/ui/IconButton.tsx";
import { StarFilledIcon } from "../../../shared/icons/StarFilledIcon.tsx";
import { tooltip } from "../../../shared/ui/tooltip.ts";
import { ChatItemMenuActions } from "./ChatItemMenuActions.tsx";
import { Menu } from "@headlessui/react";

import { ConfirmationButton } from "../../../shared/ui/ConfirmationButton.tsx";
import { i18n } from "@lingui/core";
import { TrashIcon } from "../../../shared/icons/TrashIcon.tsx";

import { StarOutlineIcon } from "../../../shared/icons/StarOutlineIcon.tsx";
import { FolderMenuTrigger } from "../ui/FolderMenuTrigger.tsx";
import { MoreVerticalIcon } from "../../../shared/icons/MoreVerticalIcon.tsx";
import type { Chat } from "../../../shared/types";

interface ChatItemActionsPanelProps {
  onDelete: (id: string) => void;
  chat: Chat;
  resolvedSidebarTheme: string;
  toggleFavorite: MouseEventHandler<HTMLButtonElement>;
  onUnarchive: (id: string) => void;
  startRenaming: MouseEventHandler<HTMLButtonElement>;
  onOpenTagsPopup: (chat: Chat) => void;
  onMoveToFolder: (chat: Chat) => void;
  onDuplicate: (id: string) => void;
  onArchive: (id: string) => void;
  onExport: (id: string) => void;
  showShareMenu: boolean;
  onOpenShareChatPopup: (id: string) => void;
}

export function ChatItemActionsPanel({
  onDelete,
  chat,
  resolvedSidebarTheme,
  toggleFavorite,
  onUnarchive,
  startRenaming,
  onOpenTagsPopup,
  onMoveToFolder,
  onDuplicate,
  onArchive,
  onExport,
  showShareMenu,
  onOpenShareChatPopup,
}: ChatItemActionsPanelProps) {
  return (
    <div data-element-id="chat-item-actions-panel" onClick={(event) => event.stopPropagation()}>
      <Menu as={Fragment}>
        {({ open }) => (
          <div data-open={open} className="flex items-center justify-center group">
            <ConfirmationButton
              data-element-id="chat-item-delete-button"
              onConfirmed={() => onDelete(chat.id)}
              className={`pointer-fine:opacity-0 pointer-fine:w-0 pointer-fine:group-hover:opacity-100 pointer-fine:group-hover:w-auto group-[&[data-open=true]]:opacity-100 group-[&[data-open=true]]:w-auto flex items-center justify-center rounded-md transition-all text-sm p-1 cursor-default leading-none ${resolvedSidebarTheme === "always-dark" ? "disabled:text-neutral-400" : "disabled:text-neutral-50 dark:disabled:text-neutral-400"}`}
              variant={resolvedSidebarTheme === "always-dark" ? "sidebarDark" : "sidebar"}
              aria-label={i18n._("Delete Chat")}
              {...tooltip(i18n._("Delete Chat"))}
            >
              <TrashIcon className="w-5 h-5 md:w-4 md:h-4" />
            </ConfirmationButton>
            {chat.archivedAt ? null : (
              <ChatItemFavoriteButton
                data-element-id="chat-item-favorite-button"
                aria-label={chat.favoritedAt ? i18n._("Unfavorite Chat") : i18n._("Favorite Chat")}
                {...tooltip(chat.favoritedAt ? i18n._("Unfavorite Chat") : i18n._("Favorite Chat"))}
                onClick={toggleFavorite}
                variant={resolvedSidebarTheme === "always-dark" ? "sidebarDark" : "sidebar"}
                className={`${resolvedSidebarTheme === "always-dark" ? "disabled:text-neutral-400" : "disabled:text-neutral-50 dark:disabled:text-neutral-400"} ${!chat.favoritedAt ? "pointer-fine:opacity-0 pointer-fine:w-0 pointer-fine:group-hover:opacity-100 pointer-fine:group-hover:w-auto group-[&[data-open=true]]:opacity-100 group-[&[data-open=true]]:w-auto" : ""}`}
              >
                {chat.favoritedAt ? (
                  <StarFilledIcon className="text-amber-400 w-5 h-5 md:w-4 md:h-4" />
                ) : (
                  <StarOutlineIcon className="w-5 h-5 md:w-4 md:h-4" />
                )}
              </ChatItemFavoriteButton>
            )}
            <FolderMenuTrigger
              data-element-id="chat-item-menu-button"
              aria-label={i18n._("Chat settings")}
              className={`pointer-fine:opacity-0 pointer-fine:w-0 pointer-fine:group-hover:opacity-100 pointer-fine:group-hover:w-auto group-[&[data-open=true]]:opacity-100 group-[&[data-open=true]]:w-auto ${resolvedSidebarTheme === "always-dark" ? "disabled:text-neutral-400" : "disabled:text-neutral-50 dark:disabled:text-neutral-400"}`}
              variant={resolvedSidebarTheme === "always-dark" ? "sidebarDark" : "sidebar"}
            >
              <MoreVerticalIcon className="w-5 h-5 md:w-4 md:h-4" />
            </FolderMenuTrigger>
            <ChatItemMenuActions
              chat={chat}
              onUnarchive={onUnarchive}
              startRenaming={startRenaming}
              onOpenTagsPopup={onOpenTagsPopup}
              onMoveToFolder={onMoveToFolder}
              onDuplicate={onDuplicate}
              onArchive={onArchive}
              onExport={onExport}
              showShareMenu={showShareMenu}
              onOpenShareChatPopup={onOpenShareChatPopup}
            />
          </div>
        )}
      </Menu>
    </div>
  );
}

function ChatItemFavoriteButton(props: ComponentProps<typeof IconButton>) {
  return (
    <IconButton
      padding="icon"
      {...props}
      className={joinClassNames(
        "rounded-md flex items-center justify-center aspect-square cursor-default hover:bg-white/20 flex-shrink-0",
        props.className,
      )}
    />
  );
}
