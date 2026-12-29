import { PopTransition } from "../../../shared/ui/PopTransition.tsx";
import { FolderMenuPanel } from "../../../shared/ui/menus/FolderMenuPanel.tsx";
import { ConversationMenuItem } from "../ui/ConversationMenuItem.tsx";
import { i18n } from "@lingui/core";
import { ArchiveBoxIcon } from "../../../shared/icons/ArchiveBoxIcon.tsx";
import { Trans } from "@lingui/react";
import { EditPencilIcon } from "../../../shared/icons/EditPencilIcon.tsx";
import { TagIcon } from "../../../shared/icons/TagIcon.tsx";
import { FolderMoveIcon } from "./FolderMoveIcon.tsx";
import { OverlappingSquaresIcon } from "../../../shared/icons/OverlappingSquaresIcon.tsx";
import { ArchiveDownloadIcon } from "../../../shared/icons/ArchiveDownloadIcon.tsx";
import { DocumentExportIcon } from "../../../shared/icons/DocumentExportIcon.tsx";
import { ShareNodesIcon } from "../../../shared/icons/ShareNodesIcon.tsx";
import type { Chat } from "../../../shared/types";
import type { MouseEventHandler } from "react";

/** What the menu and the buttons of one chat in the sidebar can do. */
export interface ChatItemActions {
  onDelete?: (id: string) => void;
  toggleFavorite: MouseEventHandler<HTMLButtonElement>;
  startRenaming: () => void;
  onOpenTagsPopup: (chat: Chat) => void;
  onMoveToFolder?: (chat: Chat) => void;
  onDuplicate: (id: string) => void;
  onArchive: (id: string) => void;
  onUnarchive: (id: string) => void;
  onExport?: (id: string) => void;
  onOpenShareChatPopup: (id: string) => void;
}

interface ChatItemMenuActionsProps {
  chat: Chat;
  actions: ChatItemActions;
  showShareMenu: boolean;
}

export function ChatItemMenuActions({ chat, actions, showShareMenu }: ChatItemMenuActionsProps) {
  return (
    <PopTransition>
      <FolderMenuPanel
        data-element-id="chat-item-menu"
        modal={false}
        anchor="bottom end"
        className="ring-opacity-5"
      >
        {chat.archivedAt ? (
          <ConversationMenuItem
            icon={ArchiveBoxIcon}
            data-element-id="chat-item-unarchive-menu-item"
            onClick={() => actions.onUnarchive(chat.id)}
            aria-label={i18n._("Unarchive Chat")}
          >
            <Trans id="Unarchive" />
          </ConversationMenuItem>
        ) : (
          <>
            <ConversationMenuItem
              icon={EditPencilIcon}
              data-element-id="edit-title-button"
              onClick={actions.startRenaming}
            >
              <Trans id="Edit Title" />
            </ConversationMenuItem>
            <ConversationMenuItem
              icon={TagIcon}
              data-element-id="chat-item-tags-menu-item"
              onClick={() => actions.onOpenTagsPopup?.(chat)}
            >
              {chat.tags?.length ? <Trans id="Update Tags" /> : <Trans id="Add Tags" />}
            </ConversationMenuItem>
            <ConversationMenuItem
              icon={FolderMoveIcon}
              data-element-id="move-to-folder-button"
              onClick={() => {
                actions.onMoveToFolder?.(chat);
              }}
            >
              <Trans id="Move To Folder" />
            </ConversationMenuItem>
            <ConversationMenuItem
              icon={OverlappingSquaresIcon}
              data-element-id="duplicate-chat-button"
              onClick={() => actions.onDuplicate(chat.id)}
            >
              <Trans id="Duplicate" />
            </ConversationMenuItem>
            <ConversationMenuItem
              icon={ArchiveDownloadIcon}
              data-element-id="archive-chat-button"
              onClick={() => actions.onArchive(chat.id)}
            >
              <Trans id="Archive" />
            </ConversationMenuItem>
          </>
        )}
        <ConversationMenuItem
          icon={DocumentExportIcon}
          data-element-id="export-chat-button"
          onClick={() => actions.onExport!(chat.id)}
        >
          <Trans id="Export" />
        </ConversationMenuItem>
        {showShareMenu ? (
          <ConversationMenuItem
            icon={ShareNodesIcon}
            data-element-id="share-chat-button"
            onClick={() => actions.onOpenShareChatPopup(chat.id)}
          >
            <Trans id="Share" />
          </ConversationMenuItem>
        ) : null}
      </FolderMenuPanel>
    </PopTransition>
  );
}
