import { getUnackedPatchChatIds } from "../Session.jsx";
import {
  chatStorage,
  MAX_CHATS_PER_DELTA_UPLOAD,
  hashMessages,
} from "../ChatStorage.jsx";
const settleChatUploads = async ({
  chatUploads,
  ackedChatIDs,
  retryChatIDs,
  resync,
}) => {
  if (!chatUploads.patchesEnabled)
    return {
      droppedPatchedChatIDs: [],
      droppedBasesDeleted: true,
    };
  const unackedPatchChatIds = getUnackedPatchChatIds({
    chatUploads,
    ackedChatIDs,
    retryChatIDs,
  });
  const filtered = chatUploads.uploads.filter((upload) =>
    ackedChatIDs.has(upload.chatID),
  );
  const isMissing =
    !resync &&
    filtered.length > 0 &&
    filtered.length <= MAX_CHATS_PER_DELTA_UPLOAD;
  const options = {};
  const items = isMissing ? [] : filtered.map((item) => item.chatID);
  if (isMissing) {
    for (const item of filtered) {
      if (Array.isArray(item.chat.messages)) {
        options[item.chatID] = {
          revision: item.revision,
          messageHashes: item.messageHashes || hashMessages(item.chat.messages),
          uploadsSinceFull: item.patch ? item.baseUploadsSinceFull + 1 : 0,
        };
      }
    }
  }
  let droppedBasesDeleted = true;
  try {
    await chatStorage.deleteSyncBases(unackedPatchChatIds);
  } catch (error) {
    droppedBasesDeleted = false;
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
    droppedBasesDeleted,
  };
};
export { settleChatUploads };
