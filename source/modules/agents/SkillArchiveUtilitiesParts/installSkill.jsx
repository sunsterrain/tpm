import { handleMetadataSourceUUID } from "./handleMetadataSourceUUID.jsx";
import {
  indexResourcesFromZipBlob,
  saveBlobAndGetID,
} from "../SkillArchiveUtilities.jsx";
const installSkill = async ({ metadata, sourceUUID, prebuiltZip }) => {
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
  const prebuiltZip2 =
    prebuiltZip && typeof prebuiltZip.arrayBuffer == "function"
      ? prebuiltZip
      : new Blob([prebuiltZip], {
          type: "application/zip",
        });
  const indexResourcesFromZipBlobResult =
    await indexResourcesFromZipBlob(prebuiltZip2);
  return handleMetadataSourceUUID({
    metadata,
    sourceUUID,
    localBlobID: await saveBlobAndGetID(prebuiltZip2),
    resourcesIndex: indexResourcesFromZipBlobResult,
  });
};
export { installSkill };
