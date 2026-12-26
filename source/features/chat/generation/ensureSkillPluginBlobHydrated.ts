import type { Plugin } from "../../../shared/types";
import {
  skillPluginNeedsBlobHydration,
  hydrateSkillPluginBlob,
  inflightHydrations,
  persistHydratedBlobID,
} from "./modelResponseHelpers.ts";
import { captureException } from "@sentry/browser";

export const ensureSkillPluginBlobHydrated = async (skillPlugin: Plugin) => {
  if (!(await skillPluginNeedsBlobHydration(skillPlugin))) return skillPlugin;
  if (!skillPlugin?.uuid) return hydrateSkillPluginBlob(skillPlugin);
  const inflightHydration = inflightHydrations.get(skillPlugin.uuid);
  if (inflightHydration) return inflightHydration;
  const hydration = (async () => {
    try {
      const hydratedPlugin = await hydrateSkillPluginBlob(skillPlugin);
      const localBlobID = hydratedPlugin?.skill?.localBlobID;
      if (localBlobID && localBlobID !== skillPlugin?.skill?.localBlobID) {
        await persistHydratedBlobID({
          pluginUUID: skillPlugin.uuid,
          localBlobID,
        });
      }
      return hydratedPlugin;
    } catch (error) {
      console.error("Skill blob hydration failed", skillPlugin?.uuid, error);
      captureException(error, {
        extra: {
          source: "skill-blob-hydration",
          pluginUUID: skillPlugin?.uuid,
          skillName: skillPlugin?.skill?.name,
        },
      });
      return skillPlugin;
    }
  })().finally(() => {
    inflightHydrations.delete(skillPlugin.uuid);
  });
  inflightHydrations.set(skillPlugin.uuid, hydration);
  return hydration;
};
