import { getChatModelIds } from "../generation/getChatModelIds.js";
import { MODEL_CATALOG } from "../../providers/providerCatalogConstants.js";

// The models used by the listed chats, sorted by title, for the sidebar's model filter.
export const listModelsUsedInChats = (listedChats, allModels) => {
  const modelsByID = new Map();
  for (const chat of listedChats) {
    for (const chatModelId of getChatModelIds(chat)) {
      if (!chatModelId || modelsByID.has(chatModelId)) continue;
      const chatModel =
        allModels.find((model) => model.id === chatModelId) ||
        MODEL_CATALOG.find((catalogModel) => catalogModel.id === chatModelId);
      const modelInfo = chat.modelInfo?.id === chatModelId ? chat.modelInfo : null;
      modelsByID.set(chatModelId, {
        id: chatModelId,
        title: chatModel?.title || modelInfo?.title || chatModelId,
        iconUrl: chatModel?.iconUrl || modelInfo?.iconUrl,
      });
    }
  }
  return Array.from(modelsByID.values()).sort((left, right) =>
    left.title.localeCompare(right.title),
  );
};
