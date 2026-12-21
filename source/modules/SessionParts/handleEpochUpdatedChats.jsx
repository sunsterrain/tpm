import { ChatStorageSection5, getChatId } from "../Session.jsx";
import { chatStorage } from "../ChatStorage.jsx";
import {
  MAX_CHATS_PER_DELTA_UPLOAD,
  isRevisionDerivedFrom,
  hashMessages,
} from "../ChatStorage.jsx";
export const handleEpochUpdatedChats = async ({ epoch, updatedChats }) => {
  if (!(0, ChatStorageSection5.O)(epoch) || !updatedChats?.length) return;
  let s = updatedChats.length <= MAX_CHATS_PER_DELTA_UPLOAD,
    r = {},
    a = [];
  for (let n of updatedChats) {
    let data = n.data,
      o = data && getChatId(data);
    o &&
      (s &&
      !n.deletedAt &&
      isRevisionDerivedFrom(n.revision, epoch) &&
      Array.isArray(data.messages)
        ? (r[o] = {
            revision: n.revision,
            messageHashes: hashMessages(data.messages),
            uploadsSinceFull: 0,
          })
        : a.push(o));
  }
  try {
    await chatStorage.deleteSyncBases(a);
    await chatStorage.setSyncBases(r);
  } catch (error) {
    console.error("Failed to save the downloaded chats sync bases", error);
  }
};
