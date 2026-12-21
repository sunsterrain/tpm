import { rY, tryParseJson } from "../ChatUtilities.jsx";
import { chatStorage } from "../ChatStorage.jsx";
import { MODEL_CATALOG, builtInModels } from "../ProviderCatalog.jsx";
import { getLocalStorage } from "../Storage.jsx";
export const migrateInstalledModelIds = async () => {
  let e = await rY(),
    t =
      tryParseJson(getLocalStorage().getItem("TM_useUserInstalledModelIDs")) ||
      [];
  if (!e || t.length) return;
  let r = tryParseJson(getLocalStorage().getItem("TM_useDefaultModel")),
    o = tryParseJson(getLocalStorage().getItem("TM_useHiddenModelIDs")) || [],
    a =
      tryParseJson(getLocalStorage().getItem("TM_useModelIDsOrder")) ||
      MODEL_CATALOG.map((e) => e.id),
    n = r ? (Array.isArray(r) ? r : [r]) : [],
    i = [...n];
  for (let e of await chatStorage.getAllChatIDs()) {
    let t = await chatStorage.getChatData(e);
    if (!t) continue;
    let r = t.selectedMultimodelIDs || [t.model];
    i.push(...r);
  }
  if (i.length > 0) {
    let e = Array.from(new Set(i))
      .filter((e) => e && (n.includes(e) || !o.includes(e)))
      .sort((e, t) => {
        let r = builtInModels[e],
          o = builtInModels[t];
        return r?.new !== o?.new
          ? r?.new
            ? -1
            : 1
          : (a.indexOf(e) + 1 || 1e4) - (a.indexOf(t) + 1 || 1e4);
      });
    getLocalStorage().setItem("TM_useUserInstalledModelIDs", JSON.stringify(e));
    let t = new Event("storage");
    t.key = "TM_useUserInstalledModelIDs";
    t.newValue = JSON.stringify(e);
    window.dispatchEvent(t);
  }
};
