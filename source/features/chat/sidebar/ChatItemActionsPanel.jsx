import { ChatItemMenuActions } from "./ChatItemMenuActions.jsx";
import { Menu } from "@headlessui/react";
import { Fragment } from "react";
import { CenteredRow } from "../../../shared/ui/CenteredRow.jsx";
import { ConfirmationButton } from "../../../shared/ui/ConfirmationButton.jsx";
import { i18n } from "@lingui/core";
import { TrashIcon } from "../../../shared/icons/TrashIcon.jsx";
import { ChatItemFavoriteButton, StarredChatIcon } from "./ChatItemSelectPanelElements.jsx";
import { StarOutlineIcon } from "../../../shared/icons/StarOutlineIcon.jsx";
import { FolderMenuTrigger } from "../ui/FolderMenuTrigger.jsx";
import { MoreVerticalIcon } from "../../../shared/icons/MoreVerticalIcon.jsx";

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
}) {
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
              data-tooltip-id="global"
              data-tooltip-content={i18n._({
                id: "pKnsVf" /* Delete Chat */,
              })}
            >
              <TrashIcon className="w-5 h-5 md:w-4 md:h-4" />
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
                data-tooltip-id="global"
                data-tooltip-content={
                  chat.favoritedAt
                    ? i18n._({
                        id: "MlM6IH" /* Unfavorite Chat */,
                      })
                    : i18n._({
                        id: "Uh3UT-" /* Favorite Chat */,
                      })
                }
                onClick={toggleFavorite}
                variant={resolvedSidebarTheme === "always-dark" ? "sidebarDark" : "sidebar"}
                mutedText={resolvedSidebarTheme === "always-dark" ? "light" : "sidebar"}
                revealOnHover={!chat.favoritedAt}
              >
                {chat.favoritedAt ? (
                  <StarredChatIcon />
                ) : (
                  <StarOutlineIcon className="w-5 h-5 md:w-4 md:h-4" />
                )}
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
          </CenteredRow>
        )}
      </Menu>
    </div>
  );
}
