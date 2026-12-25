import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { Account } from "../account/Account.jsx";

export function BackupSyncDialog({
  allowCloudSubscription,
  open,
  setOpen,
  licensePayload,
  onNavigateToKB,
}) {
  return (
    <AppDialog
      data-element-id="backup-sync-dialog"
      wide3={true}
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
