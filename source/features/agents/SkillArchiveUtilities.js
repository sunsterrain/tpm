import { useLingui } from "@lingui/react";
import { v4 as uuidv4 } from "uuid";
import BuiltInPluginCatalog from "../plugins/catalog/BuiltInPluginCatalog.js";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useInstalledPlugins } from "../plugins/useInstalledPlugins.js";
import { useMemo } from "react";
import { useMcpConnector } from "../plugins/McpConnectorProvider.jsx";
import {
  parseSkillFrontmatter,
  validateSkillFrontmatter,
} from "./skillBundles.js";
import { buildSkillCatalogueEntry, isSkillPlugin } from "./skills.js";
import { mapServerPlugins } from "../plugins/pluginDefinitions.js";
import { getProviderTools } from "../providers/providerTools.js";
import { TOOLBOX_PLUGIN } from "../plugins/Toolbox.js";
import { useUserMcpConnections } from "../plugins/useUserMcpConnections.js";
import { updateSkillsFromSource } from "./updateSkillsFromSource.js";
import {
  useEnabledPluginsMap,
  useActivatePlugins,
  useUserPluginSettings,
} from "../plugins/pluginPreferences.js";

export const readSkillMarkdownFile = async ({ file }) => {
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

export const useAvailablePlugins = ({
  preloadedInstalledPlugins = null,
} = {}) => {
  const { i18n } = useLingui();
  const chatRuntimeContext = useChatRuntimeContext();
  const hasManaged = !!chatRuntimeContext?.serverHostConfig?.managed;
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
        ...(!hasManaged ? [TOOLBOX_PLUGIN] : []),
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
          (builtInPlugin) =>
            builtInPlugin.uuid === item.sourceUUID ||
            builtInPlugin.uuid === item.uuid,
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
      hasManaged,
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
    installBuiltInPlugins: async (pluginUUIDs) => {
      const filtered = BuiltInPluginCatalog.filter((item) =>
        pluginUUIDs.includes(item.uuid),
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
          ? await updateSkillsFromSource({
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
        const installedPluginUUIDs = previousInstalledPlugins.flatMap(
          (previousInstalledPlugin) =>
            [
              previousInstalledPlugin.uuid,
              previousInstalledPlugin.sourceUUID,
            ].filter(Boolean),
        );
        return [
          ...previousInstalledPlugins,
          ...mapped2.filter(
            (item) => !installedPluginUUIDs.includes(item.sourceUUID),
          ),
        ];
      });
      return mapped2;
    },
  };
};
