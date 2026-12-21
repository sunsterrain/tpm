import { ChatStorageSection5, N } from "../Session.jsx";
import { T as ChatStorage_T } from "../ChatStorage.jsx";
import { ChatStorage_C, ChatStorage_Y, ChatStorage_r } from "../ChatStorage.jsx";
export const handleEpochUpdatedChats = async ({
  epoch,
  updatedChats
}) => {
  if (!(0, ChatStorageSection5.O)(epoch) || !updatedChats?.length) return;
  let s = updatedChats.length <= ChatStorage_C,
    r = {},
    a = [];
  for (let n of updatedChats) {
    let data = n.data,
      o = data && N(data);
    o && (s && !n.deletedAt && ChatStorage_Y(n.revision, epoch) && Array.isArray(data.messages) ? r[o] = {
      revision: n.revision,
      messageHashes: ChatStorage_r(data.messages),
      uploadsSinceFull: 0
    } : a.push(o));
  }
  try {
    await ChatStorage_T.deleteSyncBases(a), await ChatStorage_T.setSyncBases(r);
  } catch (error) {
    console.error("Failed to save the downloaded chats sync bases", error);
  }
};
