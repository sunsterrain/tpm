import { rY, tryParseJson } from "../ChatUtilities.jsx";
import { chatStorage } from "../ChatStorage.jsx";
import { MODEL_CATALOG, builtInModels } from "../ProviderCatalog.jsx";
import { getLocalStorage } from "../Storage.jsx";
export const migrateInstalledModelIds = async () => {
  let value = await rY(),
    list =
      tryParseJson(getLocalStorage().getItem("TM_useUserInstalledModelIDs")) ||
      [];
  if (!value || list.length) return;
  let value2 = tryParseJson(getLocalStorage().getItem("TM_useDefaultModel")),
    tryParseJsonResult =
      tryParseJson(getLocalStorage().getItem("TM_useHiddenModelIDs")) || [],
    tryParseJsonResult2 =
      tryParseJson(getLocalStorage().getItem("TM_useModelIDsOrder")) ||
      MODEL_CATALOG.map((item) => item.id),
    items = value2 ? (Array.isArray(value2) ? value2 : [value2]) : [],
    items2 = [...items];
  for (let item of await chatStorage.getAllChatIDs()) {
    let value3 = await chatStorage.getChatData(item);
    if (!value3) continue;
    let selectedMultimodelIDs = value3.selectedMultimodelIDs || [value3.model];
    items2.push(...selectedMultimodelIDs);
  }
  if (items2.length > 0) {
    let sorted = Array.from(new Set(items2))
      .filter(
        (item) =>
          item && (items.includes(item) || !tryParseJsonResult.includes(item)),
      )
      .sort((left, right) => {
        let builtInModel = builtInModels[left],
          builtInModel2 = builtInModels[right];
        return builtInModel?.new !== builtInModel2?.new
          ? builtInModel?.new
            ? -1
            : 1
          : (tryParseJsonResult2.indexOf(left) + 1 || 1e4) -
              (tryParseJsonResult2.indexOf(right) + 1 || 1e4);
      });
    getLocalStorage().setItem(
      "TM_useUserInstalledModelIDs",
      JSON.stringify(sorted),
    );
    let event = new Event("storage");
    event.key = "TM_useUserInstalledModelIDs";
    event.newValue = JSON.stringify(sorted);
    window.dispatchEvent(event);
  }
};
