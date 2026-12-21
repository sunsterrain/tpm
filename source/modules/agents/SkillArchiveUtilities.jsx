import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import { UuidUtilitiesApi as UuidUtilitiesApiImport } from "../state/UuidUtilities.jsx";
import { BuiltInPluginCatalogApi as BuiltInPluginCatalogApiImport } from "../data/BuiltInPluginCatalog.jsx";
import { ChatRuntimeContextApi as ChatRuntimeContextApiImport } from "../chat/ChatRuntimeContext.jsx";
import { InstalledPluginsHookApi as InstalledPluginsHookApiImport } from "../plugins/InstalledPluginsHook.jsx";
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { LocalStateApi as LocalStateApiImport } from "../LocalState.jsx";
import { McpConnectorProviderApi as McpConnectorProviderApiImport } from "../plugins/McpConnectorProvider.jsx";
import { ChatStorageSection8 as ChatStorageSection8Import } from "../ChatStorage.jsx";
import { ChatUtilitiesSection2 as ChatUtilitiesSection2Import } from "../ChatUtilities.jsx";
import { ChatUtilitiesSection1 as ChatUtilitiesSection1Import } from "../ChatUtilities.jsx";
import * as JsCookiePackage from "js-cookie";
const JsCookieImport = {
  f: JsCookiePackage["default"]
};
import * as LinguiCorePackage from "@lingui/core";
const LinguiCoreImport = {
  f: LinguiCorePackage["i18n"]
};
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { ToolboxSection6 as ToolboxSection6Import } from "../Toolbox.jsx";
import { UserMcpConnectionsHookApi as UserMcpConnectionsHookApiImport } from "../plugins/UserMcpConnectionsHook.jsx";
let SkillArchiveUtilitiesSection3;
let SkillArchiveUtilitiesSection2;
let SkillArchiveUtilitiesSection1;
let SkillArchiveUtilitiesApi;
var LinguiReact = LinguiReactImport;
var UuidUtilitiesApi = UuidUtilitiesApiImport;
var BuiltInPluginCatalogApi = BuiltInPluginCatalogApiImport;
var ChatRuntimeContextApi = ChatRuntimeContextApiImport;
var InstalledPluginsHookApi = InstalledPluginsHookApiImport;
var React = ReactImport;
var LocalStateApi = LocalStateApiImport;
var McpConnectorProviderApi = McpConnectorProviderApiImport;
var ChatStorageSection8 = ChatStorageSection8Import;
var ChatUtilitiesSection2 = ChatUtilitiesSection2Import;
var ChatUtilitiesSection1 = ChatUtilitiesSection1Import;
let f = async e => {
  if (!e || "function" != typeof e.arrayBuffer) throw Error("indexResourcesFromZipBlob: expected a Blob.");
  let t = await (0, ChatUtilitiesSection2.y)(),
    r = await t.loadAsync(await e.arrayBuffer()),
    n = [];
  r.forEach((e, t) => {
    t.dir || n.push({
      relPath: e,
      entry: t
    });
  });
  let l = await Promise.all(n.map(async ({
    relPath,
    entry
  }) => {
    let r = await entry.async("uint8array");
    return {
      path: relPath,
      mimeType: (0, ChatUtilitiesSection1.K)(relPath),
      size: r.byteLength
    };
  }));
  return l.sort((e, t) => e.path.localeCompare(t.path)), l;
};
let p = async e => {
  let t;
  if (!e || "function" != typeof e.arrayBuffer) throw Error("Please select a .zip file.");
  let r = await (0, ChatUtilitiesSection2.y)();
  try {
    t = await r.loadAsync(await e.arrayBuffer());
  } catch (error) {
    throw Error("Could not open the zip file: " + (error?.message || error));
  }
  let n = [];
  if (t.forEach((e, t) => {
    t.dir || e.startsWith("__MACOSX/") || n.push(e);
  }), 0 === n.length) throw Error("The zip file appears to be empty.");
  return {
    inputZip: t,
    allPaths: n
  };
};
import { handleInputZipAllPaths } from "./SkillArchiveUtilitiesParts/handleInputZipAllPaths.jsx";
let m = async e => {
  let t = e.file("manifest.json");
  if (!t) return new Map();
  try {
    let e = JSON.parse(await t.async("string"));
    if (!Array.isArray(e?.skills)) return new Map();
    return new Map(e.skills.filter(e => e?.name && "string" == typeof e.sourceURL).map(e => [e.name, e.sourceURL]));
  } catch (error) {
    return console.warn("Skill bundle manifest.json is unreadable:", error?.message || error), new Map();
  }
};
let x = (e, t) => {
  let r = e?.catalogueEntry?.skill?.name,
    n = r ? t.get(r) : null;
  return n ? {
    ...e,
    catalogueEntry: {
      ...e.catalogueEntry,
      skill: {
        ...e.catalogueEntry.skill,
        sourceURL: n
      }
    }
  } : e;
};
let handleFile = async ({
  file
}) => {
  if (!file || "function" != typeof file.text) throw Error("Please select a SKILL.md file.");
  let t = await file.text(),
    {
      frontmatter,
      body
    } = (0, ChatUtilitiesSection1.m)(t),
    l = (0, ChatUtilitiesSection1.c)(frontmatter);
  if (!l.ok) throw Error(`SKILL.md is invalid: ${l.errors.join(" ")}`);
  return {
    catalogueEntry: (0, ChatUtilitiesSection1.$)({
      frontmatter,
      body,
      resourcesIndex: []
    }),
    repackagedBlob: null
  };
};
import { handleFile2 } from "./SkillArchiveUtilitiesParts/handleFile2.jsx";
SkillArchiveUtilitiesSection3 = {
  S: handleFile,
  x: handleFile2,
  V: f
};
var JsCookie = JsCookieImport;
var LinguiCore = LinguiCoreImport;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
let k = "sign_in_required";
let j = async (e, t) => {
  let r = await e.json().catch(() => ({}));
  return r?.userMessage || t;
};
import { handleUrls } from "./SkillArchiveUtilitiesParts/handleUrls.jsx";
SkillArchiveUtilitiesSection2 = {
  h: k,
  o: handleUrls
};
let S = async e => {
  let t = (0, UuidUtilitiesApi.f)();
  return await (0, ChatStorageSection8.y)({
    id: t,
    blob: e
  }), t;
};
import { handleMetadataSourceUUID } from "./SkillArchiveUtilitiesParts/handleMetadataSourceUUID.jsx";
import { handleMetadataSourceUUID2 } from "./SkillArchiveUtilitiesParts/handleMetadataSourceUUID2.jsx";
import { handleItems } from "./SkillArchiveUtilitiesParts/handleItems.jsx";
SkillArchiveUtilitiesSection1 = {
  q: handleItems,
  p: handleMetadataSourceUUID2
};
var ToolboxSection6 = ToolboxSection6Import;
var UserMcpConnectionsHookApi = UserMcpConnectionsHookApiImport;
let useEnabledPluginsMap = (0, LocalStateApi.f)("useEnabledPluginsMap");
let useUserPluginSettings = (0, LocalStateApi.f)("useUserPluginSettings");
let useActivatePlugins = (0, LocalStateApi.f)("useActivatePlugins");
let M = [];
let I = {
  generate_image_grok: {
    id: "gNrJ_W"
  },
  image_generation_via_dalle_3: {
    id: "yrif2s"
  },
  get_web_search_results: {
    id: "Il86MG"
  }
};
SkillArchiveUtilitiesApi = {
  f: ({
    preloadedInstalledPlugins = null
  } = {}) => {
    let {
        i18n
      } = (0, LinguiReact.z)(),
      u = (0, ChatRuntimeContextApi.s)(),
      d = !!u?.serverHostConfig?.managed,
      [f] = (0, UserMcpConnectionsHookApi.f)(),
      [enabledPluginsMap, setEnabledPluginsMap] = useEnabledPluginsMap({}),
      [m, x, w] = (0, InstalledPluginsHookApi.f)(preloadedInstalledPlugins),
      [activatePlugins, setActivatePlugins] = useActivatePlugins(true),
      [userPluginSettings, setUserPluginSettings] = useUserPluginSettings({}),
      {
        mcpAsPlugins
      } = (0, McpConnectorProviderApi.x)(),
      C = u?.serverHostConfig?.managed && !u?.serverHostConfig?.allowUserAPIKey ? Array.isArray(u?.serverHostConfig?.metadata?.enabledProviderTools) ? u.serverHostConfig.metadata.enabledProviderTools : M : null,
      S = (0, React.useMemo)(() => u?.serverHostConfig.managed && u?.serverHostConfig?.plugins || [], [u?.serverHostConfig]),
      L = (0, React.useMemo)(() => [...(null === C ? (0, ChatUtilitiesApi.getProviderTools)() : (0, ChatUtilitiesApi.getProviderTools)().filter(e => C.includes(e.providerToolID))), ...(0, ChatUtilitiesApi.iE)(f), ...(mcpAsPlugins || []), ...S, ...(!d ? [ToolboxSection6.f] : []), ...(m || [])].map(e => {
        let t = I[e.id],
          r = t ? i18n._(t) : void 0;
        if ((0, ChatUtilitiesSection1.Z)(e)) return {
          ...e,
          deprecatedMessage: r
        };
        let l = BuiltInPluginCatalogApi.default.find(t => t.uuid === e.sourceUUID || t.uuid === e.uuid);
        return l ? {
          ...e,
          ...l,
          uuid: e.uuid,
          sourceUUID: e.sourceUUID,
          createdAt: e.createdAt,
          deprecatedMessage: r
        } : {
          ...e,
          deprecatedMessage: r
        };
      }), [m, S, mcpAsPlugins, f, C, d, i18n]);
    return {
      readyToUsePlugins: (0, React.useMemo)(() => Object.keys(enabledPluginsMap).filter(e => enabledPluginsMap[e]?.enabled).filter(Boolean).map(e => L.find(t => t.id === e)).filter(Boolean), [enabledPluginsMap, L]),
      allPlugins: L,
      chatPlugins: S,
      enabledPluginsMap,
      setEnabledPluginsMap,
      userPluginSettings,
      activatePlugins,
      setActivatePlugins,
      pluginsLoaded: w,
      installBuiltInPlugins: async e => {
        let t = BuiltInPluginCatalogApi.default.filter(t => e.includes(t.uuid)),
          l = t.filter(e => (0, ChatUtilitiesSection1.Z)(e));
        for (let e of l) if (!e.skill?.sourceURL) throw Error(`Built-in skill "${e.title || e.uuid}" has no sourceURL.`);
        let o = l.map(e => ({
            sourceURL: e.skill.sourceURL,
            sourceUUID: e.uuid
          })),
          i = o.length > 0 ? await handleItems({
            items: o
          }) : [],
          s = new Map(l.map((e, t) => [e.uuid, i[t]])),
          a = t.map(e => (0, ChatUtilitiesSection1.Z)(e) ? s.get(e.uuid) : {
            ...e,
            uuid: (0, UuidUtilitiesApi.f)(),
            sourceUUID: e.uuid,
            createdAt: new Date()
          });
        return x(e => {
          let t = e.flatMap(e => [e.uuid, e.sourceUUID].filter(Boolean));
          return [...e, ...a.filter(e => !t.includes(e.sourceUUID))];
        }), a;
      }
    };
  }
};
export { SkillArchiveUtilitiesApi, SkillArchiveUtilitiesSection1, SkillArchiveUtilitiesSection2, SkillArchiveUtilitiesSection3 };
export { ChatUtilitiesSection1, ChatUtilitiesSection2, p, m, x, JsCookie, ChatUtilitiesApi, LinguiCore, k, j, UuidUtilitiesApi, f, S };
