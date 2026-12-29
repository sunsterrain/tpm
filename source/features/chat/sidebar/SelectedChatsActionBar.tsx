import { Menu } from "@headlessui/react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import type { ComponentProps, Dispatch, SetStateAction } from "react";
import { type MenuTriggerProps, MenuTrigger } from "../../../shared/ui/MenuTrigger.tsx";

import { BulkActionMenuItem } from "./BulkActionMenuItem.tsx";

import { Trans } from "@lingui/react";
import { ChevronDownIcon } from "../../../shared/icons/ChevronDownIcon.tsx";
import { PopTransition } from "../../../shared/ui/PopTransition.tsx";
import { AccountMenuPanel } from "../../../shared/ui/menus/AccountMenuPanel.tsx";

import { FolderMoveIcon } from "./FolderMoveIcon.tsx";
import { ArchiveBoxIcon } from "../../../shared/icons/ArchiveBoxIcon.tsx";
import { ArchiveDownloadIcon } from "../../../shared/icons/ArchiveDownloadIcon.tsx";
import { DocumentExportIcon } from "../../../shared/icons/DocumentExportIcon.tsx";
import { TrashIcon } from "../../../shared/icons/TrashIcon.tsx";

function SelectionActionLabel({
  alwaysDark,
  ...props
}: Omit<ComponentProps<"span">, "alwaysDark"> & { alwaysDark: boolean }) {
  return (
    <span
      className={`text-sm font-medium leading-tight ${
        alwaysDark
          ? "group-disabled:text-neutral-500 text-slate-400 "
          : "text-slate-400 group-disabled:text-neutral-300 dark:group-disabled:text-neutral-500 dark:text-slate-400 "
      }`}
      {...props}
    />
  );
}

interface SelectedChatsActionBarProps {
  selectedChatIDs: string[];
  resolvedSidebarTheme: string;
  moveToFolder: (value: { onFolderSelected: (targetFolderID: string) => Promise<void> }) => void;
  moveChatsToFolder: (selectedChatIDs: string[], value: string | null) => void;
  stopSelecting: () => void;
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
    <Menu as="div" className="relative grow w-full">
      <SidebarBulkActionMenu
        data-element-id="sidebar-bulk-action-menu-button"
        disabled={!selectedChatIDs.length}
        className="ps-3.5 leading-tight"
        alwaysDark={resolvedSidebarTheme === "always-dark"}
      >
        <span className="flex items-center gap-0.5">
          <Trans id="Bulk Action " />
          <SelectionActionLabel alwaysDark={resolvedSidebarTheme === "always-dark"}>
            ({selectedChatIDs.length})
          </SelectionActionLabel>
        </span>
        <ChevronDownIcon className="w-[18px] h-[18px] flex-shrink-0" aria-hidden="true" />
      </SidebarBulkActionMenu>
      <PopTransition>
        <AccountMenuPanel
          data-element-id="sidebar-bulk-action-menu"
          modal={false}
          className="absolute top-full start-0 end-0"
        >
          <div className="px-1 py-1">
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
              <Trans id="Move To Folder" />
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
                <Trans id="Unarchive" />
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
                <Trans id="Archive" />
              </BulkActionMenuItem>
            )}
            <BulkActionMenuItem
              icon={DocumentExportIcon}
              data-element-id="sidebar-bulk-export-menu-item"
              onClick={() => {
                onExportChats(selectedChatIDs);
              }}
            >
              <Trans id="Export" />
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
              {isConfirmingBulkDelete ? <Trans id="Sure?" /> : <Trans id="Delete" />}
            </BulkActionMenuItem>
          </div>
        </AccountMenuPanel>
      </PopTransition>
    </Menu>
  );
}

function SidebarBulkActionMenu({
  alwaysDark,
  ...props
}: Omit<MenuTriggerProps, "alwaysDark"> & { alwaysDark: boolean }) {
  return (
    <MenuTrigger
      {...props}
      className={joinClassNames(
        `flex items-center justify-center rounded-lg font-semibold w-full transition-all text-sm text-center cursor-default border gap-x-1.5 group pe-2.5 h-9 disabled:bg-transparent ${
          alwaysDark
            ? "hover:bg-gray-500 disabled:border-neutral-600 disabled:text-neutral-500 border-slate-600 text-white hover:bg-white/20 active:bg-white/25"
            : "text-slate-900 border-slate-400 hover:bg-slate-900/10 active:bg-slate-900/15 disabled:text-neutral-400 disabled:border-neutral-300 dark:disabled:border-neutral-600 dark:disabled:text-neutral-500 dark:border-slate-600 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25"
        }`,
        props.className,
      )}
    />
  );
}
