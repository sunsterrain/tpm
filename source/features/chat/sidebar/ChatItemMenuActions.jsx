import { PopTransition } from "../../../shared/ui/PopTransition.jsx";
import { FolderMenuPanel } from "../../../shared/ui/menus/FolderMenuPanel.jsx";
import { MenuItem } from "@headlessui/react";
import { ConversationMenuButton } from "../ui/ConversationMenuButton.jsx";
import { i18n } from "@lingui/core";
import { ArchiveBoxIcon } from "../../../shared/icons/ArchiveBoxIcon.jsx";
import { Trans } from "@lingui/react";
import { EditPencilIcon } from "../../../shared/icons/EditPencilIcon.jsx";
import { TagIcon } from "../../../shared/icons/TagIcon.jsx";
import { FolderMoveIcon } from "./FolderMoveIcon.jsx";
import { OverlappingSquaresIcon } from "../../../shared/icons/OverlappingSquaresIcon.jsx";
import { ArchiveDownloadIcon } from "../../../shared/icons/ArchiveDownloadIcon.jsx";
import { DocumentExportIcon } from "../../../shared/icons/DocumentExportIcon.jsx";
import { ShareNodesIcon } from "../../../shared/icons/ShareNodesIcon.jsx";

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
}) {
  return (
    <PopTransition>
      <FolderMenuPanel
        data-element-id="chat-item-menu"
        modal={false}
        anchor="bottom end"
        className="ring-opacity-5"
      >
        {chat.archivedAt ? (
          <MenuItem>
            <ConversationMenuButton
              data-element-id="chat-item-unarchive-menu-item"
              onClick={() => onUnarchive(chat.id)}
              aria-label={i18n._({
                id: "rOtf7B" /* Unarchive Chat */,
              })}
            >
              <ArchiveBoxIcon className="w-4 h-4" />
              <span>
                <Trans id="5JOLV9" /* Unarchive */ />
              </span>
            </ConversationMenuButton>
          </MenuItem>
        ) : (
          <>
            <MenuItem>
              <ConversationMenuButton data-element-id="edit-title-button" onClick={startRenaming}>
                <EditPencilIcon className="w-4 h-4" />
                <span>
                  <Trans id="8V61zL" /* Edit Title */ />
                </span>
              </ConversationMenuButton>
            </MenuItem>
            <MenuItem>
              <ConversationMenuButton
                data-element-id="chat-item-tags-menu-item"
                onClick={() => onOpenTagsPopup?.(chat)}
              >
                <TagIcon className="w-4 h-4" />
                <span>
                  {chat.tags?.length ? (
                    <Trans id="ZRx6Ce" /* Update Tags */ />
                  ) : (
                    <Trans id="IKoyMv" /* Add Tags */ />
                  )}
                </span>
              </ConversationMenuButton>
            </MenuItem>
            <MenuItem>
              <ConversationMenuButton
                data-element-id="move-to-folder-button"
                onClick={() => {
                  onMoveToFolder?.(chat);
                }}
              >
                <FolderMoveIcon className="w-4 h-4" />
                <span>
                  <Trans id="_DMBqC" /* Move To Folder */ />
                </span>
              </ConversationMenuButton>
            </MenuItem>
            <MenuItem>
              <ConversationMenuButton
                data-element-id="duplicate-chat-button"
                onClick={() => onDuplicate(chat.id)}
              >
                <OverlappingSquaresIcon className="w-4 h-4" />
                <span>
                  <Trans id="euc6Ns" /* Duplicate */ />
                </span>
              </ConversationMenuButton>
            </MenuItem>
            <MenuItem>
              <ConversationMenuButton
                data-element-id="archive-chat-button"
                onClick={() => onArchive(chat.id)}
              >
                <ArchiveDownloadIcon className="w-4 h-4" />
                <span>
                  <Trans id="B495Gs" /* Archive */ />
                </span>
              </ConversationMenuButton>
            </MenuItem>
          </>
        )}
        <MenuItem>
          <ConversationMenuButton
            data-element-id="export-chat-button"
            onClick={() => onExport(chat.id)}
          >
            <DocumentExportIcon className="w-4 h-4" />
            <span>
              <Trans id="GS-Mus" /* Export */ />
            </span>
          </ConversationMenuButton>
        </MenuItem>
        {showShareMenu ? (
          <MenuItem>
            <ConversationMenuButton
              data-element-id="share-chat-button"
              onClick={() => onOpenShareChatPopup(chat.id)}
            >
              <ShareNodesIcon className="w-4 h-4" />
              <span>
                <Trans id="Z8lGw6" /* Share */ />
              </span>
            </ConversationMenuButton>
          </MenuItem>
        ) : null}
      </FolderMenuPanel>
    </PopTransition>
  );
}
