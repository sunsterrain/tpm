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

interface ChatItemMenuActionsProps {
  chat: Chat;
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

export function ChatItemMenuActions({
  chat,
  onUnarchive,
  startRenaming,
  onOpenTagsPopup,
  onMoveToFolder,
  onDuplicate,
  onArchive,
  onExport,
  showShareMenu,
  onOpenShareChatPopup,
}: ChatItemMenuActionsProps) {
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
            onClick={() => onUnarchive(chat.id)}
            aria-label={i18n._({
              id: "rOtf7B" /* Unarchive Chat */,
            })}
          >
            <Trans id="5JOLV9" /* Unarchive */ />
          </ConversationMenuItem>
        ) : (
          <>
            <ConversationMenuItem
              icon={EditPencilIcon}
              data-element-id="edit-title-button"
              onClick={startRenaming}
            >
              <Trans id="8V61zL" /* Edit Title */ />
            </ConversationMenuItem>
            <ConversationMenuItem
              icon={TagIcon}
              data-element-id="chat-item-tags-menu-item"
              onClick={() => onOpenTagsPopup?.(chat)}
            >
              {chat.tags?.length ? (
                <Trans id="ZRx6Ce" /* Update Tags */ />
              ) : (
                <Trans id="IKoyMv" /* Add Tags */ />
              )}
            </ConversationMenuItem>
            <ConversationMenuItem
              icon={FolderMoveIcon}
              data-element-id="move-to-folder-button"
              onClick={() => {
                onMoveToFolder?.(chat);
              }}
            >
              <Trans id="_DMBqC" /* Move To Folder */ />
            </ConversationMenuItem>
            <ConversationMenuItem
              icon={OverlappingSquaresIcon}
              data-element-id="duplicate-chat-button"
              onClick={() => onDuplicate(chat.id)}
            >
              <Trans id="euc6Ns" /* Duplicate */ />
            </ConversationMenuItem>
            <ConversationMenuItem
              icon={ArchiveDownloadIcon}
              data-element-id="archive-chat-button"
              onClick={() => onArchive(chat.id)}
            >
              <Trans id="B495Gs" /* Archive */ />
            </ConversationMenuItem>
          </>
        )}
        <ConversationMenuItem
          icon={DocumentExportIcon}
          data-element-id="export-chat-button"
          onClick={() => onExport(chat.id)}
        >
          <Trans id="GS-Mus" /* Export */ />
        </ConversationMenuItem>
        {showShareMenu ? (
          <ConversationMenuItem
            icon={ShareNodesIcon}
            data-element-id="share-chat-button"
            onClick={() => onOpenShareChatPopup(chat.id)}
          >
            <Trans id="Z8lGw6" /* Share */ />
          </ConversationMenuItem>
        ) : null}
      </FolderMenuPanel>
    </PopTransition>
  );
}
