import { getChatId } from "../Session.jsx";
import {
  chatStorage,
  isValidSyncEpoch,
  MAX_CHATS_PER_DELTA_UPLOAD,
  isRevisionDerivedFrom,
  hashMessages,
} from "../ChatStorage.jsx";
const saveSyncBases = async ({ epoch, updatedChats }) => {
  if (!isValidSyncEpoch(epoch) || !updatedChats?.length) return;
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
export { saveSyncBases };
