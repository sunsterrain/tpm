import { metrics } from "@sentry/browser";
import { chatStorage } from "../storage/ChatStorage.js";
import { getUnackedPatchChatIds } from "./getUnackedPatchChatIds.js";
import { compareChatsForSync } from "./compareChatsForSync.js";

/** Compares what was sent with what the server confirmed: which chats failed, and which have to be sent again. */
export function checkChatUploads({ allData, chatUploads, syncResponse }) {
  const { updatedChats, processedChatIDs } = syncResponse;
  const failedChatReasons = new Map([
    ...[...(allData.failedChatIDs || []), ...(syncResponse.failedChatIDs || [])].map((item) => [
      item,
      "save_failed",
    ]),
    ...[...(allData.ignoredChatIDs || []), ...(syncResponse.ignoredChatIDs || [])].map((item) => [
      item,
      "too_large",
    ]),
  ]);
  const updatedChatByID = new Map(
    (updatedChats || []).map((updatedChat) => [
      updatedChat.data?.chatID || updatedChat.data?.id,
      updatedChat,
    ]),
  );
  const ackedChatIDs = new Set(processedChatIDs || []);
  const retryChatIDs = new Set(syncResponse.retryChatIDs || []);
  const unprocessedChatIDs = [];
  const uploadedChats = chatUploads.uploads.map((upload) => upload.chat);
  const unackedPatchChatIdSet = new Set(
    getUnackedPatchChatIds({
      chatUploads,
      ackedChatIDs,
      retryChatIDs,
    }),
  );
  for (const uploadedChat of uploadedChats) {
    const chatID = uploadedChat.chatID || uploadedChat.id;
    const knownChat = updatedChatByID.get(chatID);
    if (!(knownChat?.deletedAt || ackedChatIDs.has(chatID) || unackedPatchChatIdSet.has(chatID))) {
      unprocessedChatIDs.push(chatID);
      if (!(failedChatReasons.has(chatID) || retryChatIDs.has(chatID))) {
        failedChatReasons.set(chatID, "save_failed");
      }
    }
  }
  for (const [knownChatID, knownChatInfo] of updatedChatByID) {
    if (knownChatInfo.deletedAt) {
      failedChatReasons.delete(knownChatID);
    }
  }
  const chatIDsToSync = new Set([
    ...failedChatReasons.keys(),
    ...retryChatIDs,
    ...unackedPatchChatIdSet,
  ]);
  if (unprocessedChatIDs.length) {
    console.warn("Some chats were not processed by the server during sync.", unprocessedChatIDs);
    metrics.count("unprocessed_chats_sync", unprocessedChatIDs.length);
  }
  return {
    ackedChatIDs,
    chatIDsToSync,
    failedChatReasons,
    retryChatIDs,
    unackedPatchChatIdSet,
    updatedChatByID,
    uploadedChats,
  };
}

/** Marks the chats the server has saved as synced, unless they were changed in the meantime. Returns how many. */
export async function markUploadedChatsSynced({
  uploadedChats,
  ackedChatIDs,
  chatIDsToSync,
  updatedChatByID,
  syncedAt,
}) {
  const savedChats = uploadedChats.filter(
    (chat) =>
      ackedChatIDs.has(chat.chatID || chat.id) &&
      !chatIDsToSync.has(chat.chatID || chat.id) &&
      !updatedChatByID.has(chat.chatID || chat.id),
  );
  if (savedChats.length) {
    await chatStorage.bulkUpdateChatFields(
      Object.fromEntries(
        savedChats.map((uploadedChat) => [
          uploadedChat.chatID || uploadedChat.id,
          (storedChat) => ({
            syncedAt: compareChatsForSync(uploadedChat, storedChat).equal ? syncedAt : null,
          }),
        ]),
      ),
    );
  }
  return savedChats.length;
}

/** After a full sync, chats that did not arrive are marked so the next sync sends them again. */
export async function markChatsUnsynced(chatIDs) {
  await chatStorage.bulkUpdateChatFields(
    Object.fromEntries(
      Array.from(chatIDs, (chatID) => [
        chatID,
        {
          syncedAt: null,
        },
      ]),
    ),
  );
}
