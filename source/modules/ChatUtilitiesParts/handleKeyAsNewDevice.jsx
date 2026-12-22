import { getDeviceInstanceName } from "../ChatUtilities.jsx";
import {
  getIndividualAppBaseUrl,
  getLicenseFallbackUrl,
} from "../state/RuntimeEnvironment.jsx";
import { getAppStorage } from "../Storage.jsx";
import { fetchWithTimeout } from "../ChatStorage.jsx";
export async function handleKeyAsNewDevice({ key, asNewDevice = false }) {
  const instanceID = asNewDevice
    ? null
    : await getAppStorage().get("INSTANCE_ID");
  try {
    const individualAppBaseUrl = getIndividualAppBaseUrl();
    const response = await fetchWithTimeout(
      individualAppBaseUrl + "/api/license",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          key,
          ...(instanceID
            ? {
                instanceID,
              }
            : {
                instanceName: getDeviceInstanceName(),
              }),
        }),
      },
      15e3,
    );
    if (response.ok || [400, 429].includes(response.status)) return response;
  } catch (error) {
    console.error("checking license failed on the first try", error);
  }
  return await fetchWithTimeout(
    getLicenseFallbackUrl() + "/api/license",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        key,
        ...(instanceID
          ? {
              instanceID,
            }
          : {
              instanceName: getDeviceInstanceName(),
            }),
      }),
    },
    15e3,
  );
}
