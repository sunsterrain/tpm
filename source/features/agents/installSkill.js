import { handleMetadataSourceUUID } from "./handleMetadataSourceUUID.js";
import { indexResourcesFromZipBlob, saveBlobAndGetID } from "./skillArchiveUtilitiesHelpers.js";

export const installSkill = async ({ metadata, sourceUUID, prebuiltZip }) => {
  if (!metadata?.skill) throw Error("installSkill: missing metadata.");
  if (
    !Array.isArray(metadata?.skill?.resourcesIndex) ||
    !(metadata.skill.resourcesIndex.length > 0)
  )
    return handleMetadataSourceUUID({
      metadata,
      sourceUUID,
      localBlobID: undefined,
      resourcesIndex: [],
    });
  if (!prebuiltZip)
    throw Error("installSkill: missing prebuiltZip for skill with bundled resources.");
  const zipBlob =
    prebuiltZip && typeof prebuiltZip.arrayBuffer == "function"
      ? prebuiltZip
      : new Blob([prebuiltZip], {
          type: "application/zip",
        });
  const resourceIndex = await indexResourcesFromZipBlob(zipBlob);
  return handleMetadataSourceUUID({
    metadata,
    sourceUUID,
    localBlobID: await saveBlobAndGetID(zipBlob),
    resourcesIndex: resourceIndex,
  });
};
