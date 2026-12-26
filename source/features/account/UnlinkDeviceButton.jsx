import { Text } from "../../shared/ui/Text.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { useState } from "react";
import { useLicenseKey } from "./accountPreferences.ts";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.ts";
import { DANGER_LINK_CLASS, DANGER_BUTTON_CLASS } from "../../shared/ui/AccountFormStyles.ts";
import { NeutralButton } from "../../shared/ui/NeutralButton.jsx";
import { getAppStorage } from "../../services/storage/Storage.ts";
import { getIndividualAppBaseUrl } from "../../services/browser/RuntimeEnvironment.ts";
import { useLingui, Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { RedFieldError } from "./ui/RedFieldError.jsx";
import { UnlinkConfirmation } from "./UnlinkConfirmation.jsx";

export function UnlinkDeviceButton() {
  const [isConfirming, setIsConfirming] = useState(false);
  const [isUnlinking, setIsUnlinking] = useState(false);
  const [errorMessage, setErrorMessage] = useState(false);
  const [licenseKey, setLicenseKey] = useLicenseKey("");
  const { i18n } = useLingui();
  const unlinkDevice = async () => {
    try {
      setIsUnlinking(true);
      setErrorMessage("");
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
      <Stack mt="4" textAlign="center">
        <div>
          <button
            data-element-id="unlink-device-button"
            onClick={() => setIsConfirming(true)}
            className={DANGER_LINK_CLASS}
          >
            <Trans id="W2RH-r" /* Unlink this device */ />
          </button>
        </div>
        {isConfirming ? (
          <Stack mt="2">
            <Text as="div" scale="sm" tone="body">
              <Trans
                id="qZyW8X" /* This will remove your license key from this device and you will not be able to use the pre... */
              />
            </Text>
            {errorMessage ? <RedFieldError role="alert">{errorMessage}</RedFieldError> : null}
            <UnlinkConfirmation>
              <NeutralButton
                data-element-id="unlink-device-cancel-button"
                type="button"
                onClick={() => setIsConfirming(false)}
                disabled={isUnlinking}
              >
                <Trans id="dEgA5A" /* Cancel */ />
              </NeutralButton>
              <button
                data-element-id="unlink-device-confirm-button"
                type="button"
                className={DANGER_BUTTON_CLASS}
                onClick={unlinkDevice}
                disabled={isUnlinking}
              >
                {isUnlinking ? <LoadingSpinner className="w-4 h-4" /> : null}
                <Trans id="ghhuly" /* Unlink device */ />
              </button>
            </UnlinkConfirmation>
          </Stack>
        ) : null}
      </Stack>
    );
  }
  return null;
}
