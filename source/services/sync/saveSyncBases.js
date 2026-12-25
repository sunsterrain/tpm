import { getChatId } from "./getChatId.js";
import {
  chatStorage,
  isValidSyncEpoch,
  MAX_CHATS_PER_DELTA_UPLOAD,
  isRevisionDerivedFrom,
  hashMessages,
} from "../storage/ChatStorage.js";

export const saveSyncBases = async ({ epoch, updatedChats }) => {
  if (!isValidSyncEpoch(epoch) || !updatedChats?.length) return;
  const isSmallUpload = updatedChats.length <= MAX_CHATS_PER_DELTA_UPLOAD;
  const options = {};
  const items = [];
  for (const updatedChat of updatedChats) {
    const data = updatedChat.data;
    const chatID = data && getChatId(data);
    if (chatID) {
      if (
        isSmallUpload &&
        !updatedChat.deletedAt &&
        isRevisionDerivedFrom(updatedChat.revision, epoch) &&
        Array.isArray(data.messages)
      ) {
        options[chatID] = {
          revision: updatedChat.revision,
          messageHashes: hashMessages(data.messages),
          uploadsSinceFull: 0,
        };
      } else {
        items.push(chatID);
      }
    }
  }
  try {
    await chatStorage.deleteSyncBases(items);
    await chatStorage.setSyncBases(options);
  } catch (error) {
    console.error("Failed to save the downloaded chats sync bases", error);
  }
};
