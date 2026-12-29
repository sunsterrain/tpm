import type { Attachment } from "../../shared/types"; import { metrics } from "@sentry/browser";
import { chatStorage } from "../storage/ChatStorage.ts";
import { getUnackedPatchChatIds } from "./getUnackedPatchChatIds.ts";
import { compareChatsForSync } from "./compareChatsForSync.ts";
import type { Chat, DateValue } from "../../shared/types";

/** Compares what was sent with what the server confirmed: which chats failed, and which have to be sent again. */
export function checkChatUploads({
  allData,
  chatUploads,
  syncResponse,
}: {
  allData: any;
  chatUploads: any;
  syncResponse: any;
}) {
  const { updatedChats, processedChatIDs } = syncResponse;
  const failedChatReasons = new Map<string, string>([
    ...[...(allData.failedChatIDs || []), ...(syncResponse.failedChatIDs || [])].map(
      (item): [string, string] => [item, "save_failed"],
    ),
    ...[...(allData.ignoredChatIDs || []), ...(syncResponse.ignoredChatIDs || [])].map(
      (item): [string, string] => [item, "too_large"],
    ),
  ]);
  const updatedChatByID = new Map<string, any>(
    (updatedChats || []).map((updatedChat: any) => [
      updatedChat.data?.chatID || updatedChat.data?.id,
      updatedChat,
    ]),
  );
  const ackedChatIDs = new Set<string>(processedChatIDs || []);
  const retryChatIDs = new Set<string>(syncResponse.retryChatIDs || []);
  const unprocessedChatIDs = [];
  const uploadedChats = chatUploads.uploads.map((upload: Attachment) => upload.chat);
  const unackedPatchChatIdSet = new Set<string>(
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
  const chatIDsToSync = new Set<string>([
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
}: {
  uploadedChats: Chat[];
  ackedChatIDs: Set<string>;
  chatIDsToSync: Set<string>;
  updatedChatByID: Map<string, any>;
  syncedAt: DateValue | null | undefined;
}) {
  const savedChats = uploadedChats.filter(
    (chat: Chat) =>
      ackedChatIDs.has(chat.chatID || chat.id) &&
      !chatIDsToSync.has(chat.chatID || chat.id) &&
      !updatedChatByID.has(chat.chatID || chat.id),
  );
  if (savedChats.length) {
    await chatStorage.bulkUpdateChatFields(
      Object.fromEntries(
        savedChats.map((uploadedChat: Chat) => [
          uploadedChat.chatID || uploadedChat.id,
          (storedChat: Chat) => ({
            syncedAt: compareChatsForSync(uploadedChat, storedChat).equal ? syncedAt : null,
          }),
        ]),
      ),
    );
  }
  return savedChats.length;
}

/** After a full sync, chats that did not arrive are marked so the next sync sends them again. */
export async function markChatsUnsynced(chatIDs: Iterable<string>) {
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
