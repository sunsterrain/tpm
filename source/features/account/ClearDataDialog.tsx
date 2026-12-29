import { Trans } from "@lingui/react";
import { ActionButton } from "../../shared/ui/ActionButton.tsx";

import { AppDialog } from "../../shared/ui/Dialog.tsx";

import type { Dispatch, SetStateAction } from "react";

interface ClearDataDialogProps {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  clearAllLocalData: () => void;
}

// Shown after logging out of Cloud Sync: keep the data on this device or delete it.
export function ClearDataDialog({ open, setOpen, clearAllLocalData }: ClearDataDialogProps) {
  return (
    <AppDialog
      data-element-id="user-panel-clear-data-dialog"
      open={open}
      setOpen={setOpen}
      showCloseButton={false}
    >
      <div className="text-xl font-bold mb-4">
        <Trans id="Clear All Data?" />
      </div>
      <div className="my-4">
        <Trans id="You have logged out of Cloud Sync. Do you want to clear all your data in the current device?" />
      </div>
      <div className="flex items-center justify-center gap-2 flex-wrap">
        <ActionButton
          data-element-id="user-panel-clear-data-confirm-button"
          onClick={async () => {
            await clearAllLocalData();
            window.location.reload();
          }}
          type="submit"
          variant="danger"
          className="gap-2"
          padding="compact"
        >
          <span>
            <Trans id="Delete all data on this device" />
          </span>
        </ActionButton>
        <ActionButton
          data-element-id="user-panel-clear-data-cancel-button"
          onClick={() => {
            setOpen(false);
          }}
          type="submit"
          className="gap-2"
          padding="compact"
        >
          <span>
            <Trans id="Keep the data" />
          </span>
        </ActionButton>
      </div>
    </AppDialog>
  );
}
