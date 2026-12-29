import { Trans } from "@lingui/react";
import { ActionButton } from "../../shared/ui/ActionButton.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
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
      <Stack textSize="xl" weight="bold" mb="4">
        <Trans id="KTs2EY" /* Clear All Data? */ />
      </Stack>
      <Stack my="4">
        <Trans
          id="LjgHYd" /* You have logged out of Cloud Sync. Do you want to clear all your data in the current devic... */
        />
      </Stack>
      <CenteredRow gap="2" wrapItems>
        <ActionButton
          data-element-id="user-panel-clear-data-confirm-button"
          onClick={async () => {
            await clearAllLocalData();
            window.location.reload();
          }}
          type="submit"
          variant="danger"
          gap="2"
          padding="compact"
        >
          <span>
            <Trans id="DmiLNr" /* Delete all data on this device */ />
          </span>
        </ActionButton>
        <ActionButton
          data-element-id="user-panel-clear-data-cancel-button"
          onClick={() => {
            setOpen(false);
          }}
          type="submit"
          gap="2"
          padding="compact"
        >
          <span>
            <Trans id="15ZLRx" /* Keep the data */ />
          </span>
        </ActionButton>
      </CenteredRow>
    </AppDialog>
  );
}
