import { useLingui } from "@lingui/react";
import { v4 as uuidv4 } from "uuid";
import BuiltInPluginCatalog from "../plugins/catalog/BuiltInPluginCatalog.ts";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { useInstalledPlugins } from "../plugins/useInstalledPlugins.ts";
import { useMemo } from "react";
import { useMcpConnector } from "../plugins/McpConnectorProvider.tsx";
import { parseSkillFrontmatter, validateSkillFrontmatter } from "./skillBundles.ts";
import { buildSkillCatalogueEntry, isSkillPlugin } from "./skills.ts";
import { mapServerPlugins } from "../plugins/pluginDefinitions.ts";
import { getProviderTools } from "../providers/providerTools.ts";
import { TOOLBOX_PLUGIN } from "../plugins/Toolbox.ts";
import { useUserMcpConnections } from "../plugins/useUserMcpConnections.ts";
import { updateSkillsFromSource } from "./updateSkillsFromSource.ts";
import {
  useEnabledPluginsMap,
  useActivatePlugins,
  useUserPluginSettings,
} from "../plugins/pluginPreferences.ts";

export const readSkillMarkdownFile = async ({ file }: { file: File }) => {
  if (!file || typeof file.text != "function") throw Error("Please select a SKILL.md file.");
  const skillMarkdown = await file.text();
  const { frontmatter, body } = parseSkillFrontmatter(skillMarkdown);
  const frontmatterCheck = validateSkillFrontmatter(frontmatter);
  if (!frontmatterCheck.ok)
    throw Error(`SKILL.md is invalid: ${frontmatterCheck.errors.join(" ")}`);
  return {
    catalogueEntry: buildSkillCatalogueEntry({
      frontmatter,
      body,
      resourcesIndex: [],
    }),
    repackagedBlob: null,
  };
};

const noPlugins: any[] = [];
const BUILT_IN_PLUGIN_TITLES: Record<string, any> = {
  generate_image_grok: {
    id: "\nThis plugin is no longer available in the TypingMind plugin catalogue.\n\nWe recommend switching to the GPT Image Editor plugin for image generation and editing.\n    ",
  },
  image_generation_via_dalle_3: {
    id: "\nThis plugin uses the DALL-E 3 model, which is deprecated by OpenAI.\n\nWe recommend switching to the GPT Image Editor plugin for image generation and editing.\n\n[Learn more about OpenAI's DALL-E model deprecation](https://developers.openai.com/api/docs/deprecations#2025-11-14-dalle-model-snapshots)\n    ",
  },
  get_web_search_results: {
    id: "\nThis plugin is being deprecated. Google's Programmable Search Engine will stop working on January 1, 2027.\n\nWe recommend switching to:\n\n• The default Web Browser tool from your model provider\n• The Perplexity Search plugin\n\n[Learn more about this change](https://programmablesearchengine.googleblog.com/2026/01/updates-to-our-web-search-products.html)\n    ",
  },
};

export const useAvailablePlugins = ({
  preloadedInstalledPlugins = null,
}: { preloadedInstalledPlugins?: any[] | null } = {}) => {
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
      ? Array.isArray(chatRuntimeContext?.serverHostConfig?.metadata?.enabledProviderTools)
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
        const matchingBuiltInPlugin = BuiltInPluginCatalog.find(
          (builtInPlugin) =>
            builtInPlugin.uuid === item.sourceUUID || builtInPlugin.uuid === item.uuid,
        );
        return matchingBuiltInPlugin
          ? {
              ...item,
              ...matchingBuiltInPlugin,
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
    installBuiltInPlugins: async (pluginUUIDs: string[]) => {
      const selectedPlugins = BuiltInPluginCatalog.filter((item) =>
        pluginUUIDs.includes(item.uuid),
      );
      const selectedSkills = selectedPlugins.filter((item) => isSkillPlugin(item));
      for (const item of selectedSkills) {
        if (!item.skill?.sourceURL)
          throw Error(`Built-in skill "${item.title || item.uuid}" has no sourceURL.`);
      }
      const skillSources = selectedSkills.map((item) => ({
        sourceURL: item.skill!.sourceURL,
        sourceUUID: item.uuid,
      }));
      const handleItemsResult =
        skillSources.length > 0
          ? await updateSkillsFromSource({
              items: skillSources,
            })
          : [];
      const resultsByUUID = new Map(
        selectedSkills.map((item, index) => [item.uuid, handleItemsResult[index]]),
      );
      const installedEntries = selectedPlugins.map((item) =>
        isSkillPlugin(item)
          ? resultsByUUID.get(item.uuid)
          : {
              ...item,
              uuid: uuidv4(),
              sourceUUID: item.uuid,
              createdAt: new Date(),
            },
      );
      setInstalledPlugins((previousInstalledPlugins) => {
        const installedPluginUUIDs = previousInstalledPlugins.flatMap(
          (previousInstalledPlugin: any) =>
            [previousInstalledPlugin.uuid, previousInstalledPlugin.sourceUUID].filter(Boolean),
        );
        return [
          ...previousInstalledPlugins,
          ...installedEntries.filter((item) => !installedPluginUUIDs.includes(item!.sourceUUID)),
        ];
      });
      return installedEntries;
    },
  };
};
