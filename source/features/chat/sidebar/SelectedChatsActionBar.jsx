import { Dropdown } from "../../../shared/ui/Dropdown.jsx";
import { SidebarBulkActionMenu } from "./SidebarBeginningPartElements.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { InlineRow } from "../../../shared/ui/InlineRow.jsx";
import { Trans } from "@lingui/react";
import { ChevronDownIcon } from "../../../shared/icons/ChevronDownIcon.jsx";
import { PopTransition } from "../../../shared/ui/PopTransition.jsx";
import { AccountMenuPanel } from "../../../shared/ui/menus/AccountMenuPanel.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { MenuItem } from "@headlessui/react";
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
        className={joinClassNames(
          "ps-3.5 leading-tight",
          resolvedSidebarTheme === "always-dark"
            ? "hover:bg-gray-500 disabled:border-neutral-600 disabled:text-neutral-500 border-slate-600 text-white hover:bg-white/20 active:bg-white/25"
            : "text-slate-900 border-slate-400 hover:bg-slate-900/10 active:bg-slate-900/15 disabled:text-neutral-400 disabled:border-neutral-300 dark:disabled:border-neutral-600 dark:disabled:text-neutral-500 dark:border-slate-600 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25",
        )}
      >
        <InlineRow className="jsx-7078ffb922cb3c38" gap="0.5">
          <Trans id="s68EDj" /* Bulk Action */ />
          <span
            className={
              "jsx-7078ffb922cb3c38 " +
              (joinClassNames(
                "text-sm font-medium leading-tight",
                resolvedSidebarTheme === "always-dark"
                  ? "group-disabled:text-neutral-500 text-slate-400 "
                  : "text-slate-400 group-disabled:text-neutral-300 dark:group-disabled:text-neutral-500 dark:text-slate-400 ",
              ) || "")
            }
          >
            ({selectedChatIDs.length})
          </span>
        </InlineRow>
        <ChevronDownIcon className="w-[18px] h-[18px] flex-shrink-0" aria-hidden="true" />
      </SidebarBulkActionMenu>
      <PopTransition>
        <AccountMenuPanel
          data-element-id="sidebar-bulk-action-menu"
          modal={false}
          placement="belowStart"
          className="end-0"
        >
          <Stack className="jsx-7078ffb922cb3c38" px="1" py="1">
            <MenuItem>
              <button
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
                className={
                  "jsx-7078ffb922cb3c38 " +
                  (joinClassNames(
                    "cursor-default group flex shrink-0 whitespace-nowrap space-x-2 w-full items-center rounded-md px-2 py-2 text-sm",
                    "data-[focus]:bg-blue-600 data-[focus]:text-white text-gray-900",
                  ) || "")
                }
              >
                <FolderMoveIcon className="w-4 h-4" aria-hidden="true" />
                <span className="jsx-7078ffb922cb3c38">
                  <Trans id="_DMBqC" /* Move To Folder */ />
                </span>
              </button>
            </MenuItem>
            {viewArchivedChats ? (
              <MenuItem>
                <button
                  data-element-id="sidebar-bulk-unarchive-menu-item"
                  onClick={() => {
                    onUnarchiveMultipleChats(selectedChatIDs);
                    stopSelecting();
                  }}
                  className={
                    "jsx-7078ffb922cb3c38 " +
                    (joinClassNames(
                      "cursor-default group flex shrink-0 whitespace-nowrap space-x-2 w-full items-center rounded-md px-2 py-2 text-sm",
                      "data-[focus]:bg-blue-600 data-[focus]:text-white text-gray-900",
                    ) || "")
                  }
                >
                  <ArchiveBoxIcon className="w-4 h-4" aria-hidden="true" />
                  <span className="jsx-7078ffb922cb3c38">
                    <Trans id="5JOLV9" /* Unarchive */ />
                  </span>
                </button>
              </MenuItem>
            ) : (
              <MenuItem>
                <button
                  data-element-id="sidebar-bulk-archive-menu-item"
                  onClick={() => {
                    onArchiveMultipleChats(selectedChatIDs);
                    stopSelecting();
                  }}
                  className={
                    "jsx-7078ffb922cb3c38 " +
                    (joinClassNames(
                      "cursor-default group flex shrink-0 whitespace-nowrap space-x-2 w-full items-center rounded-md px-2 py-2 text-sm",
                      "data-[focus]:bg-blue-600 data-[focus]:text-white text-gray-900",
                    ) || "")
                  }
                >
                  <ArchiveDownloadIcon className="w-4 h-4" aria-hidden="true" />
                  <span className="jsx-7078ffb922cb3c38">
                    <Trans id="B495Gs" /* Archive */ />
                  </span>
                </button>
              </MenuItem>
            )}
            <MenuItem>
              <button
                data-element-id="sidebar-bulk-export-menu-item"
                onClick={() => {
                  onExportChats(selectedChatIDs);
                }}
                className={
                  "jsx-7078ffb922cb3c38 " +
                  (joinClassNames(
                    "cursor-default group flex shrink-0 whitespace-nowrap space-x-2 w-full items-center rounded-md px-2 py-2 text-sm",
                    "data-[focus]:bg-blue-600 data-[focus]:text-white text-gray-900",
                  ) || "")
                }
              >
                <DocumentExportIcon className="w-4 h-4" aria-hidden="true" />
                <span className="jsx-7078ffb922cb3c38">
                  <Trans id="GS-Mus" /* Export */ />
                </span>
              </button>
            </MenuItem>
            <MenuItem>
              <button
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
                className={
                  "jsx-7078ffb922cb3c38 " +
                  (joinClassNames(
                    "cursor-default group flex shrink-0 whitespace-nowrap space-x-2 w-full items-center rounded-md px-2 py-2 text-sm",
                    "data-[focus]:bg-red-600 data-[focus]:text-white text-red-500",
                    isConfirmingBulkDelete && "!bg-red-500 text-white",
                  ) || "")
                }
              >
                <TrashIcon className="w-4 h-4" aria-hidden="true" />
                <span className="jsx-7078ffb922cb3c38">
                  {isConfirmingBulkDelete ? (
                    <Trans id="Aqw8Kb" /* Sure? */ />
                  ) : (
                    <Trans id="cnGeoo" /* Delete */ />
                  )}
                </span>
              </button>
            </MenuItem>
          </Stack>
        </AccountMenuPanel>
      </PopTransition>
    </Dropdown>
  );
}
