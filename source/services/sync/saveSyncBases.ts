import { getChatId } from "./getChatId.ts";
import {
  chatStorage,
  isValidSyncEpoch,
  MAX_CHATS_PER_DELTA_UPLOAD,
  isRevisionDerivedFrom,
  hashMessages,
} from "../storage/ChatStorage.ts";

export const saveSyncBases = async ({
  epoch,
  updatedChats,
}: {
  epoch: string;
  updatedChats: any[];
}) => {
  if (!isValidSyncEpoch(epoch) || !updatedChats?.length) return;
  const isSmallUpload = updatedChats.length <= MAX_CHATS_PER_DELTA_UPLOAD;
  const syncBases: Record<string, any> = {};
  const items = [];
  for (const updatedChat of updatedChats) {
    const chatData = updatedChat.data;
    const chatID = chatData && getChatId(chatData);
    if (chatID) {
      if (
        isSmallUpload &&
        !updatedChat.deletedAt &&
        isRevisionDerivedFrom(updatedChat.revision, epoch) &&
        Array.isArray(chatData.messages)
      ) {
        syncBases[chatID] = {
          revision: updatedChat.revision,
          messageHashes: hashMessages(chatData.messages),
          uploadsSinceFull: 0,
        };
      } else {
        items.push(chatID);
      }
    }
  }
  try {
    await chatStorage.deleteSyncBases(items);
    await chatStorage.setSyncBases(syncBases);
  } catch (error) {
    console.error("Failed to save the downloaded chats sync bases", error);
  }
};
