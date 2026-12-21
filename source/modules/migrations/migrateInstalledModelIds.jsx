import { rY, tryParseJson } from "../ChatUtilities.jsx";
import { T as ChatStorage_T } from "../ChatStorage.jsx";
import { Q as ProviderCatalog_Q, builtInModels } from "../ProviderCatalog.jsx";
import { Storage_o } from "../Storage.jsx";
export const migrateInstalledModelIds = async () => {
  let e = await rY(),
    t = tryParseJson(Storage_o().getItem("TM_useUserInstalledModelIDs")) || [];
  if (!e || t.length) return;
  let r = tryParseJson(Storage_o().getItem("TM_useDefaultModel")),
    o = tryParseJson(Storage_o().getItem("TM_useHiddenModelIDs")) || [],
    a = tryParseJson(Storage_o().getItem("TM_useModelIDsOrder")) || ProviderCatalog_Q.map(e => e.id),
    n = r ? Array.isArray(r) ? r : [r] : [],
    i = [...n];
  for (let e of await ChatStorage_T.getAllChatIDs()) {
    let t = await ChatStorage_T.getChatData(e);
    if (!t) continue;
    let r = t.selectedMultimodelIDs || [t.model];
    i.push(...r);
  }
  if (i.length > 0) {
    let e = Array.from(new Set(i)).filter(e => e && (n.includes(e) || !o.includes(e))).sort((e, t) => {
      let r = builtInModels[e],
        o = builtInModels[t];
      return r?.new !== o?.new ? r?.new ? -1 : 1 : (a.indexOf(e) + 1 || 1e4) - (a.indexOf(t) + 1 || 1e4);
    });
    Storage_o().setItem("TM_useUserInstalledModelIDs", JSON.stringify(e));
    let t = new Event("storage");
    t.key = "TM_useUserInstalledModelIDs", t.newValue = JSON.stringify(e), window.dispatchEvent(t);
  }
};
