import { v4 as uuidv4 } from "uuid";

export const createSkillPlugin = ({
  metadata,
  sourceUUID,
  localBlobID,
  resourcesIndex,
}: {
  metadata: Record<string, any>;
  sourceUUID: string;
  localBlobID: string | undefined;
  resourcesIndex: { path: any; mimeType: string; size: number }[];
}) => {
  const pluginUUID = uuidv4();
  return {
    ...metadata,
    id: pluginUUID,
    uuid: pluginUUID,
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
