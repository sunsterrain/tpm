import { Button } from "../../shared/ui/Button.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { useState } from "react";
import { useLicenseKey } from "./accountPreferences.ts";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.ts";
import { NeutralButton } from "../../shared/ui/NeutralButton.tsx";
import { getAppStorage } from "../../services/storage/Storage.ts";
import { getIndividualAppBaseUrl } from "../../services/browser/RuntimeEnvironment.ts";
import { useLingui, Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { RedFieldError } from "./ui/RedFieldError.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

function UnlinkConfirmation(props: StackProps) {
  return <Column mt="3" responsiveRow justifySm="center" gap="2" {...props} />;
}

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
      <Stack mt="4" textAlign="center">
        <div>
          <Button
            data-element-id="unlink-device-button"
            onClick={() => setIsConfirming(true)}
            variant="dangerLink"
          >
            <Trans id="W2RH-r" /* Unlink this device */ />
          </Button>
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
              <Button
                data-element-id="unlink-device-confirm-button"
                type="button"
                variant="dangerPlain"
                onClick={unlinkDevice}
                disabled={isUnlinking}
              >
                {isUnlinking ? <LoadingSpinner className="w-4 h-4" /> : null}
                <Trans id="ghhuly" /* Unlink device */ />
              </Button>
            </UnlinkConfirmation>
          </Stack>
        ) : null}
      </Stack>
    );
  }
  return null;
}
