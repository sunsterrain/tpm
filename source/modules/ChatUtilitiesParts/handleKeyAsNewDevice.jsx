import {
  ChatStorageSection3,
  getDeviceInstanceName,
} from "../ChatUtilities.jsx";
import {
  getIndividualAppBaseUrl,
  getLicenseFallbackUrl,
} from "../state/RuntimeEnvironment.jsx";
import { getAppStorage } from "../Storage.jsx";
export async function handleKeyAsNewDevice({ key, asNewDevice = false }) {
  let r = asNewDevice ? null : await getAppStorage().get("INSTANCE_ID");
  try {
    let t = getIndividualAppBaseUrl(),
      o = await (0, ChatStorageSection3.q)(
        t + "/api/license",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            key,
            ...(r
              ? {
                  instanceID: r,
                }
              : {
                  instanceName: getDeviceInstanceName(),
                }),
          }),
        },
        15e3,
      );
    if (o.ok || [400, 429].includes(o.status)) return o;
  } catch (error) {
    console.error("checking license failed on the first try", error);
  }
  return await (0, ChatStorageSection3.q)(
    getLicenseFallbackUrl() + "/api/license",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        key,
        ...(r
          ? {
              instanceID: r,
            }
          : {
              instanceName: getDeviceInstanceName(),
            }),
      }),
    },
    15e3,
  );
}
