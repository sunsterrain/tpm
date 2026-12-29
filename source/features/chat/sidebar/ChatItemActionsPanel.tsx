import { tooltip } from "../../../shared/ui/tooltip.ts";
import { ChatItemMenuActions } from "./ChatItemMenuActions.tsx";
import { Menu } from "@headlessui/react";
import { Fragment } from "react";
import { CenteredRow } from "../../../shared/ui/CenteredRow.tsx";
import { ConfirmationButton } from "../../../shared/ui/ConfirmationButton.tsx";
import { i18n } from "@lingui/core";
import { TrashIcon } from "../../../shared/icons/TrashIcon.tsx";
import { ChatItemFavoriteButton, StarredChatIcon } from "./ChatItemSelectPanelElements.tsx";
import { StarOutlineIcon } from "../../../shared/icons/StarOutlineIcon.tsx";
import { FolderMenuTrigger } from "../ui/FolderMenuTrigger.tsx";
import { MoreVerticalIcon } from "../../../shared/icons/MoreVerticalIcon.tsx";
import type { Chat } from "../../../shared/types";
import type { MouseEventHandler } from "react";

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
          <CenteredRow data-open={open} group>
            <ConfirmationButton
              data-element-id="chat-item-delete-button"
              onConfirmed={() => onDelete(chat.id)}
              revealOnHover
              layout="rowCenter"
              rounded="md"
              transition="all"
              scale="sm"
              padding="icon"
              cursor="default"
              leading="none"
              variant={resolvedSidebarTheme === "always-dark" ? "sidebarDark" : "sidebar"}
              mutedText={resolvedSidebarTheme === "always-dark" ? "light" : "sidebar"}
              aria-label={i18n._({
                id: "pKnsVf" /* Delete Chat */,
              })}
              {...tooltip(
                i18n._({
                  id: "pKnsVf" /* Delete Chat */,
                }),
              )}
            >
              <TrashIcon size="5" sizeMd="4" />
            </ConfirmationButton>
            {chat.archivedAt ? null : (
              <ChatItemFavoriteButton
                data-element-id="chat-item-favorite-button"
                aria-label={
                  chat.favoritedAt
                    ? i18n._({
                        id: "MlM6IH" /* Unfavorite Chat */,
                      })
                    : i18n._({
                        id: "Uh3UT-" /* Favorite Chat */,
                      })
                }
                {...tooltip(
                  chat.favoritedAt
                    ? i18n._({
                        id: "MlM6IH" /* Unfavorite Chat */,
                      })
                    : i18n._({
                        id: "Uh3UT-" /* Favorite Chat */,
                      }),
                )}
                onClick={toggleFavorite}
                variant={resolvedSidebarTheme === "always-dark" ? "sidebarDark" : "sidebar"}
                mutedText={resolvedSidebarTheme === "always-dark" ? "light" : "sidebar"}
                revealOnHover={!chat.favoritedAt}
              >
                {chat.favoritedAt ? <StarredChatIcon /> : <StarOutlineIcon size="5" sizeMd="4" />}
              </ChatItemFavoriteButton>
            )}
            <FolderMenuTrigger
              data-element-id="chat-item-menu-button"
              aria-label={i18n._({
                id: "t-yDOf" /* Chat settings */,
              })}
              revealOnHover
              variant={resolvedSidebarTheme === "always-dark" ? "sidebarDark" : "sidebar"}
              mutedText={resolvedSidebarTheme === "always-dark" ? "light" : "sidebar"}
            >
              <MoreVerticalIcon size="5" sizeMd="4" />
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
          </CenteredRow>
        )}
      </Menu>
    </div>
  );
}
