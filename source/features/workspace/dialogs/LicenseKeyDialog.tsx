import { AppDialog } from "../../../shared/ui/Dialog.tsx";

import { Trans } from "@lingui/react";
import { LinkedDeviceManagement } from "../../account/LinkedDeviceManagement.tsx";
import type { LicensePayload } from "../../../shared/types";
import type { Dispatch, SetStateAction } from "react";

interface LicenseKeyDialogProps {
  isLicenseKeyDialogOpen: boolean;
  setIsLicenseKeyDialogOpen: Dispatch<SetStateAction<boolean>>;
  licenseError: string | null;
  workspaceSession: any;
  licensePayload: LicensePayload;
  setIsLandingPageOpen: Dispatch<SetStateAction<boolean>>;
  setOpenBuy: Dispatch<SetStateAction<boolean>>;
}

/** Enter a licence key, or manage the devices it is used on. */
export function LicenseKeyDialog({
  isLicenseKeyDialogOpen,
  setIsLicenseKeyDialogOpen,
  licenseError,
  workspaceSession,
  licensePayload,
  setIsLandingPageOpen,
  setOpenBuy,
}: LicenseKeyDialogProps) {
  return (
    <AppDialog
      data-element-id="license-key-dialog"
      open={isLicenseKeyDialogOpen}
      setOpen={setIsLicenseKeyDialogOpen}
      showCloseButton={false}
      customZ="z-[110]"
    >
      <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
        <Trans id="License key" />
      </h2>
      {isLicenseKeyDialogOpen ? (
        <LinkedDeviceManagement
          licenseError={licenseError}
          verifyLicenseKey={workspaceSession.verifyLicense}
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
