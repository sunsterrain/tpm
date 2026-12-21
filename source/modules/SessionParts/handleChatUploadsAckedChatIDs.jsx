import { q } from "../Session.jsx";
import { T as ChatStorage_T } from "../ChatStorage.jsx";
import { ChatStorage_C, ChatStorage_r } from "../ChatStorage.jsx";
export const handleChatUploadsAckedChatIDs = async ({
  chatUploads,
  ackedChatIDs,
  retryChatIDs,
  resync
}) => {
  if (!chatUploads.patchesEnabled) return {
    droppedPatchedChatIDs: [],
    droppedBasesDeleted: !0
  };
  let a = q({
      chatUploads,
      ackedChatIDs,
      retryChatIDs
    }),
    o = chatUploads.uploads.filter(e => ackedChatIDs.has(e.chatID)),
    l = !resync && o.length > 0 && o.length <= ChatStorage_C,
    i = {},
    d = l ? [] : o.map(e => e.chatID);
  if (l) for (let e of o) Array.isArray(e.chat.messages) && (i[e.chatID] = {
    revision: e.revision,
    messageHashes: e.messageHashes || ChatStorage_r(e.chat.messages),
    uploadsSinceFull: e.patch ? e.baseUploadsSinceFull + 1 : 0
  });
  let u = !0;
  try {
    await ChatStorage_T.deleteSyncBases(a);
  } catch (error) {
    u = !1, console.error("Failed to drop the sync bases of patched chats", error);
  }
  try {
    await ChatStorage_T.deleteSyncBases(d), await ChatStorage_T.setSyncBases(i);
  } catch (error) {
    console.error("Failed to update the chats sync bases", error);
  }
  return {
    droppedPatchedChatIDs: a,
    droppedBasesDeleted: u
  };
};
