import { ChatStorageSection5, N, ChatStorageSection17 } from "../Session.jsx";
export const handleEpochUpdatedChats = async ({
  epoch,
  updatedChats
}) => {
  if (!(0, ChatStorageSection5.O)(epoch) || !updatedChats?.length) return;
  let s = updatedChats.length <= ChatStorageSection5.C,
    r = {},
    a = [];
  for (let n of updatedChats) {
    let data = n.data,
      o = data && N(data);
    o && (s && !n.deletedAt && (0, ChatStorageSection5.Y)(n.revision, epoch) && Array.isArray(data.messages) ? r[o] = {
      revision: n.revision,
      messageHashes: (0, ChatStorageSection5.r)(data.messages),
      uploadsSinceFull: 0
    } : a.push(o));
  }
  try {
    await ChatStorageSection17.T.deleteSyncBases(a), await ChatStorageSection17.T.setSyncBases(r);
  } catch (error) {
    console.error("Failed to save the downloaded chats sync bases", error);
  }
};
