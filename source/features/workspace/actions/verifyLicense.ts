import type { Dispatch } from "react";
import { verifyLicenseToken, requestLicenseActivation } from "../../account/license.ts";
import { getAppStorage } from "../../../services/storage/Storage.ts";

export async function verifyLicense(
  {
    refreshLicenseStatus,
    setIsLicenseKeyDialogOpen,
    setLastVerifiedToken,
    setLicenseError,
    setLicenseKey,
    setLicensePayload,
    setLicenseVerified,
  }: {
    refreshLicenseStatus: () => Promise<void>;
    setIsLicenseKeyDialogOpen: (value: boolean) => void;
    setLastVerifiedToken: (value: string) => void;
    setLicenseError: (value: any) => void;
    setLicenseKey: (value: string) => void;
    setLicensePayload: Dispatch<any>;
    setLicenseVerified: (value: boolean) => void;
  },
  licenseKey: string,
) {
  if (!licenseKey) {
    setLicenseVerified(false);
    setLicensePayload(null);
    return;
  }
  try {
    const activation = await requestLicenseActivation({
      key: licenseKey,
    });
    if (activation.status >= 500 || activation.status === 429) {
      await refreshLicenseStatus();
      return;
    }
    if (activation.status >= 400) {
      const responseData = await activation.json();
      setLicenseError(responseData);
      if (responseData.limitReached) {
        setLicenseVerified(false);
        setLicensePayload(null);
        setTimeout(() => {
          setIsLicenseKeyDialogOpen(true);
        }, 1000);
      } else if (responseData.deviceUnlinked) {
        setLicenseVerified(false);
        setLicensePayload(null);
        setLastVerifiedToken("");
        setTimeout(() => {
          setIsLicenseKeyDialogOpen(true);
          setLicenseKey("");
          getAppStorage().del("INSTANCE_ID");
        }, 1000);
      } else {
        console.error(responseData);
        await refreshLicenseStatus();
      }
      return;
    }
    if (!activation.ok) {
      console.error(activation);
      await refreshLicenseStatus();
      return;
    }
    const responseData = await activation.json();
    try {
      const licensePayload = await verifyLicenseToken(responseData.token);
      if (responseData.instanceID) {
        await getAppStorage().set("INSTANCE_ID", responseData.instanceID);
      }
      setLastVerifiedToken(responseData.token);
      setLicensePayload(licensePayload);
    } catch (error) {
      console.error(error);
      setLicenseVerified(false);
      return;
    }
    setLicenseKey(licenseKey);
    setLicenseError(null);
    setLicenseVerified(true);
    return true;
  } catch (error) {
    console.error(error);
    await refreshLicenseStatus();
  }
}
