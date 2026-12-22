import { SYNCABLE_BLOCK_TYPES } from "../../state/ApplicationConstants.jsx";
export async function createPresignedURLsForAgentTrainingFiles(presignedURLs) {
  if (!this.createPresignedBlobURLs || !presignedURLs?.trainingFiles?.length)
    return presignedURLs;
  let items = [];
  let items2 = [];
  let filteredTrainingFiles = [];
  if (presignedURLs.blobSource === "org") {
    const callback = (trainingFile) =>
      SYNCABLE_BLOCK_TYPES.includes(trainingFile.type) &&
      trainingFile.sync?.url &&
      !trainingFile.sync?.blobID &&
      trainingFile.blobID;
    const callback2 = (url) => url?.includes("/hosted/blobs/");
    const filtered = (presignedURLs.trainingFiles || []).filter(callback);
    items2 = filtered
      .filter((item) => callback2(item.sync.url))
      .map((item) => ({
        ...item,
        sync: {
          url: item.sync.url,
          blobID: item.blobID,
        },
      }));
    items = filtered
      .filter((item) => !callback2(item.sync.url))
      .map((item) => ({
        ...item,
        sync: {
          url: item.sync.url,
          blobID: item.blobID,
        },
      }));
    filteredTrainingFiles = (presignedURLs.trainingFiles || []).filter(
      (trainingFile) => !callback(trainingFile),
    );
  } else filteredTrainingFiles = presignedURLs.trainingFiles || [];
  const [items4, items5, items6] = await Promise.all([
    this._createPresignedURLsForAttachments(items, {
      blobSource: "org-admin-user",
    }),
    this._createPresignedURLsForAttachments(items2, {
      blobSource: "org",
    }),
    this._createPresignedURLsForAttachments(filteredTrainingFiles, {
      blobSource: presignedURLs.blobSource,
    }),
  ]);
  return {
    ...presignedURLs,
    trainingFiles: [...items4, ...items5, ...items6],
  };
}
