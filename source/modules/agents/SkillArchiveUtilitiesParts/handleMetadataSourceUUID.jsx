import "../SkillArchiveUtilities.jsx";
import { uuidv4 } from "../../state/UuidUtilities.jsx";
export const handleMetadataSourceUUID = ({
  metadata,
  sourceUUID,
  localBlobID,
  resourcesIndex,
}) => {
  let uuidv4Result = uuidv4();
  return {
    ...metadata,
    id: uuidv4Result,
    uuid: uuidv4Result,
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
