import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { Account } from "../account/Account.tsx";
import type { LicensePayload } from "../../shared/types";
import type { Dispatch, SetStateAction } from "react";

interface BackupSyncDialogProps {
  allowCloudSubscription: boolean;
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  licensePayload: LicensePayload;
  onNavigateToKB: () => void;
}

export function BackupSyncDialog({
  allowCloudSubscription,
  open,
  setOpen,
  licensePayload,
  onNavigateToKB,
}: BackupSyncDialogProps) {
  return (
    <AppDialog
      data-element-id="backup-sync-dialog"
      size="2xl"
      open={open}
      setOpen={setOpen}
      showCloseButton={false}
      delayMount={true}
      position="top"
    >
      <Account
        licensePayload={licensePayload}
        allowCloudSubscription={allowCloudSubscription}
        onNavigateToKB={onNavigateToKB}
      />
    </AppDialog>
  );
}
