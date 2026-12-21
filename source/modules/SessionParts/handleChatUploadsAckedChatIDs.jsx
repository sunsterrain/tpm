import { q, ChatStorageSection5, ChatStorageSection17 } from "../Session.jsx";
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
    l = !resync && o.length > 0 && o.length <= ChatStorageSection5.C,
    i = {},
    d = l ? [] : o.map(e => e.chatID);
  if (l) for (let e of o) Array.isArray(e.chat.messages) && (i[e.chatID] = {
    revision: e.revision,
    messageHashes: e.messageHashes || (0, ChatStorageSection5.r)(e.chat.messages),
    uploadsSinceFull: e.patch ? e.baseUploadsSinceFull + 1 : 0
  });
  let u = !0;
  try {
    await ChatStorageSection17.T.deleteSyncBases(a);
  } catch (error) {
    u = !1, console.error("Failed to drop the sync bases of patched chats", error);
  }
  try {
    await ChatStorageSection17.T.deleteSyncBases(d), await ChatStorageSection17.T.setSyncBases(i);
  } catch (error) {
    console.error("Failed to update the chats sync bases", error);
  }
  return {
    droppedPatchedChatIDs: a,
    droppedBasesDeleted: u
  };
};
