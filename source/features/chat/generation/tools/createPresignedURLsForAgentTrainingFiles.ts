import type { ModelResponseGenerator } from "../ModelResponseGenerator.ts";
import type { ContentPart } from "../../../../shared/types";
import { SYNCABLE_BLOCK_TYPES } from "../../../../shared/constants/ApplicationConstants.ts";

export async function createPresignedURLsForAgentTrainingFiles(
  this: ModelResponseGenerator,
  presignedURLs: any,
) {
  if (!this.createPresignedBlobURLs || !presignedURLs?.trainingFiles?.length) return presignedURLs;
  let items = [];
  let hostedFiles = [];
  let filteredTrainingFiles = [];
  if (presignedURLs.blobSource === "org") {
    const isSyncableLink = (trainingFile: ContentPart) =>
      SYNCABLE_BLOCK_TYPES.includes(trainingFile.type) &&
      trainingFile.sync?.url &&
      !trainingFile.sync?.blobID &&
      trainingFile.blobID;
    const isHostedBlobURL = (url: string) => url?.includes("/hosted/blobs/");
    const matchingTrainingFiles = (presignedURLs.trainingFiles || []).filter(isSyncableLink);
    hostedFiles = matchingTrainingFiles
      .filter((item: any) => isHostedBlobURL(item.sync.url))
      .map((item: any) => ({
        ...item,
        sync: {
          url: item.sync.url,
          blobID: item.blobID,
        },
      }));
    items = matchingTrainingFiles
      .filter((item: any) => !isHostedBlobURL(item.sync.url))
      .map((item: any) => ({
        ...item,
        sync: {
          url: item.sync.url,
          blobID: item.blobID,
        },
      }));
    filteredTrainingFiles = (presignedURLs.trainingFiles || []).filter(
      (trainingFile: ContentPart) => !isSyncableLink(trainingFile),
    );
  } else filteredTrainingFiles = presignedURLs.trainingFiles || [];
  const [presignedAdminFiles, presignedHostedFiles, presignedRemainingFiles] = await Promise.all([
    this._createPresignedURLsForAttachments(items, {
      blobSource: "org-admin-user",
    }),
    this._createPresignedURLsForAttachments(hostedFiles, {
      blobSource: "org",
    }),
    this._createPresignedURLsForAttachments(filteredTrainingFiles, {
      blobSource: presignedURLs.blobSource,
    }),
  ]);
  return {
    ...presignedURLs,
    trainingFiles: [...presignedAdminFiles, ...presignedHostedFiles, ...presignedRemainingFiles],
  };
}
