import { tryParseJson, StorageApi } from "../ChatUtilities.jsx";
export const migrateSearchKeyToPlugin = async () => {
  try {
    let e = tryParseJson((0, StorageApi.o)().getItem("TM_useCustomSearchAPIKey")),
      t = tryParseJson((0, StorageApi.o)().getItem("TM_useCustomSearchEngineID")),
      r = (0, StorageApi.o)().getItem("TM_useUserPluginSettings"),
      o = tryParseJson(r);
    e && t && o && ((0, StorageApi.o)().setItem("TM_useUserPluginSettings", JSON.stringify({
      ...o,
      get_web_search_results: {
        searchEngineID: t,
        searchEngineAPIKey: e
      }
    })), (0, StorageApi.o)().removeItem("TM_useCustomSearchAPIKey"), (0, StorageApi.o)().removeItem("TM_useCustomSearchEngineID"), console.log("migrateNewWebSearchPlugin: done"));
  } catch (error) {
    console.error(error);
  }
};
