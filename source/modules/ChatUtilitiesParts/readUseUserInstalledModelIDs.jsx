import { rY, tryParseJson, StorageApi, ProviderCatalogApi, ChatStorageSection17 } from "../ChatUtilities.jsx";
export const readUseUserInstalledModelIDs = async () => {
  let e = await rY(),
    t = tryParseJson((0, StorageApi.o)().getItem("TM_useUserInstalledModelIDs")) || [];
  if (!e || t.length) return;
  let r = tryParseJson((0, StorageApi.o)().getItem("TM_useDefaultModel")),
    o = tryParseJson((0, StorageApi.o)().getItem("TM_useHiddenModelIDs")) || [],
    a = tryParseJson((0, StorageApi.o)().getItem("TM_useModelIDsOrder")) || ProviderCatalogApi.Q.map(e => e.id),
    n = r ? Array.isArray(r) ? r : [r] : [],
    i = [...n];
  for (let e of await ChatStorageSection17.T.getAllChatIDs()) {
    let t = await ChatStorageSection17.T.getChatData(e);
    if (!t) continue;
    let r = t.selectedMultimodelIDs || [t.model];
    i.push(...r);
  }
  if (i.length > 0) {
    let e = Array.from(new Set(i)).filter(e => e && (n.includes(e) || !o.includes(e))).sort((e, t) => {
      let r = ProviderCatalogApi.x[e],
        o = ProviderCatalogApi.x[t];
      return r?.new !== o?.new ? r?.new ? -1 : 1 : (a.indexOf(e) + 1 || 1e4) - (a.indexOf(t) + 1 || 1e4);
    });
    (0, StorageApi.o)().setItem("TM_useUserInstalledModelIDs", JSON.stringify(e));
    let t = new Event("storage");
    t.key = "TM_useUserInstalledModelIDs", t.newValue = JSON.stringify(e), window.dispatchEvent(t);
  }
};
