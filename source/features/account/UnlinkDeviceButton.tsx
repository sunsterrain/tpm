import { Button } from "../../shared/ui/Button.tsx";

import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { useState } from "react";
import { useLicenseKey } from "./accountPreferences.ts";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.ts";
import { NeutralButton } from "../../shared/ui/NeutralButton.tsx";
import { getAppStorage } from "../../services/storage/Storage.ts";
import { getIndividualAppBaseUrl } from "../../services/browser/RuntimeEnvironment.ts";
import { useLingui, Trans } from "@lingui/react";

import { RedFieldError } from "./ui/RedFieldError.tsx";
import { HelpText } from "../../shared/ui/HelpText.tsx";

export function UnlinkDeviceButton() {
  const [isConfirming, setIsConfirming] = useState(false);
  const [isUnlinking, setIsUnlinking] = useState(false);
  const [errorMessage, setErrorMessage] = useState(false);
  const [licenseKey, setLicenseKey] = useLicenseKey("");
  const { i18n }: any = useLingui();
  const unlinkDevice = async () => {
    try {
      setIsUnlinking(true);
      setErrorMessage("" as any);
      const individualAppBaseUrl = getIndividualAppBaseUrl();
      const instanceID = await getAppStorage().get("INSTANCE_ID");
      (
        await fetch(individualAppBaseUrl + "/api/unlink-license", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            key: licenseKey,
            instanceID,
          }),
        })
      ).ok;
      await getAppStorage().del("INSTANCE_ID");
      setLicenseKey("");
      window.location.reload();
    } catch (error) {
      console.error(error);
      setErrorMessage(i18n._(somethingWentWrongMessage));
    }
    setIsUnlinking(false);
  };
  if (licenseKey) {
    return (
      <div className="mt-4 text-center">
        <div>
          <Button
            data-element-id="unlink-device-button"
            onClick={() => setIsConfirming(true)}
            variant="dangerLink"
          >
            <Trans id="Unlink this device" />
          </Button>
        </div>
        {isConfirming ? (
          <div className="mt-2">
            <HelpText as="div">
              <Trans id="This will remove your license key from this device and you will not be able to use the premium features on this device. Are you sure?" />
            </HelpText>
            {errorMessage ? <RedFieldError role="alert">{errorMessage}</RedFieldError> : null}
            <div className="flex flex-col mt-3 sm:flex-row sm:justify-center gap-2">
              <NeutralButton
                data-element-id="unlink-device-cancel-button"
                type="button"
                onClick={() => setIsConfirming(false)}
                disabled={isUnlinking}
              >
                <Trans id="Cancel" />
              </NeutralButton>
              <Button
                data-element-id="unlink-device-confirm-button"
                type="button"
                variant="dangerPlain"
                onClick={unlinkDevice}
                disabled={isUnlinking}
              >
                {isUnlinking ? <LoadingSpinner className="w-4 h-4" /> : null}
                <Trans id="Unlink device" />
              </Button>
            </div>
          </div>
        ) : null}
      </div>
    );
  }
  return null;
}
