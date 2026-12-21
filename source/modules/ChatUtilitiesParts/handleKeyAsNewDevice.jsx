import { ChatStorageSection3, tC } from "../ChatUtilities.jsx";
import { RuntimeEnvironment_x, RuntimeEnvironment_v } from "../state/RuntimeEnvironment.jsx";
import { Storage_T } from "../Storage.jsx";
export async function handleKeyAsNewDevice({
  key,
  asNewDevice = false
}) {
  let r = asNewDevice ? null : await Storage_T().get("INSTANCE_ID");
  try {
    let t = RuntimeEnvironment_x(),
      o = await (0, ChatStorageSection3.q)(t + "/api/license", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          key,
          ...(r ? {
            instanceID: r
          } : {
            instanceName: tC()
          })
        })
      }, 15e3);
    if (o.ok || [400, 429].includes(o.status)) return o;
  } catch (error) {
    console.error("checking license failed on the first try", error);
  }
  return await (0, ChatStorageSection3.q)(RuntimeEnvironment_v() + "/api/license", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      key,
      ...(r ? {
        instanceID: r
      } : {
        instanceName: tC()
      })
    })
  }, 15e3);
}
