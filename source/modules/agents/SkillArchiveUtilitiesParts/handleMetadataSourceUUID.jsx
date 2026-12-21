import "../SkillArchiveUtilities.jsx";
import { UuidUtilities_f2 } from "../../state/UuidUtilities.jsx";
export const handleMetadataSourceUUID = ({
  metadata,
  sourceUUID,
  localBlobID,
  resourcesIndex
}) => {
  let o = UuidUtilities_f2();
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
