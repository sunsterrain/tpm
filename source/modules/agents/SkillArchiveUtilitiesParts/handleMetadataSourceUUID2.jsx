import { handleMetadataSourceUUID } from "./handleMetadataSourceUUID.jsx";
import {
  indexResourcesFromZipBlob,
  saveBlobAndGetID,
} from "../SkillArchiveUtilities.jsx";
export const handleMetadataSourceUUID2 = async ({
  metadata,
  sourceUUID,
  prebuiltZip,
}) => {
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
    throw Error(
      "installSkill: missing prebuiltZip for skill with bundled resources.",
    );
  let value =
      prebuiltZip && typeof prebuiltZip.arrayBuffer == "function"
        ? prebuiltZip
        : new Blob([prebuiltZip], {
            type: "application/zip",
          }),
    indexResourcesFromZipBlobResult = await indexResourcesFromZipBlob(value);
  return handleMetadataSourceUUID({
    metadata,
    sourceUUID,
    localBlobID: await saveBlobAndGetID(value),
    resourcesIndex: indexResourcesFromZipBlobResult,
  });
};
