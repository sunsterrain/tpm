import { i18n as CoreI18n } from "@lingui/core";
import { useLingui } from "@lingui/react";
import { useState } from "react";
import { MaximumDevicesError } from "./MaximumDevicesError.tsx";
import { requestLicenseActivation } from "./license.ts";
import { getAppStorage } from "../../services/storage/Storage.ts";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.ts";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.ts";
import type { I18n } from "@lingui/core";

const normalizeKey = (licenseKey: string) => (licenseKey || "").trim().toUpperCase();

function getDeviceUnlinkedMessage({ i18n, userMessage }: { i18n: I18n; userMessage: string }) {
  if (userMessage) return handleI18nMessage({ i18n, message: userMessage });
  return CoreI18n._({
    id: "XvQUAU" /* This device is currently linked with an existing license key. Please unlink it first befor... */,
  });
}

interface UseLicenseActivationOptions {
  savedLicenseKey: string;
  verifyLicenseKey: (savedLicenseKey: string) => void;
  onActivated: (activatedKey: string) => void;
}

/** Activates a license key on this device and keeps the progress and the error to show. */
export function useLicenseActivation({
  savedLicenseKey,
  verifyLicenseKey,
  onActivated,
}: UseLicenseActivationOptions) {
  const { i18n }: any = useLingui();
  const [isActivating, setIsActivating] = useState(false);
  const [errorMessage, setErrorMessage] = useState<any>("");

  const activateLicenseKey = async (licenseKey: string) => {
    try {
      setIsActivating(true);
      setErrorMessage("");
      const isNewLicenseKey = normalizeKey(licenseKey) !== normalizeKey(savedLicenseKey);
      const response = await requestLicenseActivation({
        key: licenseKey,
        asNewDevice: isNewLicenseKey,
      });
      if (response.status >= 500) {
        await response.text();
        setErrorMessage(
          CoreI18n._({
            id: "0O2epA" /* Could not connect to License Server. Please try again later. */,
          }),
        );
        return;
      }
      if (response.status >= 400) {
        const failure = await response.json();
        if (failure.deviceUnlinked) {
          setErrorMessage(getDeviceUnlinkedMessage({ i18n, userMessage: failure.userMessage }));
          if (!isNewLicenseKey) await verifyLicenseKey(savedLicenseKey);
        } else if (failure.limitReached) {
          setErrorMessage(<MaximumDevicesError responseData={failure} />);
        } else {
          setErrorMessage(
            handleI18nMessage({ i18n, message: failure.userMessage }) ||
              i18n._(somethingWentWrongMessage),
          );
        }
        return;
      }
      if (!response.ok) {
        setErrorMessage(i18n._(somethingWentWrongMessage));
        return;
      }
      const activation = await response.json();
      if (activation.instanceID) {
        await getAppStorage().set("INSTANCE_ID", activation.instanceID);
      }
      await verifyLicenseKey(licenseKey);
      onActivated(licenseKey);
    } catch (error) {
      console.error(error);
      setErrorMessage(i18n._(somethingWentWrongMessage));
    } finally {
      setIsActivating(false);
    }
  };

  return { isActivating, errorMessage, activateLicenseKey };
}
