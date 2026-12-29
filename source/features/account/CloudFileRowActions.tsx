import { tooltip } from "../../shared/ui/tooltip.ts";
import { FileTableCell } from "../../shared/ui/common/FileTableCell.tsx";

import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.tsx";

import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Button } from "../../shared/ui/Button.tsx";

interface CloudFileRowActionsProps {
  deletingItemID: string | null;
  item: any;
  isBusy: boolean;
  setDeletingItemID: (id: null) => void;
  permanentlyDeleteFiles: (files: File[]) => void;
  pendingFileID: string | null;
  setPendingFileID: (id: null) => void;
  restoreFiles: (files: File[]) => void;
}

export function CloudFileRowActions({
  deletingItemID,
  item,
  isBusy,
  setDeletingItemID,
  permanentlyDeleteFiles,
  pendingFileID,
  setPendingFileID,
  restoreFiles,
}: CloudFileRowActionsProps) {
  return (
    <FileTableCell className="min-w-[160px]">
      <div className="flex items-center justify-end gap-3">
        <div className="relative">
          {deletingItemID === item.id ? (
            <div className="flex items-center justify-center">
              <LoadingSpinner />
            </div>
          ) : (
            <ConfirmationButton
              data-element-id="cloud-files-permanent-delete-button"
              variant="linkStrong"
              className="text-red-600 dark:text-red-400"
              disabled={isBusy}
              onConfirmed={async () => {
                setDeletingItemID(item.id);
                await permanentlyDeleteFiles([item]);
                setDeletingItemID(null);
              }}
              confirmText={() => (
                <span
                  {...tooltip(i18n._("This action is not undoable. Click again to confirm."))}
                  className="text-red-600 dark:text-red-400 font-semibold hover:underline"
                >
                  <Trans id="Sure?" />
                </span>
              )}
            >
              <Trans id="Delete" />
            </ConfirmationButton>
          )}
        </div>
        <div className="relative">
          {pendingFileID === item.id ? (
            <div className="flex items-center justify-center">
              <LoadingSpinner />
            </div>
          ) : (
            <Button
              data-element-id="cloud-files-restore-button"
              variant="linkStrong"
              className="text-green-600 dark:text-green-400"
              disabled={isBusy}
              onClick={async (event) => {
                event.stopPropagation();
                setPendingFileID(item.id);
                await restoreFiles([item]);
                setPendingFileID(null);
              }}
            >
              <Trans id="Restore" />
            </Button>
          )}
        </div>
      </div>
    </FileTableCell>
  );
}
