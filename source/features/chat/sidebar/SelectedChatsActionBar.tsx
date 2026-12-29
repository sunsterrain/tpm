import { Text } from "../../../shared/ui/Text.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";
import { BulkActionMenuItem } from "./BulkActionMenuItem.tsx";
import { Dropdown } from "../../../shared/ui/Dropdown.tsx";
import { SidebarBulkActionMenu } from "./SidebarBeginningPartElements.tsx";
import { InlineRow } from "../../../shared/ui/InlineRow.tsx";
import { Trans } from "@lingui/react";
import { ChevronDownIcon } from "../../../shared/icons/ChevronDownIcon.tsx";
import { PopTransition } from "../../../shared/ui/PopTransition.tsx";
import { AccountMenuPanel } from "../../../shared/ui/menus/AccountMenuPanel.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { FolderMoveIcon } from "./FolderMoveIcon.tsx";
import { ArchiveBoxIcon } from "../../../shared/icons/ArchiveBoxIcon.tsx";
import { ArchiveDownloadIcon } from "../../../shared/icons/ArchiveDownloadIcon.tsx";
import { DocumentExportIcon } from "../../../shared/icons/DocumentExportIcon.tsx";
import { TrashIcon } from "../../../shared/icons/TrashIcon.tsx";
import type { Dispatch, SetStateAction } from "react";

function SelectionActionLabel({
  alwaysDark,
  ...props
}: Omit<TextProps, "alwaysDark"> & { alwaysDark: boolean }) {
  return (
    <Text
      scale="sm"
      weight="medium"
      leading="tight"
      className={
        alwaysDark
          ? "group-disabled:text-neutral-500 text-slate-400 "
          : "text-slate-400 group-disabled:text-neutral-300 dark:group-disabled:text-neutral-500 dark:text-slate-400 "
      }
      {...props}
    />
  );
}

interface SelectedChatsActionBarProps {
  selectedChatIDs: string[];
  resolvedSidebarTheme: string;
  moveToFolder: (value: { onFolderSelected: (targetFolderID: string) => Promise<void> }) => void;
  moveChatsToFolder: (selectedChatIDs: string[], value: string | null) => void;
  stopSelecting: any;
  viewArchivedChats: boolean;
  onUnarchiveMultipleChats: (selectedChatIDs: string[]) => void;
  onArchiveMultipleChats: (selectedChatIDs: string[]) => void;
  onExportChats: (selectedChatIDs: string[]) => void;
  isConfirmingBulkDelete: boolean;
  onDeleteChats: (selectedChatIDs: string[]) => void;
  setIsConfirmingBulkDelete: Dispatch<SetStateAction<boolean>>;
}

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
}: SelectedChatsActionBarProps) {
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
