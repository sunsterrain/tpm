import { ChatStorageSection5, getChatId } from "../Session.jsx";
import { chatStorage } from "../ChatStorage.jsx";
import {
  MAX_CHATS_PER_DELTA_UPLOAD,
  isRevisionDerivedFrom,
  hashMessages,
} from "../ChatStorage.jsx";
export const handleEpochUpdatedChats = async ({ epoch, updatedChats }) => {
  if (!(0, ChatStorageSection5.O)(epoch) || !updatedChats?.length) return;
  let matches = updatedChats.length <= MAX_CHATS_PER_DELTA_UPLOAD,
    options = {},
    items = [];
  for (let updatedChat of updatedChats) {
    let data = updatedChat.data,
      value = data && getChatId(data);
    value &&
      (matches &&
      !updatedChat.deletedAt &&
      isRevisionDerivedFrom(updatedChat.revision, epoch) &&
      Array.isArray(data.messages)
        ? (options[value] = {
            revision: updatedChat.revision,
            messageHashes: hashMessages(data.messages),
            uploadsSinceFull: 0,
          })
        : items.push(value));
  }
  try {
    await chatStorage.deleteSyncBases(items);
    await chatStorage.setSyncBases(options);
  } catch (error) {
    console.error("Failed to save the downloaded chats sync bases", error);
  }
};
