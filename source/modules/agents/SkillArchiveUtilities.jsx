import { useLingui } from "@lingui/react";
import { UuidUtilitiesApi as UuidUtilitiesApiImport } from "../state/UuidUtilities.jsx";
import { uuidv4 } from "../state/UuidUtilities.jsx";
import BuiltInPluginCatalog from "../data/BuiltInPluginCatalog.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { InstalledPluginsHook } from "../plugins/InstalledPluginsHook.jsx";
import * as React from "react";
import { LocalState } from "../LocalState.jsx";
import { useMcpConnector } from "../plugins/McpConnectorProvider.jsx";
import { saveBlob } from "../ChatStorage.jsx";
import { loadJSZip } from "../ChatUtilities.jsx";
import { ChatUtilitiesSection1 as ChatUtilitiesSection1Import } from "../ChatUtilities.jsx";
import {
  getMimeTypeForPath,
  parseSkillFrontmatter,
  validateSkillFrontmatter,
  buildSkillCatalogueEntry,
  isSkillPlugin,
} from "../ChatUtilities.jsx";
import "js-cookie";
import "@lingui/core";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { getProviderTools, mapServerPlugins } from "../ChatUtilities.jsx";
import { ToolboxSection6 as ToolboxSection6Import } from "../Toolbox.jsx";
import { UserMcpConnectionsHook } from "../plugins/UserMcpConnectionsHook.jsx";
var UuidUtilitiesApi = UuidUtilitiesApiImport;
var ChatUtilitiesSection1 = ChatUtilitiesSection1Import;
let indexResourcesFromZipBlob = async (value) => {
  if (!value || typeof value.arrayBuffer != "function")
    throw Error("indexResourcesFromZipBlob: expected a Blob.");
  let jSZip = await loadJSZip(),
    items = await jSZip.loadAsync(await value.arrayBuffer()),
    items2 = [];
  items.forEach((item, index) => {
    index.dir ||
      items2.push({
        relPath: item,
        entry: index,
      });
  });
  let items3 = await Promise.all(
    items2.map(async ({ relPath, entry }) => {
      let value2 = await entry.async("uint8array");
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
let readSkillZip = async (value) => {
  let items;
  if (!value || typeof value.arrayBuffer != "function")
    throw Error("Please select a .zip file.");
  let jSZip = await loadJSZip();
  try {
    items = await jSZip.loadAsync(await value.arrayBuffer());
  } catch (error) {
    throw Error("Could not open the zip file: " + (error?.message || error));
  }
  let items2 = [];
  items.forEach((item, index) => {
    index.dir || item.startsWith("__MACOSX/") || items2.push(item);
  });
  if (items2.length === 0) throw Error("The zip file appears to be empty.");
  return {
    inputZip: items,
    allPaths: items2,
  };
};
import "./SkillArchiveUtilitiesParts/handleInputZipAllPaths.jsx";
let readSkillManifest = async (value) => {
  let value2 = value.file("manifest.json");
  if (!value2) return new Map();
  try {
    let parsed = JSON.parse(await value2.async("string"));
    if (!Array.isArray(parsed?.skills)) return new Map();
    return new Map(
      parsed.skills
        .filter((skill) => skill?.name && typeof skill.sourceURL == "string")
        .map((item) => [item.name, item.sourceURL]),
    );
  } catch (error) {
    console.warn(
      "Skill bundle manifest.json is unreadable:",
      error?.message || error,
    );
    return new Map();
  }
};
let applyManifestOverrides = (value, value2) => {
  let name = value?.catalogueEntry?.skill?.name,
    value3 = name ? value2.get(name) : null;
  return value3
    ? {
        ...value,
        catalogueEntry: {
          ...value.catalogueEntry,
          skill: {
            ...value.catalogueEntry.skill,
            sourceURL: value3,
          },
        },
      }
    : value;
};
let handleFile = async ({ file }) => {
  if (!file || typeof file.text != "function")
    throw Error("Please select a SKILL.md file.");
  let text = await file.text(),
    { frontmatter, body } = parseSkillFrontmatter(text),
    validateSkillFrontmatterResult = validateSkillFrontmatter(frontmatter);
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
import { handleFile2 } from "./SkillArchiveUtilitiesParts/handleFile2.jsx";
var ChatUtilitiesApi = ChatUtilitiesApiImport;
let SIGN_IN_REQUIRED_CODE = "sign_in_required";
let readResponseUserMessage = async (value, value2) => {
  let value3 = await value.json().catch(() => ({}));
  return value3?.userMessage || value2;
};
import { handleUrls } from "./SkillArchiveUtilitiesParts/handleUrls.jsx";
let saveBlobAndGetID = async (value) => {
  let uuidv4Result = uuidv4();
  await saveBlob({
    id: uuidv4Result,
    blob: value,
  });
  return uuidv4Result;
};
import "./SkillArchiveUtilitiesParts/handleMetadataSourceUUID.jsx";
import { handleMetadataSourceUUID2 } from "./SkillArchiveUtilitiesParts/handleMetadataSourceUUID2.jsx";
import { handleItems } from "./SkillArchiveUtilitiesParts/handleItems.jsx";
var ToolboxSection6 = ToolboxSection6Import;
let useEnabledPluginsMap = LocalState("useEnabledPluginsMap");
let useUserPluginSettings = LocalState("useUserPluginSettings");
let useActivatePlugins = LocalState("useActivatePlugins");
let items4 = [];
let options = {
  generate_image_grok: {
    id: "gNrJ_W",
  },
  image_generation_via_dalle_3: {
    id: "yrif2s",
  },
  get_web_search_results: {
    id: "Il86MG",
  },
};
const SkillArchiveUtilities = ({ preloadedInstalledPlugins = null } = {}) => {
  let { i18n } = useLingui(),
    chatRuntimeContext = useChatRuntimeContext(),
    isMissing = !!chatRuntimeContext?.serverHostConfig?.managed,
    [value] = UserMcpConnectionsHook(),
    [enabledPluginsMap, setEnabledPluginsMap] = useEnabledPluginsMap({}),
    [value2, callback, value3] = InstalledPluginsHook(
      preloadedInstalledPlugins,
    ),
    [activatePlugins, setActivatePlugins] = useActivatePlugins(true),
    [userPluginSettings, setUserPluginSettings] = useUserPluginSettings({}),
    { mcpAsPlugins } = useMcpConnector(),
    enabledProviderTools =
      chatRuntimeContext?.serverHostConfig?.managed &&
      !chatRuntimeContext?.serverHostConfig?.allowUserAPIKey
        ? Array.isArray(
            chatRuntimeContext?.serverHostConfig?.metadata
              ?.enabledProviderTools,
          )
          ? chatRuntimeContext.serverHostConfig.metadata.enabledProviderTools
          : items4
        : null,
    items = React.useMemo(
      () =>
        (chatRuntimeContext?.serverHostConfig.managed &&
          chatRuntimeContext?.serverHostConfig?.plugins) ||
        [],
      [chatRuntimeContext?.serverHostConfig],
    ),
    items2 = React.useMemo(
      () =>
        [
          ...(enabledProviderTools === null
            ? getProviderTools()
            : getProviderTools().filter((item) =>
                enabledProviderTools.includes(item.providerToolID),
              )),
          ...mapServerPlugins(value),
          ...(mcpAsPlugins || []),
          ...items,
          ...(!isMissing ? [ToolboxSection6.f] : []),
          ...(value2 || []),
        ].map((item) => {
          let option = options[item.id],
            value4 = option ? i18n._(option) : undefined;
          if (isSkillPlugin(item))
            return {
              ...item,
              deprecatedMessage: value4,
            };
          let found = BuiltInPluginCatalog.find(
            (item2) =>
              item2.uuid === item.sourceUUID || item2.uuid === item.uuid,
          );
          return found
            ? {
                ...item,
                ...found,
                uuid: item.uuid,
                sourceUUID: item.sourceUUID,
                createdAt: item.createdAt,
                deprecatedMessage: value4,
              }
            : {
                ...item,
                deprecatedMessage: value4,
              };
        }),
      [
        value2,
        items,
        mcpAsPlugins,
        value,
        enabledProviderTools,
        isMissing,
        i18n,
      ],
    );
  return {
    readyToUsePlugins: React.useMemo(
      () =>
        Object.keys(enabledPluginsMap)
          .filter((item) => enabledPluginsMap[item]?.enabled)
          .filter(Boolean)
          .map((item) => items2.find((item2) => item2.id === item))
          .filter(Boolean),
      [enabledPluginsMap, items2],
    ),
    allPlugins: items2,
    chatPlugins: items,
    enabledPluginsMap,
    setEnabledPluginsMap,
    userPluginSettings,
    activatePlugins,
    setActivatePlugins,
    pluginsLoaded: value3,
    installBuiltInPlugins: async (value4) => {
      let filtered = BuiltInPluginCatalog.filter((item) =>
          value4.includes(item.uuid),
        ),
        filtered2 = filtered.filter((item) => isSkillPlugin(item));
      for (let item of filtered2)
        if (!item.skill?.sourceURL)
          throw Error(
            `Built-in skill "${item.title || item.uuid}" has no sourceURL.`,
          );
      let mapped = filtered2.map((item) => ({
          sourceURL: item.skill.sourceURL,
          sourceUUID: item.uuid,
        })),
        handleItemsResult =
          mapped.length > 0
            ? await handleItems({
                items: mapped,
              })
            : [],
        map = new Map(
          filtered2.map((item, index) => [item.uuid, handleItemsResult[index]]),
        ),
        mapped2 = filtered.map((item) =>
          isSkillPlugin(item)
            ? map.get(item.uuid)
            : {
                ...item,
                uuid: uuidv4(),
                sourceUUID: item.uuid,
                createdAt: new Date(),
              },
        );
      callback((items3) => {
        let value5 = items3.flatMap((item) =>
          [item.uuid, item.sourceUUID].filter(Boolean),
        );
        return [
          ...items3,
          ...mapped2.filter((item) => !value5.includes(item.sourceUUID)),
        ];
      });
      return mapped2;
    },
  };
};
export {
  ChatUtilitiesSection1,
  readSkillZip,
  readSkillManifest,
  applyManifestOverrides,
  ChatUtilitiesApi,
  SIGN_IN_REQUIRED_CODE as k,
  readResponseUserMessage,
  UuidUtilitiesApi,
  indexResourcesFromZipBlob,
  saveBlobAndGetID,
};
export { handleFile2, handleFile };
export { SIGN_IN_REQUIRED_CODE, handleUrls };
export { handleMetadataSourceUUID2 };
export { SkillArchiveUtilities };
