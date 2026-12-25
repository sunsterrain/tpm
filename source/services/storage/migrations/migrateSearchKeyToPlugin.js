import { tryParseJson } from "../../../shared/utils/data.js";
import { getLocalStorage } from "../Storage.js";

export const migrateSearchKeyToPlugin = async () => {
  try {
    const searchEngineAPIKey = tryParseJson(
      getLocalStorage().getItem("TM_useCustomSearchAPIKey"),
    );
    const searchEngineID = tryParseJson(
      getLocalStorage().getItem("TM_useCustomSearchEngineID"),
    );
    const storedValue = getLocalStorage().getItem("TM_useUserPluginSettings");
    const pluginSettings = tryParseJson(storedValue);
    if (searchEngineAPIKey && searchEngineID && pluginSettings) {
      getLocalStorage().setItem(
        "TM_useUserPluginSettings",
        JSON.stringify({
          ...pluginSettings,
          get_web_search_results: {
            searchEngineID,
            searchEngineAPIKey,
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
