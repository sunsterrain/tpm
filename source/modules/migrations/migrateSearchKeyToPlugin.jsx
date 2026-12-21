import { tryParseJson } from "../ChatUtilities.jsx";
import { Storage_o } from "../Storage.jsx";
export const migrateSearchKeyToPlugin = async () => {
  try {
    let e = tryParseJson(Storage_o().getItem("TM_useCustomSearchAPIKey")),
      t = tryParseJson(Storage_o().getItem("TM_useCustomSearchEngineID")),
      r = Storage_o().getItem("TM_useUserPluginSettings"),
      o = tryParseJson(r);
    e && t && o && (Storage_o().setItem("TM_useUserPluginSettings", JSON.stringify({
      ...o,
      get_web_search_results: {
        searchEngineID: t,
        searchEngineAPIKey: e
      }
    })), Storage_o().removeItem("TM_useCustomSearchAPIKey"), Storage_o().removeItem("TM_useCustomSearchEngineID"), console.log("migrateNewWebSearchPlugin: done"));
  } catch (error) {
    console.error(error);
  }
};
