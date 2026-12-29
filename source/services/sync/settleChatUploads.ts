import type { Attachment } from "../../shared/types"; import { getUnackedPatchChatIds } from "./getUnackedPatchChatIds.ts";
import { chatStorage, MAX_CHATS_PER_DELTA_UPLOAD, hashMessages } from "../storage/ChatStorage.ts";

export const settleChatUploads = async ({
  chatUploads,
  ackedChatIDs,
  retryChatIDs,
  resync,
}: {
  chatUploads: any;
  ackedChatIDs: Set<string>;
  retryChatIDs: Set<string>;
  resync: boolean;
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
  const matchingUploads = chatUploads.uploads.filter((upload: Attachment) =>
    ackedChatIDs.has(upload.chatID),
  );
  const canUploadChangesOnly =
    !resync && matchingUploads.length > 0 && matchingUploads.length <= MAX_CHATS_PER_DELTA_UPLOAD;
  const settledUploads: Record<string, any> = {};
  const settledChatIDs = canUploadChangesOnly
    ? []
    : matchingUploads.map((item: any) => item.chatID);
  if (canUploadChangesOnly) {
    for (const item of matchingUploads) {
      if (Array.isArray(item.chat.messages)) {
        settledUploads[item.chatID] = {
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
    await chatStorage.deleteSyncBases(settledChatIDs);
    await chatStorage.setSyncBases(settledUploads);
  } catch (error) {
    console.error("Failed to update the chats sync bases", error);
  }
  return {
    droppedPatchedChatIDs: unackedPatchChatIds,
    droppedBasesDeleted,
  };
};
