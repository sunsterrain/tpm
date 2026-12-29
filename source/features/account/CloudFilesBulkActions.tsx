import { type MenuTriggerProps, MenuTrigger } from "../../shared/ui/MenuTrigger.tsx";
import { tooltip } from "../../shared/ui/tooltip.ts";

import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.tsx";

import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { TrailingMutedText } from "./ui/TrailingMutedText.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { SmallTrashIcon } from "./ui/SmallTrashIcon.tsx";

import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.tsx";
import { AnchoredMenuPanel } from "./ui/AnchoredMenuPanel.tsx";
import { Menu, MenuItem } from "@headlessui/react";
import { DangerMenuItem } from "./ui/DangerMenuItem.tsx";
import { TrashIcon } from "../../shared/icons/TrashIcon.tsx";
import type { Dispatch, SetStateAction } from "react";

interface CloudFilesBulkActionsProps {
  deleteFiles: (files: File[]) => void;
  files: any[];
  selectedFiles: Record<string, any>;
  selectedFileCount: number;
  isBusy: boolean;
  deletingFileID: string | null;
  isDeletingEveryFile: boolean;
  isDeleting: boolean;
  setIsDeleteDialogOpen: Dispatch<SetStateAction<boolean>>;
  totalCount: number;
}

export function CloudFilesBulkActions({
  deleteFiles,
  files,
  selectedFiles,
  selectedFileCount,
  isBusy,
  deletingFileID,
  isDeletingEveryFile,
  isDeleting,
  setIsDeleteDialogOpen,
  totalCount,
}: CloudFilesBulkActionsProps) {
  return (
    <div className="inline-flex rounded-md items-stretch">
      <ConfirmationButton
        icon={
          isBusy && !deletingFileID && selectedFileCount > 0 ? (
            <TrailingMutedText>
              <LoadingSpinner />
            </TrailingMutedText>
          ) : (
            <SmallTrashIcon />
          )
        }
        data-element-id="cloud-files-bulk-delete-button"
        onConfirmed={() => {
          deleteFiles(files.filter((item) => selectedFiles[item.id]));
        }}
        disabled={selectedFileCount === 0 || isBusy || deletingFileID}
        variant="red"
        className={`disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-200 inline-flex items-center justify-center px-3 py-2 rounded-lg font-medium gap-1.5 transition-colors text-sm text-center whitespace-nowrap relative overflow-hidden focus-visible:outline-offset-2 ${isDeletingEveryFile ? "rounded-e-none" : ""}`}
        confirmText={() => (
          <span
            {...tooltip(i18n._("Click again to confirm"))}
            className="text-white font-medium px-2.5"
          >
            <Trans id="Sure?" />
          </span>
        )}
      >
        <Trans id="Delete" />
      </ConfirmationButton>
      {isDeletingEveryFile ? (
        <Menu as="div" className="relative">
          <CloudFilesBulkActionsMenu
            data-element-id="cloud-files-bulk-actions-menu-button"
            disabled={isBusy || isDeleting || deletingFileID}
          >
            <ChevronDownIcon className="w-4 h-4" />
          </CloudFilesBulkActionsMenu>
          <AnchoredMenuPanel
            data-element-id="cloud-files-bulk-actions-menu"
            anchor="bottom end"
            className="w-[200px]"
          >
            <MenuItem>
              <DangerMenuItem
                data-element-id="cloud-files-delete-all-menu-item"
                onClick={() => setIsDeleteDialogOpen(true)}
              >
                <TrashIcon className="w-4 h-4" />
                <Trans
                  id="Delete all ({totalResult})"
                  values={{
                    totalResult: totalCount,
                  }}
                />
              </DangerMenuItem>
            </MenuItem>
          </AnchoredMenuPanel>
        </Menu>
      ) : null}
    </div>
  );
}

function CloudFilesBulkActionsMenu(props: Omit<MenuTriggerProps, "disabled"> & { disabled?: any }) {
  return (
    <MenuTrigger
      variant="red"
      className="disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-200 inline-flex items-center justify-center rounded-lg font-medium transition-colors text-sm px-2 text-center focus-visible:outline-offset-2 rounded-s-none h-full border-s border-black/40 disabled:border-black/5"
      {...props}
    />
  );
}
