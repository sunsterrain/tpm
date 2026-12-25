import { countUserChats } from "../../../features/chat/history/chatList.js";
import { tryParseJson } from "../../../shared/utils/data.js";
import { chatStorage } from "../ChatStorage.jsx";
import {
  MODEL_CATALOG,
  builtInModels,
} from "../../../features/providers/providerCatalogConstants.js";
import { getLocalStorage } from "../Storage.js";

export const migrateInstalledModelIds = async () => {
  const existingModelIDs = await countUserChats();
  const list =
    tryParseJson(getLocalStorage().getItem("TM_useUserInstalledModelIDs")) ||
    [];
  if (!existingModelIDs || list.length) return;
  const storedDefaultModel = tryParseJson(
    getLocalStorage().getItem("TM_useDefaultModel"),
  );
  const tryParseJsonResult =
    tryParseJson(getLocalStorage().getItem("TM_useHiddenModelIDs")) || [];
  const tryParseJsonResult2 =
    tryParseJson(getLocalStorage().getItem("TM_useModelIDsOrder")) ||
    MODEL_CATALOG.map((item) => item.id);
  const items = storedDefaultModel
    ? Array.isArray(storedDefaultModel)
      ? storedDefaultModel
      : [storedDefaultModel]
    : [];
  const usedModelIDs = [...items];
  for (const chatID of await chatStorage.getAllChatIDs()) {
    const chatData = await chatStorage.getChatData(chatID);
    if (!chatData) continue;
    const selectedMultimodelIDs = chatData.selectedMultimodelIDs || [
      chatData.model,
    ];
    usedModelIDs.push(...selectedMultimodelIDs);
  }
  if (usedModelIDs.length > 0) {
    const sorted = Array.from(new Set(usedModelIDs))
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
