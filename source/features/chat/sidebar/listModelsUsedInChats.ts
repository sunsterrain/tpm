import type { Model } from "../../../shared/types";
import { getChatModelIds } from "../generation/getChatModelIds.ts";
import { MODEL_CATALOG } from "../../providers/providerCatalogConstants.ts";
import type { Chat } from "../../../shared/types";

// The models used by the listed chats, sorted by title, for the sidebar's model filter.
export const listModelsUsedInChats = (listedChats: Chat[], allModels: Model[]) => {
  const modelsByID = new Map<any, any>();
  for (const chat of listedChats) {
    for (const chatModelId of getChatModelIds(chat)!) {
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
