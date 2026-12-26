import { countUserChats } from "../../../features/chat/history/chatList.js";
import { tryParseJson } from "../../../shared/utils/data.js";
import { chatStorage } from "../ChatStorage.js";
import { MODEL_CATALOG } from "../../../features/providers/providerCatalogConstants.js";
import { builtInModels } from "../../../features/models/builtInModels.js";
import { getLocalStorage } from "../Storage.js";

export const migrateInstalledModelIds = async () => {
  const existingModelIDs = await countUserChats();
  const installedModelIDs =
    tryParseJson(getLocalStorage().getItem("TM_useUserInstalledModelIDs")) || [];
  if (!existingModelIDs || installedModelIDs.length) return;
  const storedDefaultModel = tryParseJson(getLocalStorage().getItem("TM_useDefaultModel"));
  const hiddenModelIDs = tryParseJson(getLocalStorage().getItem("TM_useHiddenModelIDs")) || [];
  const modelIDsOrder =
    tryParseJson(getLocalStorage().getItem("TM_useModelIDsOrder")) ||
    MODEL_CATALOG.map((item) => item.id);
  const defaultModelIDs = storedDefaultModel
    ? Array.isArray(storedDefaultModel)
      ? storedDefaultModel
      : [storedDefaultModel]
    : [];
  const usedModelIDs = [...defaultModelIDs];
  for (const chatID of await chatStorage.getAllChatIDs()) {
    const chatData = await chatStorage.getChatData(chatID);
    if (!chatData) continue;
    const selectedMultimodelIDs = chatData.selectedMultimodelIDs || [chatData.model];
    usedModelIDs.push(...selectedMultimodelIDs);
  }
  if (usedModelIDs.length > 0) {
    const orderedModelIDs = Array.from(new Set(usedModelIDs))
      .filter((item) => item && (defaultModelIDs.includes(item) || !hiddenModelIDs.includes(item)))
      .sort((left, right) => {
        const leftModel = builtInModels[left];
        const rightModel = builtInModels[right];
        if (leftModel?.new === rightModel?.new) {
          return (
            (modelIDsOrder.indexOf(left) + 1 || 10_000) -
            (modelIDsOrder.indexOf(right) + 1 || 10_000)
          );
        }
        if (leftModel?.new) return -1;
        return 1;
      });
    getLocalStorage().setItem("TM_useUserInstalledModelIDs", JSON.stringify(orderedModelIDs));
    const event = new Event("storage");
    event.key = "TM_useUserInstalledModelIDs";
    event.newValue = JSON.stringify(orderedModelIDs);
    window.dispatchEvent(event);
  }
};
