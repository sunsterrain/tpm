import "../SkillArchiveUtilities.jsx";
import { uuidv4 } from "../../state/UuidUtilities.jsx";
export const handleMetadataSourceUUID = ({
  metadata,
  sourceUUID,
  localBlobID,
  resourcesIndex,
}) => {
  let o = uuidv4();
  return {
    ...metadata,
    id: o,
    uuid: o,
    ...(sourceUUID
      ? {
          sourceUUID,
        }
      : {}),
    createdAt: new Date(),
    skill: {
      ...(metadata?.skill || {}),
      resourcesIndex,
      ...(localBlobID
        ? {
            localBlobID,
          }
        : {}),
    },
  };
};
