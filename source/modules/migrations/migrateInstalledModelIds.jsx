import { rY, tryParseJson } from "../ChatUtilities.jsx";
import { chatStorage } from "../ChatStorage.jsx";
import { MODEL_CATALOG, builtInModels } from "../ProviderCatalog.jsx";
import { getLocalStorage } from "../Storage.jsx";
export const migrateInstalledModelIds = async () => {
  const value = await rY();
  const list =
    tryParseJson(getLocalStorage().getItem("TM_useUserInstalledModelIDs")) ||
    [];
  if (!value || list.length) return;
  const value2 = tryParseJson(getLocalStorage().getItem("TM_useDefaultModel"));
  const tryParseJsonResult =
    tryParseJson(getLocalStorage().getItem("TM_useHiddenModelIDs")) || [];
  const tryParseJsonResult2 =
    tryParseJson(getLocalStorage().getItem("TM_useModelIDsOrder")) ||
    MODEL_CATALOG.map((item) => item.id);
  const items = value2 ? (Array.isArray(value2) ? value2 : [value2]) : [];
  const items2 = [...items];
  for (const chatID of await chatStorage.getAllChatIDs()) {
    const chatData = await chatStorage.getChatData(chatID);
    if (!chatData) continue;
    const selectedMultimodelIDs = chatData.selectedMultimodelIDs || [
      chatData.model,
    ];
    items2.push(...selectedMultimodelIDs);
  }
  if (items2.length > 0) {
    const sorted = Array.from(new Set(items2))
      .filter(
        (item) =>
          item && (items.includes(item) || !tryParseJsonResult.includes(item)),
      )
      .sort((left, right) => {
        const builtInModel = builtInModels[left];
        const builtInModel2 = builtInModels[right];
        if (builtInModel?.new === builtInModel2?.new) {
          return (
            (tryParseJsonResult2.indexOf(left) + 1 || 1e4) -
            (tryParseJsonResult2.indexOf(right) + 1 || 1e4)
          );
        }
        if (builtInModel?.new) return -1;
        return 1;
      });
    getLocalStorage().setItem(
      "TM_useUserInstalledModelIDs",
      JSON.stringify(sorted),
    );
    const event = new Event("storage");
    event.key = "TM_useUserInstalledModelIDs";
    event.newValue = JSON.stringify(sorted);
    window.dispatchEvent(event);
  }
};
