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
      localBlobID: void 0,
      resourcesIndex: [],
    });
  if (!prebuiltZip)
    throw Error(
      "installSkill: missing prebuiltZip for skill with bundled resources.",
    );
  let n =
      prebuiltZip && "function" == typeof prebuiltZip.arrayBuffer
        ? prebuiltZip
        : new Blob([prebuiltZip], {
            type: "application/zip",
          }),
    l = await indexResourcesFromZipBlob(n);
  return handleMetadataSourceUUID({
    metadata,
    sourceUUID,
    localBlobID: await saveBlobAndGetID(n),
    resourcesIndex: l,
  });
};
