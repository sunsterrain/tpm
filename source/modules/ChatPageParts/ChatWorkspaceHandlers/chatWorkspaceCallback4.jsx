import {
  handleKeyAsNewDevice,
  verifyLicenseToken,
} from "../../ChatUtilities.jsx";
import { getAppStorage } from "../../Storage.jsx";
export async function chatWorkspaceCallback4(
  {
    callback18,
    setFlag3,
    setLastVerifiedToken,
    setLicenseError,
    setLicenseKey4,
    setLicensePayload,
    setLicenseVerified,
  },
  licenseKey42,
) {
  if (!licenseKey42) {
    setLicenseVerified(false);
    setLicensePayload(null);
    return;
  }
  try {
    let handleKeyAsNewDeviceResult = await handleKeyAsNewDevice({
      key: licenseKey42,
    });
    if (
      handleKeyAsNewDeviceResult.status >= 500 ||
      handleKeyAsNewDeviceResult.status === 429
    )
      return void (await callback18());
    if (handleKeyAsNewDeviceResult.status >= 400) {
      let data3 = await handleKeyAsNewDeviceResult.json();
      setLicenseError(data3);
      if (data3.limitReached) {
        setLicenseVerified(false);
        setLicensePayload(null);
        setTimeout(() => {
          setFlag3(true);
        }, 1e3);
      } else if (data3.deviceUnlinked) {
        setLicenseVerified(false);
        setLicensePayload(null);
        setLastVerifiedToken("");
        setTimeout(() => {
          setFlag3(true);
          setLicenseKey4("");
          getAppStorage().del("INSTANCE_ID");
        }, 1e3);
      } else {
        console.error(data3);
        await callback18();
      }
      return;
    }
    if (!handleKeyAsNewDeviceResult.ok) {
      console.error(handleKeyAsNewDeviceResult);
      await callback18();
      return;
    }
    let data4 = await handleKeyAsNewDeviceResult.json();
    try {
      let licensePayload2 = await verifyLicenseToken(data4.token);
      data4.instanceID &&
        (await getAppStorage().set("INSTANCE_ID", data4.instanceID));
      setLastVerifiedToken(data4.token);
      setLicensePayload(licensePayload2);
    } catch (error) {
      console.error(error);
      setLicenseVerified(false);
      return;
    }
    setLicenseKey4(licenseKey42);
    setLicenseError(null);
    setLicenseVerified(true);
    return true;
  } catch (error) {
    console.error(error);
    await callback18();
  }
}
