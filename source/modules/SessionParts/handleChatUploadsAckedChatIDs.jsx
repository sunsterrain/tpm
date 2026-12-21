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
  let unackedPatchChatIds = getUnackedPatchChatIds({
      chatUploads,
      ackedChatIDs,
      retryChatIDs,
    }),
    filtered = chatUploads.uploads.filter((upload) =>
      ackedChatIDs.has(upload.chatID),
    ),
    isMissing =
      !resync &&
      filtered.length > 0 &&
      filtered.length <= MAX_CHATS_PER_DELTA_UPLOAD,
    options = {},
    items = isMissing ? [] : filtered.map((item) => item.chatID);
  if (isMissing)
    for (let item of filtered)
      Array.isArray(item.chat.messages) &&
        (options[item.chatID] = {
          revision: item.revision,
          messageHashes: item.messageHashes || hashMessages(item.chat.messages),
          uploadsSinceFull: item.patch ? item.baseUploadsSinceFull + 1 : 0,
        });
  let isMissing2 = !0;
  try {
    await chatStorage.deleteSyncBases(unackedPatchChatIds);
  } catch (error) {
    isMissing2 = !1;
    console.error("Failed to drop the sync bases of patched chats", error);
  }
  try {
    await chatStorage.deleteSyncBases(items);
    await chatStorage.setSyncBases(options);
  } catch (error) {
    console.error("Failed to update the chats sync bases", error);
  }
  return {
    droppedPatchedChatIDs: unackedPatchChatIds,
    droppedBasesDeleted: isMissing2,
  };
};
