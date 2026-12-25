import {
  handleKeyAsNewDevice,
  verifyLicenseToken,
} from "../../ChatUtilities.jsx";
import { getAppStorage } from "../../Storage.jsx";
export async function interval(
  {
    callback18: refreshLicenseStatus,
    setFlag3: setFlag,
    setLastVerifiedToken,
    setLicenseError,
    setLicenseKey4: setLicenseKey,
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
    const handleKeyAsNewDeviceResult = await handleKeyAsNewDevice({
      key: licenseKey,
    });
    if (
      handleKeyAsNewDeviceResult.status >= 500 ||
      handleKeyAsNewDeviceResult.status === 429
    ) {
      await refreshLicenseStatus();
      return;
    }
    if (handleKeyAsNewDeviceResult.status >= 400) {
      const responseData = await handleKeyAsNewDeviceResult.json();
      setLicenseError(responseData);
      if (responseData.limitReached) {
        setLicenseVerified(false);
        setLicensePayload(null);
        setTimeout(() => {
          setFlag(true);
        }, 1e3);
      } else if (responseData.deviceUnlinked) {
        setLicenseVerified(false);
        setLicensePayload(null);
        setLastVerifiedToken("");
        setTimeout(() => {
          setFlag(true);
          setLicenseKey("");
          getAppStorage().del("INSTANCE_ID");
        }, 1e3);
      } else {
        console.error(responseData);
        await refreshLicenseStatus();
      }
      return;
    }
    if (!handleKeyAsNewDeviceResult.ok) {
      console.error(handleKeyAsNewDeviceResult);
      await refreshLicenseStatus();
      return;
    }
    const responseData = await handleKeyAsNewDeviceResult.json();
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
