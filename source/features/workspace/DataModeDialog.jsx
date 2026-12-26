import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { DataModeSelection } from "../backup/DataModeSelection.jsx";

/** Asks a new license owner to choose between local data and cloud sync. */
export function DataModeDialog({ open, onClose, licensePayload, licenseKey, onCloudLogin }) {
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
