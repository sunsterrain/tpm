import { tryParseJson } from "../ChatUtilities.jsx";
import { getLocalStorage } from "../Storage.jsx";
export const migrateSearchKeyToPlugin = async () => {
  try {
    let e = tryParseJson(getLocalStorage().getItem("TM_useCustomSearchAPIKey")),
      t = tryParseJson(getLocalStorage().getItem("TM_useCustomSearchEngineID")),
      r = getLocalStorage().getItem("TM_useUserPluginSettings"),
      o = tryParseJson(r);
    if (e && t && o) {
      getLocalStorage().setItem(
        "TM_useUserPluginSettings",
        JSON.stringify({
          ...o,
          get_web_search_results: {
            searchEngineID: t,
            searchEngineAPIKey: e,
          },
        }),
      );
      getLocalStorage().removeItem("TM_useCustomSearchAPIKey");
      getLocalStorage().removeItem("TM_useCustomSearchEngineID");
      console.log("migrateNewWebSearchPlugin: done");
    }
  } catch (error) {
    console.error(error);
  }
};
