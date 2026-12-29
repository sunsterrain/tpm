import type { ModelResponseGenerator } from "../ModelResponseGenerator.ts";
import type { ContentPart } from "../../../../shared/types";
import { SYNCABLE_BLOCK_TYPES } from "../../../../shared/constants/ApplicationConstants.ts";
import { createPresignedURLsForAttachments } from "./createPresignedURLsForAttachments.ts";

export async function createPresignedURLsForAgentTrainingFiles(
  generator: ModelResponseGenerator,
  presignedURLs: any,
) {
  if (!generator.createPresignedBlobURLs || !presignedURLs?.trainingFiles?.length)
    return presignedURLs;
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
    createPresignedURLsForAttachments(generator, items, {
      blobSource: "org-admin-user",
    }),
    createPresignedURLsForAttachments(generator, hostedFiles, {
      blobSource: "org",
    }),
    createPresignedURLsForAttachments(generator, filteredTrainingFiles, {
      blobSource: presignedURLs.blobSource,
    }),
  ]);
  return {
    ...presignedURLs,
    trainingFiles: [...presignedAdminFiles, ...presignedHostedFiles, ...presignedRemainingFiles],
  };
}
