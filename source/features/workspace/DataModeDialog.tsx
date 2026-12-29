import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { DataModeSelection } from "../backup/DataModeSelection.tsx";
import type { LicensePayload } from "../../shared/types";

interface DataModeDialogProps {
  open: boolean;
  onClose: () => void;
  licensePayload: LicensePayload;
  licenseKey: string;
  onCloudLogin: () => void;
}

/** Asks a new license owner to choose between local data and cloud sync. */
export function DataModeDialog({
  open,
  onClose,
  licensePayload,
  licenseKey,
  onCloudLogin,
}: DataModeDialogProps) {
  return (
    <AppDialog
      data-element-id="data-mode-dialog"
      open={open}
      setOpen={() => {}}
      showCloseButton={false}
      size="xl"
      position="top"
    >
      <DataModeSelection
        licensePayload={licensePayload}
        savedLicenseKey={licenseKey}
        onLocalOnlyModeConfirmed={() => {
          onClose();
        }}
        onCloudSyncDone={() => {
          onClose();
          onCloudLogin();
        }}
      />
    </AppDialog>
  );
}
