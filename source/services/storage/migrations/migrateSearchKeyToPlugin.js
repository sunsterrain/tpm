import { tryParseJson } from "../../../shared/utils/data.js";
import { getLocalStorage } from "../Storage.js";

export const migrateSearchKeyToPlugin = async () => {
  try {
    const tryParseJsonResult = tryParseJson(
      getLocalStorage().getItem("TM_useCustomSearchAPIKey"),
    );
    const searchEngineID = tryParseJson(
      getLocalStorage().getItem("TM_useCustomSearchEngineID"),
    );
    const storedValue = getLocalStorage().getItem("TM_useUserPluginSettings");
    const tryParseJsonResult3 = tryParseJson(storedValue);
    if (tryParseJsonResult && searchEngineID && tryParseJsonResult3) {
      getLocalStorage().setItem(
        "TM_useUserPluginSettings",
        JSON.stringify({
          ...tryParseJsonResult3,
          get_web_search_results: {
            searchEngineID,
            searchEngineAPIKey: tryParseJsonResult,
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
