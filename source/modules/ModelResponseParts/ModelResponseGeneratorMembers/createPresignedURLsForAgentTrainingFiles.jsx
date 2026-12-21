import { SYNCABLE_BLOCK_TYPES } from "../../state/ApplicationConstants.jsx";
export async function createPresignedURLsForAgentTrainingFiles(value) {
  if (!this.createPresignedBlobURLs || !value?.trainingFiles?.length)
    return value;
  let items = [],
    items2 = [],
    items3 = [];
  if ("org" === value.blobSource) {
    let callback = (value2) =>
        SYNCABLE_BLOCK_TYPES.includes(value2.type) &&
        value2.sync?.url &&
        !value2.sync?.blobID &&
        value2.blobID,
      callback2 = (value2) => value2?.includes("/hosted/blobs/"),
      filtered = (value.trainingFiles || []).filter(callback);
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
    items3 = (value.trainingFiles || []).filter((item) => !callback(item));
  } else items3 = value.trainingFiles || [];
  let [items4, items5, items6] = await Promise.all([
    this._createPresignedURLsForAttachments(items, {
      blobSource: "org-admin-user",
    }),
    this._createPresignedURLsForAttachments(items2, {
      blobSource: "org",
    }),
    this._createPresignedURLsForAttachments(items3, {
      blobSource: value.blobSource,
    }),
  ]);
  return {
    ...value,
    trainingFiles: [...items4, ...items5, ...items6],
  };
}
