import { AppDialog } from "../../../shared/ui/Dialog.jsx";
import { Heading } from "../../../shared/ui/Heading.jsx";
import { Trans } from "@lingui/react";
import { LinkedDeviceManagement } from "../../account/LinkedDeviceManagement.jsx";

/** Enter a licence key, or manage the devices it is used on. */
export function LicenseKeyDialog({
  isLicenseKeyDialogOpen,
  setIsLicenseKeyDialogOpen,
  licenseError,
  workspaceSession,
  licensePayload,
  setIsLandingPageOpen,
  setOpenBuy,
}) {
  return (
    <AppDialog
      data-element-id="license-key-dialog"
      open={isLicenseKeyDialogOpen}
      setOpen={setIsLicenseKeyDialogOpen}
      showCloseButton={false}
      customZ="z-[110]"
    >
      <Heading scale="xl" weight="semibold" tone="strong">
        <Trans id="x2eJEV" /* License key */ />
      </Heading>
      {isLicenseKeyDialogOpen ? (
        <LinkedDeviceManagement
          licenseError={licenseError}
          verifyLicenseKey={workspaceSession.interval}
          licensePayload={licensePayload}
          onActivated={() => {
            setIsLicenseKeyDialogOpen(false);
            setIsLandingPageOpen(false);
          }}
          onBuyOrUpgrade={() => {
            setIsLicenseKeyDialogOpen(false);
            setTimeout(() => {
              setOpenBuy(true);
            }, 500);
          }}
        />
      ) : null}
    </AppDialog>
  );
}
