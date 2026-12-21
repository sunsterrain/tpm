import { StorageApi, RuntimeEnvironmentApi, ChatStorageSection3, tC } from "../ChatUtilities.jsx";
export async function handleKeyAsNewDevice({
  key,
  asNewDevice = false
}) {
  let r = asNewDevice ? null : await (0, StorageApi.T)().get("INSTANCE_ID");
  try {
    let t = (0, RuntimeEnvironmentApi.x)(),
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
  return await (0, ChatStorageSection3.q)((0, RuntimeEnvironmentApi.v)() + "/api/license", {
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
