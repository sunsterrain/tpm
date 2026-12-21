import { getUnackedPatchChatIds } from "../Session.jsx";
import { chatStorage } from "../ChatStorage.jsx";
import { MAX_CHATS_PER_DELTA_UPLOAD, hashMessages } from "../ChatStorage.jsx";
export const handleChatUploadsAckedChatIDs = async ({
  chatUploads,
  ackedChatIDs,
  retryChatIDs,
  resync,
}) => {
  if (!chatUploads.patchesEnabled)
    return {
      droppedPatchedChatIDs: [],
      droppedBasesDeleted: !0,
    };
  let a = getUnackedPatchChatIds({
      chatUploads,
      ackedChatIDs,
      retryChatIDs,
    }),
    o = chatUploads.uploads.filter((e) => ackedChatIDs.has(e.chatID)),
    l = !resync && o.length > 0 && o.length <= MAX_CHATS_PER_DELTA_UPLOAD,
    i = {},
    d = l ? [] : o.map((e) => e.chatID);
  if (l)
    for (let e of o)
      Array.isArray(e.chat.messages) &&
        (i[e.chatID] = {
          revision: e.revision,
          messageHashes: e.messageHashes || hashMessages(e.chat.messages),
          uploadsSinceFull: e.patch ? e.baseUploadsSinceFull + 1 : 0,
        });
  let u = !0;
  try {
    await chatStorage.deleteSyncBases(a);
  } catch (error) {
    u = !1;
    console.error("Failed to drop the sync bases of patched chats", error);
  }
  try {
    await chatStorage.deleteSyncBases(d);
    await chatStorage.setSyncBases(i);
  } catch (error) {
    console.error("Failed to update the chats sync bases", error);
  }
  return {
    droppedPatchedChatIDs: a,
    droppedBasesDeleted: u,
  };
};
