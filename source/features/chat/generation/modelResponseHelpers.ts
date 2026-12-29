import type { BlobSyncState } from "../../../shared/types";
import type { Plugin } from "../../../shared/types";
import { isSkillPlugin } from "../../agents/skills.ts";
import { getBlob, saveBlob } from "../../../services/storage/ChatStorage.ts";
import { getBlobPresignTokens } from "../../attachments/getBlobPresignTokens.ts";
import { fetchPresignedBlob } from "../../attachments/PresignedResourceFetch.ts";
import { v4 as uuidv4 } from "uuid";
import { getAppStorage } from "../../../services/storage/Storage.ts";

export const REDACTED_PLACEHOLDER = "[REDACTED]";
export const SENSITIVE_BODY_KEYS = ["client_secret", "clientSecret"];
export const redactBodyObject = (parsed: any) => {
  const result = {
    ...parsed,
  };
  for (const item of SENSITIVE_BODY_KEYS) {
    if (item in result) {
      result[item] = REDACTED_PLACEHOLDER;
    }
  }
  return result;
};

export function normalizeJSONValue(json: Record<string, any>, jsonKey: string) {
  if (json && typeof json.toJSON == "function") {
    json = json.toJSON(jsonKey);
  }
  if (json !== undefined && typeof json != "function" && typeof json != "symbol")
    return typeof json != "number" || Number.isFinite(json) ? json : null;
}

const INSTALLED_PLUGINS_STORAGE_KEY = "TM_useInstalledPlugins";
const PLUGINS_UPDATED_EVENT = "update-user-installed-plugins";
export const skillPluginNeedsBlobHydration = async (skillPlugin: Plugin) => {
  if (!isSkillPlugin(skillPlugin)) return false;
  const sync = skillPlugin?.skill?.sync;
  if (!sync?.url) return false;
  const localBlobID = skillPlugin.skill?.localBlobID;
  return !localBlobID || !(await getBlob(localBlobID));
};

const getFetchableSkillSyncUrl = async (
  sync: BlobSyncState | { url: string } | { url: string | undefined },
) => {
  if (!sync?.url) return sync?.url || null;
  try {
    if (new URL(sync.url).origin === window.location.origin) return sync.url;
    const blobPresignTokens = await getBlobPresignTokens([sync]);
    return blobPresignTokens?.[0]?.url || null;
  } catch (error) {
    console.error("Failed to resolve skill sync URL for fetch:", error);
    return null;
  }
};

export const hydrateSkillPluginBlob = async (skillPlugin: Plugin) => {
  if (!(await skillPluginNeedsBlobHydration(skillPlugin))) return skillPlugin;
  const fetchableSkillSyncUrl = await getFetchableSkillSyncUrl(skillPlugin.skill!.sync);
  if (!fetchableSkillSyncUrl) {
    console.warn("Skipping skill blob hydration: no fetchable URL", skillPlugin.uuid);
    return skillPlugin;
  }
  const presignedBlob = await fetchPresignedBlob(fetchableSkillSyncUrl);
  if (!presignedBlob?.size) {
    console.warn("Skipping skill blob hydration: empty download", skillPlugin.uuid);
    return skillPlugin;
  }
  const localBlobID = uuidv4();
  await saveBlob({
    id: localBlobID,
    blob: presignedBlob,
  });
  return {
    ...skillPlugin,
    skill: {
      ...skillPlugin.skill,
      localBlobID,
    },
  };
};

export const persistHydratedBlobID = async ({
  pluginUUID,
  localBlobID,
}: {
  pluginUUID: string;
  localBlobID: string;
}) => {
  const installedPlugins = (await getAppStorage().get(INSTALLED_PLUGINS_STORAGE_KEY)) || [];
  let hasChanged = false;
  const updatedPlugins = installedPlugins.map((item: any) => {
    if (item.uuid !== pluginUUID || item?.skill?.localBlobID === localBlobID) {
      return item;
    }
    hasChanged = true;
    return {
      ...item,
      skill: {
        ...item.skill,
        localBlobID,
      },
    };
  });
  if (hasChanged) {
    await getAppStorage().set(INSTALLED_PLUGINS_STORAGE_KEY, updatedPlugins);
    window.dispatchEvent(new Event(PLUGINS_UPDATED_EVENT));
  }
};

export const inflightHydrations = new Map<any, any>();
