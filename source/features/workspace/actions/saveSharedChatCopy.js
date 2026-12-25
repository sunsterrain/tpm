import { cloneValue } from "../../../shared/utils/data.js";
import { uploadChatFile } from "../../attachments/attachmentUploads.js";
import {
  listMessageEntries,
  collectLocalBlobAttachments,
} from "../../../services/storage/chatStorageHelpers.js";
import {
  getBlob,
  collectSyncedBlobs,
  saveBlob,
} from "../../../services/storage/ChatStorage.jsx";
import { v4 as uuidv4 } from "uuid";
import { ObjectPathPatcher } from "../../../shared/utils/ObjectPathPatcher.js";
import { getBlobPresignTokens } from "../../attachments/getBlobPresignTokens.js";
import { fetchPresignedBlob } from "../../attachments/PresignedResourceFetch.js";
import PQueue from "p-queue";

export async function saveSharedChatCopy(
  { requiresManagedProvider },
  sharedChat,
) {
  let ErrorResult;
  let cloneValueResult = cloneValue(sharedChat);
  const id = sharedChat.id || sharedChat.chatID;
  listMessageEntries(cloneValueResult).forEach((item) => {
    item.uuid = uuidv4();
    item.createdAt = new Date();
    item.updatedAt = undefined;
  });
  cloneValueResult = {
    ...cloneValueResult,
    chatID: null,
    createdAt: new Date(),
    updatedAt: new Date(),
    syncedAt: null,
    syncMetadata: undefined,
    tokenUsage: null,
  };
  const localBlobAttachments = collectLocalBlobAttachments(cloneValueResult);
  const items = await Promise.all(
    localBlobAttachments.map(async (localBlobAttachment) => {
      const blob = await getBlob(localBlobAttachment.localBlobID);
      if (!blob)
        throw Error(
          `Local blob not found while forking chat, blobID: ${localBlobAttachment.localBlobID}, chatID: ${id}`,
        );
      return {
        blobInfo: localBlobAttachment,
        fileBlob: blob,
        id: uuidv4(),
      };
    }),
  );
  for (const { blobInfo, id: localBlobID } of items) {
    for (const path of [blobInfo.path, blobInfo.duplicateBlobPath].filter(
      Boolean,
    )) {
      if (
        !ObjectPathPatcher({
          object: cloneValueResult,
          path,
          patch: (entry) => ({
            metadata: {
              ...entry.metadata,
              localBlobID,
            },
          }),
        })
      )
        throw Error(
          `Content not found for the local blob source in chat data, blob path: ${path}, chatID: ${id}`,
        );
    }
  }
  const blobUploads = [...items];
  const syncedBlobs = collectSyncedBlobs(cloneValueResult);
  const set = new Set(
    syncedBlobs.filter(
      (syncedBlob) => new URL(syncedBlob.url).origin !== window.location.origin,
    ),
  );
  const map = new Map(
    (await getBlobPresignTokens([...set])).map((blobPresignToken) => [
      blobPresignToken.blobID,
      blobPresignToken.url,
    ]),
  );
  for (const syncedBlob of syncedBlobs) {
    const url = set.has(syncedBlob)
      ? map.get(syncedBlob.blobID)
      : syncedBlob.url;
    if (!url) throw Error(`Failed to access blob URL: ${syncedBlob.url}`);
    const presignedBlob = await fetchPresignedBlob(url);
    if (!presignedBlob)
      throw Error(`Failed to clone blob from URL: ${syncedBlob.url}`);
    blobUploads.push({
      blobInfo: syncedBlob,
      fileBlob: presignedBlob,
      id: uuidv4(),
    });
  }
  if (!requiresManagedProvider) {
    blobUploads.forEach(({ blobInfo, id: localBlobID }) => {
      if (
        !ObjectPathPatcher({
          object: cloneValueResult,
          path: blobInfo.path,
          patch: (entry) => ({
            metadata: {
              ...entry.metadata,
              localBlobID,
            },
            sync: null,
          }),
        })
      )
        throw Error(
          `Content not found for the blob source in chat data, blob path: ${blobInfo.path}, chatID: ${id} `,
        );
    });
    await Promise.all(
      blobUploads.map(({ id, fileBlob }) =>
        saveBlob({
          id,
          blob: fileBlob,
        }),
      ),
    );
    return cloneValueResult;
  }
  const asyncPriorityQueue = new PQueue({
    concurrency: 2,
  });
  asyncPriorityQueue.on("error", (error) => {
    console.error("Failed to upload forked chats attachments:", error);
    ErrorResult = Error("Failed to upload forked chats attachments");
  });
  blobUploads.forEach(({ blobInfo, fileBlob }) => {
    asyncPriorityQueue.add(async () => {
      const file = new File(
        [fileBlob],
        blobInfo.metadata?.name || `file_${blobInfo.blobID}_cloned`,
        {
          type: fileBlob.type,
        },
      );
      if (!file.size)
        throw Error(
          `Found empty file while forking chat: ${blobInfo.metadata?.name || blobInfo.blobID}`,
        );
      const { blobURL, errorMessage, blobID } = await uploadChatFile({
        file,
      });
      if (errorMessage) throw Error(errorMessage);
      const sync = {
        at: new Date(),
        blobID,
        url: blobURL,
      };
      for (const path of [blobInfo.path, blobInfo.duplicateBlobPath].filter(
        Boolean,
      )) {
        if (
          !ObjectPathPatcher({
            object: cloneValueResult,
            path,
            patch: (entry) => ({
              metadata: {
                ...entry.metadata,
                localBlobID: undefined,
              },
              sync,
            }),
          })
        )
          throw Error(
            `Content not found for the blob source in chat data, blob path: ${path}, chatID: ${id} `,
          );
      }
    });
  });
  await asyncPriorityQueue.onIdle();
  if (ErrorResult) throw ErrorResult;
  return cloneValueResult;
}
