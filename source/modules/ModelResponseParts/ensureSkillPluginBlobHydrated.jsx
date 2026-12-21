import {
  skillPluginNeedsBlobHydration,
  hydrateSkillPluginBlob,
  inflightHydrations,
  persistHydratedBlobID,
} from "../ModelResponse.jsx";
import { captureException } from "@sentry/browser";
export const ensureSkillPluginBlobHydrated = async (o) => {
  if (!(await skillPluginNeedsBlobHydration(o))) return o;
  if (!o?.uuid) return hydrateSkillPluginBlob(o);
  let s = inflightHydrations.get(o.uuid);
  if (s) return s;
  let l = (async () => {
    try {
      let s = await hydrateSkillPluginBlob(o),
        l = s?.skill?.localBlobID;
      l &&
        l !== o?.skill?.localBlobID &&
        (await persistHydratedBlobID({
          pluginUUID: o.uuid,
          localBlobID: l,
        }));
      return s;
    } catch (error2) {
      console.error("Skill blob hydration failed", o?.uuid, error2);
      captureException(error2, {
        extra: {
          source: "skill-blob-hydration",
          pluginUUID: o?.uuid,
          skillName: o?.skill?.name,
        },
      });
      return o;
    }
  })().finally(() => {
    inflightHydrations.delete(o.uuid);
  });
  inflightHydrations.set(o.uuid, l);
  return l;
};
