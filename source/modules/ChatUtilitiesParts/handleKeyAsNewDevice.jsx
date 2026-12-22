import { getDeviceInstanceName } from "../ChatUtilities.jsx";
import {
  getIndividualAppBaseUrl,
  getLicenseFallbackUrl,
} from "../state/RuntimeEnvironment.jsx";
import { getAppStorage } from "../Storage.jsx";
import { fetchWithTimeout } from "../ChatStorage.jsx";
export async function handleKeyAsNewDevice({ key, asNewDevice = false }) {
  let value = asNewDevice ? null : await getAppStorage().get("INSTANCE_ID");
  try {
    let individualAppBaseUrl = getIndividualAppBaseUrl(),
      value2 = await fetchWithTimeout(
        individualAppBaseUrl + "/api/license",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            key,
            ...(value
              ? {
                  instanceID: value,
                }
              : {
                  instanceName: getDeviceInstanceName(),
                }),
          }),
        },
        15e3,
      );
    if (value2.ok || [400, 429].includes(value2.status)) return value2;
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
        ...(value
          ? {
              instanceID: value,
            }
          : {
              instanceName: getDeviceInstanceName(),
            }),
      }),
    },
    15e3,
  );
}
