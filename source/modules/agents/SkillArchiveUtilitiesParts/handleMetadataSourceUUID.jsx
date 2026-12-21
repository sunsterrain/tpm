import { UuidUtilitiesApi } from "../SkillArchiveUtilities.jsx";
export const handleMetadataSourceUUID = ({
  metadata,
  sourceUUID,
  localBlobID,
  resourcesIndex
}) => {
  let o = (0, UuidUtilitiesApi.f)();
  return {
    ...metadata,
    id: o,
    uuid: o,
    ...(sourceUUID ? {
      sourceUUID
    } : {}),
    createdAt: new Date(),
    skill: {
      ...(metadata?.skill || {}),
      resourcesIndex,
      ...(localBlobID ? {
        localBlobID
      } : {})
    }
  };
};
