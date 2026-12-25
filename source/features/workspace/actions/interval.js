import {
  verifyLicenseToken,
  requestLicenseActivation,
} from "../../account/license.js";
import { getAppStorage } from "../../../services/storage/Storage.js";

export async function interval(
  {
    refreshLicenseStatus,
    setIsLicenseKeyDialogOpen,
    setLastVerifiedToken,
    setLicenseError,
    setLicenseKey,
    setLicensePayload,
    setLicenseVerified,
  },
  licenseKey,
) {
  if (!licenseKey) {
    setLicenseVerified(false);
    setLicensePayload(null);
    return;
  }
  try {
    const keyAsNewDevice = await requestLicenseActivation({
      key: licenseKey,
    });
    if (keyAsNewDevice.status >= 500 || keyAsNewDevice.status === 429) {
      await refreshLicenseStatus();
      return;
    }
    if (keyAsNewDevice.status >= 400) {
      const responseData = await keyAsNewDevice.json();
      setLicenseError(responseData);
      if (responseData.limitReached) {
        setLicenseVerified(false);
        setLicensePayload(null);
        setTimeout(() => {
          setIsLicenseKeyDialogOpen(true);
        }, 1e3);
      } else if (responseData.deviceUnlinked) {
        setLicenseVerified(false);
        setLicensePayload(null);
        setLastVerifiedToken("");
        setTimeout(() => {
          setIsLicenseKeyDialogOpen(true);
          setLicenseKey("");
          getAppStorage().del("INSTANCE_ID");
        }, 1e3);
      } else {
        console.error(responseData);
        await refreshLicenseStatus();
      }
      return;
    }
    if (!keyAsNewDevice.ok) {
      console.error(keyAsNewDevice);
      await refreshLicenseStatus();
      return;
    }
    const responseData = await keyAsNewDevice.json();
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
