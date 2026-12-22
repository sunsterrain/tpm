import { useLingui } from "@lingui/react";
import { v4 as uuidv4 } from "uuid";
import BuiltInPluginCatalog from "../data/BuiltInPluginCatalog.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useInstalledPlugins } from "../plugins/InstalledPluginsHook.jsx";
import { useMemo } from "react";
import { createPersistedState } from "../LocalState.jsx";
import { useMcpConnector } from "../plugins/McpConnectorProvider.jsx";
import { saveBlob } from "../ChatStorage.jsx";
import {
  loadJSZip,
  getMimeTypeForPath,
  parseSkillFrontmatter,
  validateSkillFrontmatter,
  buildSkillCatalogueEntry,
  isSkillPlugin,
  getProviderTools,
  mapServerPlugins,
} from "../ChatUtilities.jsx";
import "@lingui/core";
import { TOOLBOX_PLUGIN } from "../Toolbox.jsx";
import { useUserMcpConnections } from "../plugins/UserMcpConnectionsHook.jsx";
const indexResourcesFromZipBlob = async (prebuiltZip) => {
  if (!prebuiltZip || typeof prebuiltZip.arrayBuffer != "function")
    throw Error("indexResourcesFromZipBlob: expected a Blob.");
  const jSZip = await loadJSZip();
  const items = await jSZip.loadAsync(await prebuiltZip.arrayBuffer());
  const items2 = [];
  items.forEach((item, index) => {
    if (!index.dir) {
      items2.push({
        relPath: item,
        entry: index,
      });
    }
  });
  const items3 = await Promise.all(
    items2.map(async ({ relPath, entry }) => {
      const value2 = await entry.async("uint8array");
      return {
        path: relPath,
        mimeType: getMimeTypeForPath(relPath),
        size: value2.byteLength,
      };
    }),
  );
  items3.sort((left, right) => left.path.localeCompare(right.path));
  return items3;
};
const readSkillZip = async (file) => {
  let inputZip;
  if (!file || typeof file.arrayBuffer != "function")
    throw Error("Please select a .zip file.");
  const jSZip = await loadJSZip();
  try {
    inputZip = await jSZip.loadAsync(await file.arrayBuffer());
  } catch (error) {
    throw Error("Could not open the zip file: " + (error?.message || error));
  }
  const allPaths = [];
  inputZip.forEach((item, index) => {
    if (!(index.dir || item.startsWith("__MACOSX/"))) {
      allPaths.push(item);
    }
  });
  if (allPaths.length === 0) throw Error("The zip file appears to be empty.");
  return {
    inputZip,
    allPaths,
  };
};
import "./SkillArchiveUtilitiesParts/handleInputZipAllPaths.jsx";
const readSkillManifest = async (inputZip) => {
  const value2 = inputZip.file("manifest.json");
  if (!value2) return new Map();
  try {
    const parsed = JSON.parse(await value2.async("string"));
    if (!Array.isArray(parsed?.skills)) return new Map();
    return new Map(
      parsed.skills
        .filter((skill) => skill?.name && typeof skill.sourceURL == "string")
        .map((skill) => [skill.name, skill.sourceURL]),
    );
  } catch (error) {
    console.warn(
      "Skill bundle manifest.json is unreadable:",
      error?.message || error,
    );
    return new Map();
  }
};
const applyManifestOverrides = (preview, skillManifest) => {
  const name = preview?.catalogueEntry?.skill?.name;
  const sourceURL = name ? skillManifest.get(name) : null;
  return sourceURL
    ? {
        ...preview,
        catalogueEntry: {
          ...preview.catalogueEntry,
          skill: {
            ...preview.catalogueEntry.skill,
            sourceURL,
          },
        },
      }
    : preview;
};
const readSkillMarkdownFile = async ({ file }) => {
  if (!file || typeof file.text != "function")
    throw Error("Please select a SKILL.md file.");
  const text = await file.text();
  const { frontmatter, body } = parseSkillFrontmatter(text);
  const validateSkillFrontmatterResult = validateSkillFrontmatter(frontmatter);
  if (!validateSkillFrontmatterResult.ok)
    throw Error(
      `SKILL.md is invalid: ${validateSkillFrontmatterResult.errors.join(" ")}`,
    );
  return {
    catalogueEntry: buildSkillCatalogueEntry({
      frontmatter,
      body,
      resourcesIndex: [],
    }),
    repackagedBlob: null,
  };
};
import { readSkillArchive } from "./SkillArchiveUtilitiesParts/readSkillArchive.jsx";
const SIGN_IN_REQUIRED_CODE = "sign_in_required";
const readResponseUserMessage = async (fetchResult, value2) => {
  const responseData = await fetchResult.json().catch(() => ({}));
  return responseData?.userMessage || value2;
};
import { fetchSkillsFromGithub } from "./SkillArchiveUtilitiesParts/handleUrls.jsx";
const saveBlobAndGetID = async (blob) => {
  const uuidv4Result = uuidv4();
  await saveBlob({
    id: uuidv4Result,
    blob,
  });
  return uuidv4Result;
};
import "./SkillArchiveUtilitiesParts/handleMetadataSourceUUID.jsx";
import { installSkill } from "./SkillArchiveUtilitiesParts/installSkill.jsx";
import { handleItems } from "./SkillArchiveUtilitiesParts/handleItems.jsx";
const useEnabledPluginsMap = createPersistedState("useEnabledPluginsMap");
const useUserPluginSettings = createPersistedState("useUserPluginSettings");
const useActivatePlugins = createPersistedState("useActivatePlugins");
const noPlugins = [];
const BUILT_IN_PLUGIN_TITLES = {
  generate_image_grok: {
    id: "gNrJ_W" /* This plugin is no longer available in the TypingMind plugin catalogue. We recommend switch... */,
  },
  image_generation_via_dalle_3: {
    id: "yrif2s" /* This plugin uses the DALL-E 3 model, which is deprecated by OpenAI. We recommend switching... */,
  },
  get_web_search_results: {
    id: "Il86MG" /* This plugin is being deprecated. Google's Programmable Search Engine will stop working on... */,
  },
};
const useAvailablePlugins = ({ preloadedInstalledPlugins = null } = {}) => {
  const { i18n } = useLingui();
  const chatRuntimeContext = useChatRuntimeContext();
  const isMissing = !!chatRuntimeContext?.serverHostConfig?.managed;
  const [userMcpConnections] = useUserMcpConnections();
  const [enabledPluginsMap, setEnabledPluginsMap] = useEnabledPluginsMap({});
  const [installedPlugins, setInstalledPlugins, pluginsLoaded] =
    useInstalledPlugins(preloadedInstalledPlugins);
  const [activatePlugins, setActivatePlugins] = useActivatePlugins(true);
  const [userPluginSettings, setUserPluginSettings] = useUserPluginSettings({});
  const { mcpAsPlugins } = useMcpConnector();
  const enabledProviderTools =
    chatRuntimeContext?.serverHostConfig?.managed &&
    !chatRuntimeContext?.serverHostConfig?.allowUserAPIKey
      ? Array.isArray(
          chatRuntimeContext?.serverHostConfig?.metadata?.enabledProviderTools,
        )
        ? chatRuntimeContext.serverHostConfig.metadata.enabledProviderTools
        : noPlugins
      : null;
  const chatPlugins = useMemo(
    () =>
      (chatRuntimeContext?.serverHostConfig.managed &&
        chatRuntimeContext?.serverHostConfig?.plugins) ||
      [],
    [chatRuntimeContext?.serverHostConfig],
  );
  const allPlugins = useMemo(
    () =>
      [
        ...(enabledProviderTools === null
          ? getProviderTools()
          : getProviderTools().filter((providerTool) =>
              enabledProviderTools.includes(providerTool.providerToolID),
            )),
        ...mapServerPlugins(userMcpConnections),
        ...(mcpAsPlugins || []),
        ...chatPlugins,
        ...(!isMissing ? [TOOLBOX_PLUGIN] : []),
        ...(installedPlugins || []),
      ].map((item) => {
        const option = BUILT_IN_PLUGIN_TITLES[item.id];
        const deprecatedMessage = option ? i18n._(option) : undefined;
        if (isSkillPlugin(item))
          return {
            ...item,
            deprecatedMessage,
          };
        const found = BuiltInPluginCatalog.find(
          (item2) => item2.uuid === item.sourceUUID || item2.uuid === item.uuid,
        );
        return found
          ? {
              ...item,
              ...found,
              uuid: item.uuid,
              sourceUUID: item.sourceUUID,
              createdAt: item.createdAt,
              deprecatedMessage,
            }
          : {
              ...item,
              deprecatedMessage,
            };
      }),
    [
      installedPlugins,
      chatPlugins,
      mcpAsPlugins,
      userMcpConnections,
      enabledProviderTools,
      isMissing,
      i18n,
    ],
  );
  return {
    readyToUsePlugins: useMemo(
      () =>
        Object.keys(enabledPluginsMap)
          .filter((pluginKey) => enabledPluginsMap[pluginKey]?.enabled)
          .filter(Boolean)
          .map((item) => allPlugins.find((plugin) => plugin.id === item))
          .filter(Boolean),
      [enabledPluginsMap, allPlugins],
    ),
    allPlugins,
    chatPlugins,
    enabledPluginsMap,
    setEnabledPluginsMap,
    userPluginSettings,
    activatePlugins,
    setActivatePlugins,
    pluginsLoaded,
    installBuiltInPlugins: async (value4) => {
      const filtered = BuiltInPluginCatalog.filter((item) =>
        value4.includes(item.uuid),
      );
      const filtered2 = filtered.filter((item) => isSkillPlugin(item));
      for (const item of filtered2) {
        if (!item.skill?.sourceURL)
          throw Error(
            `Built-in skill "${item.title || item.uuid}" has no sourceURL.`,
          );
      }
      const mapped = filtered2.map((item) => ({
        sourceURL: item.skill.sourceURL,
        sourceUUID: item.uuid,
      }));
      const handleItemsResult =
        mapped.length > 0
          ? await handleItems({
              items: mapped,
            })
          : [];
      const map = new Map(
        filtered2.map((item, index) => [item.uuid, handleItemsResult[index]]),
      );
      const mapped2 = filtered.map((item) =>
        isSkillPlugin(item)
          ? map.get(item.uuid)
          : {
              ...item,
              uuid: uuidv4(),
              sourceUUID: item.uuid,
              createdAt: new Date(),
            },
      );
      setInstalledPlugins((previousInstalledPlugins) => {
        const value5 = previousInstalledPlugins.flatMap(
          (previousInstalledPlugin) =>
            [
              previousInstalledPlugin.uuid,
              previousInstalledPlugin.sourceUUID,
            ].filter(Boolean),
        );
        return [
          ...previousInstalledPlugins,
          ...mapped2.filter((item) => !value5.includes(item.sourceUUID)),
        ];
      });
      return mapped2;
    },
  };
};
export {
  readSkillZip,
  readSkillManifest,
  applyManifestOverrides,
  SIGN_IN_REQUIRED_CODE as k,
  readResponseUserMessage,
  indexResourcesFromZipBlob,
  saveBlobAndGetID,
};
export { readSkillArchive as handleFile2, readSkillMarkdownFile };
export { SIGN_IN_REQUIRED_CODE, fetchSkillsFromGithub as handleUrls };
export { installSkill as handleMetadataSourceUUID2 };
export { useAvailablePlugins };
