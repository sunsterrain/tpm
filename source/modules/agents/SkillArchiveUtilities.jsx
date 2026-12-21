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
let indexResourcesFromZipBlob = async (e) => {
  if (!e || "function" != typeof e.arrayBuffer)
    throw Error("indexResourcesFromZipBlob: expected a Blob.");
  let t = await loadJSZip(),
    r = await t.loadAsync(await e.arrayBuffer()),
    n = [];
  r.forEach((e, t) => {
    t.dir ||
      n.push({
        relPath: e,
        entry: t,
      });
  });
  let l = await Promise.all(
    n.map(async ({ relPath, entry }) => {
      let r = await entry.async("uint8array");
      return {
        path: relPath,
        mimeType: getMimeTypeForPath(relPath),
        size: r.byteLength,
      };
    }),
  );
  l.sort((e, t) => e.path.localeCompare(t.path));
  return l;
};
let readSkillZip = async (e) => {
  let t;
  if (!e || "function" != typeof e.arrayBuffer)
    throw Error("Please select a .zip file.");
  let r = await loadJSZip();
  try {
    t = await r.loadAsync(await e.arrayBuffer());
  } catch (error) {
    throw Error("Could not open the zip file: " + (error?.message || error));
  }
  let n = [];
  t.forEach((e, t) => {
    t.dir || e.startsWith("__MACOSX/") || n.push(e);
  });
  if (0 === n.length) throw Error("The zip file appears to be empty.");
  return {
    inputZip: t,
    allPaths: n,
  };
};
import "./SkillArchiveUtilitiesParts/handleInputZipAllPaths.jsx";
let readSkillManifest = async (e) => {
  let t = e.file("manifest.json");
  if (!t) return new Map();
  try {
    let e = JSON.parse(await t.async("string"));
    if (!Array.isArray(e?.skills)) return new Map();
    return new Map(
      e.skills
        .filter((e) => e?.name && "string" == typeof e.sourceURL)
        .map((e) => [e.name, e.sourceURL]),
    );
  } catch (error) {
    console.warn(
      "Skill bundle manifest.json is unreadable:",
      error?.message || error,
    );
    return new Map();
  }
};
let applyManifestOverrides = (e, t) => {
  let r = e?.catalogueEntry?.skill?.name,
    n = r ? t.get(r) : null;
  return n
    ? {
        ...e,
        catalogueEntry: {
          ...e.catalogueEntry,
          skill: {
            ...e.catalogueEntry.skill,
            sourceURL: n,
          },
        },
      }
    : e;
};
let handleFile = async ({ file }) => {
  if (!file || "function" != typeof file.text)
    throw Error("Please select a SKILL.md file.");
  let t = await file.text(),
    { frontmatter, body } = parseSkillFrontmatter(t),
    l = validateSkillFrontmatter(frontmatter);
  if (!l.ok) throw Error(`SKILL.md is invalid: ${l.errors.join(" ")}`);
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
let readResponseUserMessage = async (e, t) => {
  let r = await e.json().catch(() => ({}));
  return r?.userMessage || t;
};
import { handleUrls } from "./SkillArchiveUtilitiesParts/handleUrls.jsx";
let saveBlobAndGetID = async (e) => {
  let t = uuidv4();
  await saveBlob({
    id: t,
    blob: e,
  });
  return t;
};
import "./SkillArchiveUtilitiesParts/handleMetadataSourceUUID.jsx";
import { handleMetadataSourceUUID2 } from "./SkillArchiveUtilitiesParts/handleMetadataSourceUUID2.jsx";
import { handleItems } from "./SkillArchiveUtilitiesParts/handleItems.jsx";
var ToolboxSection6 = ToolboxSection6Import;
let useEnabledPluginsMap = LocalState("useEnabledPluginsMap");
let useUserPluginSettings = LocalState("useUserPluginSettings");
let useActivatePlugins = LocalState("useActivatePlugins");
let M = [];
let I = {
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
    u = useChatRuntimeContext(),
    d = !!u?.serverHostConfig?.managed,
    [f] = UserMcpConnectionsHook(),
    [enabledPluginsMap, setEnabledPluginsMap] = useEnabledPluginsMap({}),
    [m, x, w] = InstalledPluginsHook(preloadedInstalledPlugins),
    [activatePlugins, setActivatePlugins] = useActivatePlugins(true),
    [userPluginSettings, setUserPluginSettings] = useUserPluginSettings({}),
    { mcpAsPlugins } = useMcpConnector(),
    C =
      u?.serverHostConfig?.managed && !u?.serverHostConfig?.allowUserAPIKey
        ? Array.isArray(u?.serverHostConfig?.metadata?.enabledProviderTools)
          ? u.serverHostConfig.metadata.enabledProviderTools
          : M
        : null,
    S = React.useMemo(
      () => (u?.serverHostConfig.managed && u?.serverHostConfig?.plugins) || [],
      [u?.serverHostConfig],
    ),
    L = React.useMemo(
      () =>
        [
          ...(null === C
            ? getProviderTools()
            : getProviderTools().filter((e) => C.includes(e.providerToolID))),
          ...mapServerPlugins(f),
          ...(mcpAsPlugins || []),
          ...S,
          ...(!d ? [ToolboxSection6.f] : []),
          ...(m || []),
        ].map((e) => {
          let t = I[e.id],
            r = t ? i18n._(t) : void 0;
          if (isSkillPlugin(e))
            return {
              ...e,
              deprecatedMessage: r,
            };
          let l = BuiltInPluginCatalog.find(
            (t) => t.uuid === e.sourceUUID || t.uuid === e.uuid,
          );
          return l
            ? {
                ...e,
                ...l,
                uuid: e.uuid,
                sourceUUID: e.sourceUUID,
                createdAt: e.createdAt,
                deprecatedMessage: r,
              }
            : {
                ...e,
                deprecatedMessage: r,
              };
        }),
      [m, S, mcpAsPlugins, f, C, d, i18n],
    );
  return {
    readyToUsePlugins: React.useMemo(
      () =>
        Object.keys(enabledPluginsMap)
          .filter((e) => enabledPluginsMap[e]?.enabled)
          .filter(Boolean)
          .map((e) => L.find((t) => t.id === e))
          .filter(Boolean),
      [enabledPluginsMap, L],
    ),
    allPlugins: L,
    chatPlugins: S,
    enabledPluginsMap,
    setEnabledPluginsMap,
    userPluginSettings,
    activatePlugins,
    setActivatePlugins,
    pluginsLoaded: w,
    installBuiltInPlugins: async (e) => {
      let t = BuiltInPluginCatalog.filter((t) => e.includes(t.uuid)),
        l = t.filter((e) => isSkillPlugin(e));
      for (let e of l)
        if (!e.skill?.sourceURL)
          throw Error(
            `Built-in skill "${e.title || e.uuid}" has no sourceURL.`,
          );
      let o = l.map((e) => ({
          sourceURL: e.skill.sourceURL,
          sourceUUID: e.uuid,
        })),
        i =
          o.length > 0
            ? await handleItems({
                items: o,
              })
            : [],
        s = new Map(l.map((e, t) => [e.uuid, i[t]])),
        a = t.map((e) =>
          isSkillPlugin(e)
            ? s.get(e.uuid)
            : {
                ...e,
                uuid: uuidv4(),
                sourceUUID: e.uuid,
                createdAt: new Date(),
              },
        );
      x((e) => {
        let t = e.flatMap((e) => [e.uuid, e.sourceUUID].filter(Boolean));
        return [...e, ...a.filter((e) => !t.includes(e.sourceUUID))];
      });
      return a;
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
