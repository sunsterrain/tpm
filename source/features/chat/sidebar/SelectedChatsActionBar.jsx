import { SelectionActionLabel } from "./SelectedChatsActionBarElements.jsx";
import { BulkActionMenuItem } from "./BulkActionMenuItem.jsx";
import { Dropdown } from "../../../shared/ui/Dropdown.jsx";
import { SidebarBulkActionMenu } from "./SidebarBeginningPartElements.jsx";
import { InlineRow } from "../../../shared/ui/InlineRow.jsx";
import { Trans } from "@lingui/react";
import { ChevronDownIcon } from "../../../shared/icons/ChevronDownIcon.jsx";
import { PopTransition } from "../../../shared/ui/PopTransition.jsx";
import { AccountMenuPanel } from "../../../shared/ui/menus/AccountMenuPanel.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { FolderMoveIcon } from "./FolderMoveIcon.jsx";
import { ArchiveBoxIcon } from "../../../shared/icons/ArchiveBoxIcon.jsx";
import { ArchiveDownloadIcon } from "../../../shared/icons/ArchiveDownloadIcon.jsx";
import { DocumentExportIcon } from "../../../shared/icons/DocumentExportIcon.jsx";
import { TrashIcon } from "../../../shared/icons/TrashIcon.jsx";

export function SelectedChatsActionBar({
  selectedChatIDs,
  resolvedSidebarTheme,
  moveToFolder,
  moveChatsToFolder,
  stopSelecting,
  viewArchivedChats,
  onUnarchiveMultipleChats,
  onArchiveMultipleChats,
  onExportChats,
  isConfirmingBulkDelete,
  onDeleteChats,
  setIsConfirmingBulkDelete,
}) {
  return (
    <Dropdown position="relative" grow="fill" fullWidth>
      <SidebarBulkActionMenu
        data-element-id="sidebar-bulk-action-menu-button"
        disabled={!selectedChatIDs.length}
        ps="3.5"
        leading="tight"
        alwaysDark={resolvedSidebarTheme === "always-dark"}
      >
        <InlineRow gap="0.5">
          <Trans id="s68EDj" /* Bulk Action */ />
          <SelectionActionLabel alwaysDark={resolvedSidebarTheme === "always-dark"}>
            ({selectedChatIDs.length})
          </SelectionActionLabel>
        </InlineRow>
        <ChevronDownIcon size="18px" shrinkNone aria-hidden="true" />
      </SidebarBulkActionMenu>
      <PopTransition>
        <AccountMenuPanel
          data-element-id="sidebar-bulk-action-menu"
          modal={false}
          placement="belowStart"
          end="0"
        >
          <Stack px="1" py="1">
            <BulkActionMenuItem
              icon={FolderMoveIcon}
              data-element-id="sidebar-bulk-move-menu-item"
              onClick={() => {
                moveToFolder({
                  onFolderSelected: async (targetFolderID) => {
                    await moveChatsToFolder(
                      selectedChatIDs,
                      targetFolderID === "ROOT" ? null : targetFolderID,
                    );
                    stopSelecting();
                  },
                });
              }}
            >
              <Trans id="_DMBqC" /* Move To Folder */ />
            </BulkActionMenuItem>
            {viewArchivedChats ? (
              <BulkActionMenuItem
                icon={ArchiveBoxIcon}
                data-element-id="sidebar-bulk-unarchive-menu-item"
                onClick={() => {
                  onUnarchiveMultipleChats(selectedChatIDs);
                  stopSelecting();
                }}
              >
                <Trans id="5JOLV9" /* Unarchive */ />
              </BulkActionMenuItem>
            ) : (
              <BulkActionMenuItem
                icon={ArchiveDownloadIcon}
                data-element-id="sidebar-bulk-archive-menu-item"
                onClick={() => {
                  onArchiveMultipleChats(selectedChatIDs);
                  stopSelecting();
                }}
              >
                <Trans id="B495Gs" /* Archive */ />
              </BulkActionMenuItem>
            )}
            <BulkActionMenuItem
              icon={DocumentExportIcon}
              data-element-id="sidebar-bulk-export-menu-item"
              onClick={() => {
                onExportChats(selectedChatIDs);
              }}
            >
              <Trans id="GS-Mus" /* Export */ />
            </BulkActionMenuItem>
            <BulkActionMenuItem
              icon={TrashIcon}
              tone="danger"
              isConfirming={isConfirmingBulkDelete}
              data-element-id="sidebar-bulk-delete-menu-item"
              onClickCapture={(event) => {
                if (isConfirmingBulkDelete) {
                  onDeleteChats(selectedChatIDs);
                  stopSelecting();
                } else {
                  event.stopPropagation();
                  setIsConfirmingBulkDelete(true);
                }
              }}
            >
              {isConfirmingBulkDelete ? (
                <Trans id="Aqw8Kb" /* Sure? */ />
              ) : (
                <Trans id="cnGeoo" /* Delete */ />
              )}
            </BulkActionMenuItem>
          </Stack>
        </AccountMenuPanel>
      </PopTransition>
    </Dropdown>
  );
}
