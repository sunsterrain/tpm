import { createSkillPlugin } from "./createSkillPlugin.ts";
import { indexResourcesFromZipBlob, saveBlobAndGetID } from "./skillArchiveUtilitiesHelpers.ts";

export const installSkill = async ({
  metadata,
  sourceUUID,
  prebuiltZip,
}: {
  metadata: Record<string, any>;
  sourceUUID: string;
  prebuiltZip: any;
}) => {
  if (!metadata?.skill) throw Error("installSkill: missing metadata.");
  if (
    !Array.isArray(metadata?.skill?.resourcesIndex) ||
    !(metadata.skill.resourcesIndex.length > 0)
  )
    return createSkillPlugin({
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
  return createSkillPlugin({
    metadata,
    sourceUUID,
    localBlobID: await saveBlobAndGetID(zipBlob),
    resourcesIndex: resourceIndex,
  });
};
