import {
  skillPluginNeedsBlobHydration,
  hydrateSkillPluginBlob,
  inflightHydrations,
  persistHydratedBlobID,
} from "../ModelResponse.jsx";
import { captureException } from "@sentry/browser";
export const ensureSkillPluginBlobHydrated = async (value) => {
  if (!(await skillPluginNeedsBlobHydration(value))) return value;
  if (!value?.uuid) return hydrateSkillPluginBlob(value);
  let value2 = inflightHydrations.get(value.uuid);
  if (value2) return value2;
  let value3 = (async () => {
    try {
      let hydrateSkillPluginBlobResult = await hydrateSkillPluginBlob(value),
        localBlobID = hydrateSkillPluginBlobResult?.skill?.localBlobID;
      localBlobID &&
        localBlobID !== value?.skill?.localBlobID &&
        (await persistHydratedBlobID({
          pluginUUID: value.uuid,
          localBlobID: localBlobID,
        }));
      return hydrateSkillPluginBlobResult;
    } catch (error2) {
      console.error("Skill blob hydration failed", value?.uuid, error2);
      captureException(error2, {
        extra: {
          source: "skill-blob-hydration",
          pluginUUID: value?.uuid,
          skillName: value?.skill?.name,
        },
      });
      return value;
    }
  })().finally(() => {
    inflightHydrations.delete(value.uuid);
  });
  inflightHydrations.set(value.uuid, value3);
  return value3;
};
