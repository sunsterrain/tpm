import { AppDialog } from "../../Dialog.jsx";
import { Account } from "../../Account.jsx";
export function BackupSyncDialogView({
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
