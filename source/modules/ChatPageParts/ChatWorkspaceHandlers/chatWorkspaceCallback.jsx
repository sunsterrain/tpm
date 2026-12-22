import { cloneValue, uploadChatFile } from "../../ChatUtilities.jsx";
import {
  listMessageEntries,
  collectLocalBlobAttachments,
  getBlob,
  collectSyncedBlobs,
  saveBlob,
} from "../../ChatStorage.jsx";
import { uuidv4 } from "../../state/UuidUtilities.jsx";
import { ObjectPathPatcher } from "../../ui/ObjectPathPatcher.jsx";
import { getBlobPresignTokens } from "../../attachments/SyncBlobPresigning.jsx";
import { fetchPresignedBlob } from "../../attachments/PresignedResourceFetch.jsx";
import { AsyncPriorityQueue } from "../../state/AsyncPriorityQueue.jsx";
export async function chatWorkspaceCallback(
  { requiresManagedProvider },
  value,
) {
  let ErrorResult,
    cloneValueResult = cloneValue(value),
    id = value.id || value.chatID;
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
  let localBlobAttachments = collectLocalBlobAttachments(cloneValueResult),
    items = await Promise.all(
      localBlobAttachments.map(async (localBlobAttachment) => {
        let blob = await getBlob(localBlobAttachment.localBlobID);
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
  for (let { blobInfo, id: id2 } of items)
    for (let item of [blobInfo.path, blobInfo.duplicateBlobPath].filter(
      Boolean,
    ))
      if (
        !ObjectPathPatcher({
          object: cloneValueResult,
          path: item,
          patch: (value3) => ({
            metadata: {
              ...value3.metadata,
              localBlobID: id2,
            },
          }),
        })
      )
        throw Error(
          `Content not found for the local blob source in chat data, blob path: ${item}, chatID: ${id}`,
        );
  let items3 = [...items],
    syncedBlobs = collectSyncedBlobs(cloneValueResult),
    set = new Set(
      syncedBlobs.filter(
        (syncedBlob) =>
          new URL(syncedBlob.url).origin !== window.location.origin,
      ),
    ),
    map = new Map(
      (await getBlobPresignTokens([...set])).map((item) => [
        item.blobID,
        item.url,
      ]),
    );
  for (let syncedBlob of syncedBlobs) {
    let url = set.has(syncedBlob) ? map.get(syncedBlob.blobID) : syncedBlob.url;
    if (!url) throw Error(`Failed to access blob URL: ${syncedBlob.url}`);
    let presignedBlob = await fetchPresignedBlob(url);
    if (!presignedBlob)
      throw Error(`Failed to clone blob from URL: ${syncedBlob.url}`);
    items3.push({
      blobInfo: syncedBlob,
      fileBlob: presignedBlob,
      id: uuidv4(),
    });
  }
  if (!requiresManagedProvider) {
    items3.forEach(({ blobInfo, id: id2 }) => {
      if (
        !ObjectPathPatcher({
          object: cloneValueResult,
          path: blobInfo.path,
          patch: (value3) => ({
            metadata: {
              ...value3.metadata,
              localBlobID: id2,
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
      items3.map(({ id: id2, fileBlob }) =>
        saveBlob({
          id: id2,
          blob: fileBlob,
        }),
      ),
    );
    return cloneValueResult;
  }
  let asyncPriorityQueue = new AsyncPriorityQueue({
    concurrency: 2,
  });
  asyncPriorityQueue.on("error", (value3) => {
    console.error("Failed to upload forked chats attachments:", value3);
    ErrorResult = Error("Failed to upload forked chats attachments");
  });
  items3.forEach(({ blobInfo, fileBlob }) => {
    asyncPriorityQueue.add(async () => {
      let file = new File(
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
      let { blobURL, errorMessage, blobID } = await uploadChatFile({
        file: file,
      });
      if (errorMessage) throw Error(errorMessage);
      let options = {
        at: new Date(),
        blobID,
        url: blobURL,
      };
      for (let item of [blobInfo.path, blobInfo.duplicateBlobPath].filter(
        Boolean,
      ))
        if (
          !ObjectPathPatcher({
            object: cloneValueResult,
            path: item,
            patch: (value3) => ({
              metadata: {
                ...value3.metadata,
                localBlobID: undefined,
              },
              sync: options,
            }),
          })
        )
          throw Error(
            `Content not found for the blob source in chat data, blob path: ${item}, chatID: ${id} `,
          );
    });
  });
  await asyncPriorityQueue.onIdle();
  if (ErrorResult) throw ErrorResult;
  return cloneValueResult;
}
