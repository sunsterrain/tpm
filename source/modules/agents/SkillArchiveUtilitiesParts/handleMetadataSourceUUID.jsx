import "../SkillArchiveUtilities.jsx";
import { v4 as uuidv4 } from "uuid";
export const handleMetadataSourceUUID = ({
  metadata,
  sourceUUID,
  localBlobID,
  resourcesIndex,
}) => {
  const uuidv4Result = uuidv4();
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
