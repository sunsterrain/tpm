import { ClockSearchAndUtilityIcons } from "./icons/ClockSearchAndUtilityIcons.jsx";
import { MicrophoneIcon } from "./icons/MicrophoneIcon.jsx";
import { ChatbotIcon } from "./icons/ChatbotIcon.jsx";
import { NanoIdAndIcon } from "./icons/NanoIdAndIcon.jsx";
import "buffer";
import { captureException } from "@sentry/browser";
import * as SimplewebauthnBrowserImport from "@simplewebauthn/browser";
import { browserSupportsWebAuthnAutofill } from "@simplewebauthn/browser";
import ColorHashColorHash from "color-hash";
import * as CryptoJsAes from "crypto-js/aes";
import * as CryptoJsEncHex from "crypto-js/enc-hex";
import * as CryptoJsEncUtf8 from "crypto-js/enc-utf8";
import * as CryptoJsSha256 from "crypto-js/sha256";
import ExampleChatData from "./data/ExampleChatData.jsx";
import { WebpAssetFilenameCatalogApi as WebpAssetFilenameCatalogApiImport } from "./data/WebpAssetFilenameCatalog.jsx";
import { format as DateFnsFormat } from "date-fns";
import { de, el, es, fr, it, lb, pt, ru, uk, vi, zhCN } from "date-fns/locale";
import JsCookieJsCookie from "js-cookie";
import { LocaleCookie_D } from "./LocaleCookie.jsx";
import * as Lodash from "lodash";
import * as Md5 from "md5";
import * as PapaparseImport from "papaparse";
import * as UaParserJs from "ua-parser-js";
import { ClockSearchAndUtilityIcons_f4 } from "./icons/ClockSearchAndUtilityIcons.jsx";
import { ClockSearchAndUtilityIcons_f5 } from "./icons/ClockSearchAndUtilityIcons.jsx";
import { ChatStorage_f } from "./ChatStorage.jsx";
import { ChatStorage_f2 } from "./ChatStorage.jsx";
import { ChatStorage_f3 } from "./ChatStorage.jsx";
import { ChatStorage_f7 } from "./ChatStorage.jsx";
import { ChatStorage_f8 } from "./ChatStorage.jsx";
import { BuiltInPluginCatalogApi as BuiltInPluginCatalogApiImport } from "./data/BuiltInPluginCatalog.jsx";
import { T as ChatStorage_T } from "./ChatStorage.jsx";
import { ChatStorageSection4 as ChatStorageSection4Import } from "./ChatStorage.jsx";
import { ChatStorageSection3 as ChatStorageSection3Import } from "./ChatStorage.jsx";
import { AttachmentContentBuildersApi as AttachmentContentBuildersApiImport } from "./attachments/AttachmentContentBuilders.jsx";
import { AttachmentContentBuilders_F } from "./attachments/AttachmentContentBuilders.jsx";
import { ChatStorageSection2 as ChatStorageSection2Import } from "./ChatStorage.jsx";
import { ChatStorageSection8 as ChatStorageSection8Import } from "./ChatStorage.jsx";
import { y as ChatStorage_y, W as ChatStorage_W } from "./ChatStorage.jsx";
import { ToolboxApi as ToolboxApiImport } from "./Toolbox.jsx";
import { Storage_o, a as Storage_a, Storage_T } from "./Storage.jsx";
import { UuidUtilitiesApi as UuidUtilitiesApiImport } from "./state/UuidUtilities.jsx";
import { UuidUtilities_f2 } from "./state/UuidUtilities.jsx";
import { v5 } from "uuid";
import { ApplicationConstants_b, ApplicationConstants_M, d as ApplicationConstants_d, p as ApplicationConstants_p } from "./state/ApplicationConstants.jsx";
import { p as PresignedResourceFetch_p } from "./attachments/PresignedResourceFetch.jsx";
import { ProviderCatalogApi as ProviderCatalogApiImport } from "./ProviderCatalog.jsx";
import { builtInModels, modelPricing } from "./ProviderCatalog.jsx";
import "./attachments/Base64DataUrlParser.jsx";
import { SharedEnvironmentApi as SharedEnvironmentApiImport } from "./state/SharedEnvironment.jsx";
import SharedEnvironment from "./state/SharedEnvironment.jsx";
import JsYamlJsYaml from "js-yaml";
import { M as FileFormatAndMimeUtilities_M, S as FileFormatAndMimeUtilities_S } from "./attachments/FileFormatAndMimeUtilities.jsx";
import { ToolboxSection6 as ToolboxSection6Import } from "./Toolbox.jsx";
import { H as RuntimeEnvironment_H, RuntimeEnvironment_l, T as RuntimeEnvironment_T, RuntimeEnvironment_u } from "./state/RuntimeEnvironment.jsx";
import { o as RuntimeEnvironment_o } from "./state/RuntimeEnvironment.jsx";
import { ToolboxSection3 as ToolboxSection3Import } from "./Toolbox.jsx";
import * as JoseImport from "jose";
let ChatUtilitiesApi;
let ChatUtilitiesSection1;
let t;
ChatUtilitiesApi = {
  get messageActions() {
    return messageActions;
  },
  get $N() {
    return tF;
  },
  get T4() {
    return t3;
  },
  get CE() {
    return t1;
  },
  get rZ() {
    return t5;
  },
  get resourceTypes() {
    return resourceTypes;
  },
  get z0() {
    return characterAvatarPaths;
  },
  get defaultUnpinnedActions() {
    return defaultUnpinnedActions;
  },
  get hV() {
    return r5;
  },
  get keyboardShortcuts() {
    return keyboardShortcuts;
  },
  get defaultModelId() {
    return defaultModelId;
  },
  get defaultModelParameters() {
    return defaultModelParameters;
  },
  get VI() {
    return rN;
  },
  get FA() {
    return rW;
  },
  get zB() {
    return t0;
  },
  get rg() {
    return tQ;
  },
  get parameterGroups() {
    return parameterGroups;
  },
  get defaultExportSelections() {
    return defaultExportSelections;
  },
  get defaultSystemPrompt() {
    return defaultSystemPrompt;
  },
  get chatTitlePrompt() {
    return chatTitlePrompt;
  },
  get suggestedModelIds() {
    return suggestedModelIds;
  },
  get Hp() {
    return examplesFolderId;
  },
  get pz() {
    return rh;
  },
  get Ev() {
    return rm;
  },
  get aq() {
    return r1;
  },
  get ow() {
    return tz;
  },
  get LI() {
    return providerToolDefinitions;
  },
  get shareTypes() {
    return shareTypes;
  },
  get LT() {
    return rP;
  },
  get V() {
    return e3;
  },
  get speechRecognitionProviders() {
    return speechRecognitionProviders;
  },
  get vx() {
    return processMessages;
  },
  get r1() {
    return rU;
  },
  get hc() {
    return e6;
  },
  get Xp() {
    return r4;
  },
  get isChatFeatureEnabled() {
    return isChatFeatureEnabled;
  },
  get Al() {
    return or;
  },
  get O7() {
    return tR;
  },
  get _3() {
    return rC;
  },
  get B5() {
    return rs;
  },
  get ZY() {
    return handleKeyAsNewDevice;
  },
  get XP() {
    return r2;
  },
  get joinClassNames() {
    return joinClassNames;
  },
  get ff() {
    return tK;
  },
  get wq() {
    return oe;
  },
  get ZI() {
    return rG;
  },
  get q$() {
    return rn;
  },
  get T8() {
    return r$;
  },
  get jH() {
    return tG;
  },
  get q_() {
    return createSerialQueue;
  },
  get Pu() {
    return ChatUtilitiesView3;
  },
  get Z3() {
    return handleTextFilename;
  },
  get createShortId() {
    return createShortId;
  },
  get hq() {
    return rZ;
  },
  get u7() {
    return rO;
  },
  get e9() {
    return ChatUtilitiesView2;
  },
  get Lr() {
    return ChatUtilitiesView;
  },
  get eJ() {
    return handleMessagesPercentageToCompress;
  },
  get fB() {
    return decryptPayload;
  },
  get cloneValue() {
    return cloneValue;
  },
  get aj() {
    return function e(t, r) {
      if (t === r) return true;
      if ("object" != typeof t || null === t || "object" != typeof r || null === r) return t === r;
      if (Array.isArray(t) && Array.isArray(r)) {
        if (t.length !== r.length) return false;
        for (let o = 0; o < t.length; o++) if (!e(t[o], r[o])) return false;
        return true;
      }
      let o = Object.keys(t),
        a = Object.keys(r);
      if (o.length !== a.length) return false;
      for (let n of o) if (!a.includes(n) || !e(t[n], r[n])) return false;
      return true;
    };
  },
  get o8() {
    return rJ;
  },
  get JU() {
    return rV;
  },
  get asArray() {
    return asArray;
  },
  get ju() {
    return r7;
  },
  get ic() {
    return collectMatchingResourceIds;
  },
  get S1() {
    return rA;
  },
  get formatBytes() {
    return formatBytes;
  },
  get QS() {
    return t7;
  },
  get formatLocalizedDate() {
    return formatLocalizedDate;
  },
  get normalizeChats() {
    return normalizeChats;
  },
  get A$() {
    return rg;
  },
  get iB() {
    return rf;
  },
  get Xl() {
    return rR;
  },
  get SH() {
    return buildSyncChangeSet;
  },
  get f7() {
    return tZ;
  },
  get mt() {
    return rY;
  },
  get sz() {
    return rc;
  },
  get resolveApiOrigin() {
    return resolveApiOrigin;
  },
  get Jc() {
    return tI;
  },
  get uN() {
    return rd;
  },
  get t5() {
    return r3;
  },
  get pC() {
    return r_;
  },
  get tc() {
    return rE;
  },
  get Uj() {
    return rM;
  },
  get AU() {
    return handlePluginFunctionPluginResponse;
  },
  get getProviderTools() {
    return getProviderTools;
  },
  get getApiOrigin() {
    return getApiOrigin;
  },
  get hueToColor() {
    return hueToColor;
  },
  get aF() {
    return tV;
  },
  get getMessageText() {
    return getMessageText;
  },
  get PY() {
    return handleArgsToolInfo;
  },
  get ON() {
    return rX;
  },
  get o_() {
    return rr;
  },
  get xP() {
    return tB;
  },
  get Lk() {
    return tj;
  },
  get q0() {
    return tW;
  },
  get isWideViewport() {
    return isWideViewport;
  },
  get JV() {
    return tr;
  },
  get ca() {
    return tX;
  },
  get iy() {
    return tH;
  },
  get isMacOS() {
    return isMacOS;
  },
  get Ol() {
    return exceedsStorageAllowance;
  },
  get RW() {
    return rx;
  },
  get nG() {
    return eG;
  },
  get iE() {
    return r6;
  },
  get qf() {
    return restoreBuiltInAgentTypes;
  },
  get rR() {
    return migrateBlobStorage;
  },
  get UU() {
    return migrateUserCharacters;
  },
  get s1() {
    return ti;
  },
  get d7() {
    return migrateFolderChatIds;
  },
  get Bj() {
    return migrateChatAgentReferences;
  },
  get mU() {
    return migrateChatList;
  },
  get Y$() {
    return migrateCustomModels;
  },
  get b1() {
    return migrateFolderList;
  },
  get GF() {
    return migrateMessageAnnotations;
  },
  get T5() {
    return migrateDefaultModelParameters;
  },
  get i() {
    return migrateAnthropicEndpoint;
  },
  get PM() {
    return migrateDefaultModel;
  },
  get FL() {
    return migrateSearchKeyToPlugin;
  },
  get K$() {
    return removeUnusedOpenRouterImages;
  },
  get Ic() {
    return tu;
  },
  get g0() {
    return tn;
  },
  get LZ() {
    return migrateProviderSettings;
  },
  get tf() {
    return t9;
  },
  get YD() {
    return migrateInstalledModelIds;
  },
  get o6() {
    return normalizeUserProfiles;
  },
  get m4() {
    return migrateUserProfileHistory;
  },
  get qk() {
    return tk;
  },
  get h7() {
    return rl;
  },
  get DN() {
    return handleQueryData;
  },
  get tryParseJson() {
    return tryParseJson;
  },
  get fi() {
    return rq;
  },
  get Ms() {
    return tS;
  },
  get il() {
    return tJ;
  },
  get wP() {
    return rK;
  },
  get w0() {
    return e7;
  },
  get Qg() {
    return rw;
  },
  get ZL() {
    return rF;
  },
  get W() {
    return sha256Hex;
  },
  get md5Hash() {
    return md5Hash;
  },
  get $W() {
    return handleHistoryMessagesResponseID;
  },
  get TP() {
    return e9;
  },
  get uploadChatFile() {
    return uploadChatFile;
  },
  get eN() {
    return ro;
  },
  get cx() {
    return verifyLicenseToken;
  }
};
SimplewebauthnBrowserImport;
WebpAssetFilenameCatalogApiImport;
PapaparseImport;
BuiltInPluginCatalogApiImport;
var ChatStorageSection4 = ChatStorageSection4Import;
var ChatStorageSection3 = ChatStorageSection3Import;
var AttachmentContentBuildersApi = AttachmentContentBuildersApiImport;
var ChatStorageSection2 = ChatStorageSection2Import;
var ChatStorageSection8 = ChatStorageSection8Import;
ToolboxApiImport;
var UuidUtilitiesApi = UuidUtilitiesApiImport;
var ProviderCatalogApi = ProviderCatalogApiImport;
var SharedEnvironmentApi = SharedEnvironmentApiImport;
let ec = async () => (await import("jszip")).default;
let em = async (e, t) => {
  try {
    let r = new (await ec())(),
      o = await r.loadAsync(e);
    return await o.file(t).async("string");
  } catch (error) {
    throw console.error("Error reading file from zip:", error), Error(`Could not read the file: ${t}`);
  }
};
let eg = async (e, t) => {
  let r = new (await ec())();
  try {
    let files = (await r.loadAsync(e)).files,
      a = {};
    if (files["metadata.json"]) try {
      let e = await files["metadata.json"].async("string");
      a = JSON.parse(e);
    } catch (error) {
      console.warn("Could not parse metadata file:", error);
    }
    for (let e in files) {
      let r = files[e];
      if (!r.dir && "metadata.json" !== e && t) {
        let o = await r.async("blob"),
          n = a[e] || {},
          i = n.type || {
            txt: "text/plain",
            html: "text/html",
            css: "text/css",
            js: "application/javascript",
            json: "application/json",
            xml: "text/xml",
            csv: "text/csv",
            jpg: "image/jpeg",
            jpeg: "image/jpeg",
            png: "image/png",
            gif: "image/gif",
            webp: "image/webp",
            svg: "image/svg+xml",
            pdf: "application/pdf",
            doc: "application/msword",
            docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            mp3: "audio/mpeg",
            mp4: "video/mp4",
            webm: "video/webm",
            zip: "application/zip",
            tar: "application/x-tar",
            gz: "application/gzip"
          }[e.split(".").pop().toLowerCase()] || "application/octet-stream",
          p = n.lastModified || (r.date ? r.date.getTime() : Date.now()),
          s = new File([o], e, {
            type: i,
            lastModified: p
          });
        await t(e, s);
      }
    }
  } catch (error) {
    throw console.error("Error scanning zip file:", error), Error("Could not scan the zip file");
  }
};
let eh = "PLUGIN_TYPE_SKILL";
let ef = "tm_skill_runtime";
let eS = "00000000-0000-4000-8000-0000000000sk";
let ey = "load_skill";
let ev = "read_skill_resource";
let ex = /^[a-z0-9]+(-[a-z0-9]+)*$/;
let ek = /^(SKILL\.md|LICENSE(\.[a-z0-9]+)?|README(\.[a-z0-9]+)?)$/i;
let ew = e => !("string" != typeof e || 0 === e.length || "." === e || ".." === e || /[\x00-\x1f\x7f]/.test(e) || e.includes("\\"));
let eD = e => "string" == typeof e && e.trim() ? e : void 0;
let eb = e => !!e && e.pluginType === eh;
let eT = e => (e || []).map(e => e?.skill?.name).filter(e => "string" == typeof e && e.length > 0);
let eI = e => Array.isArray(e?.skill?.resourcesIndex) && e.skill.resourcesIndex.length > 0;
let eP = Object.freeze({
  TEXT: FileFormatAndMimeUtilities_M.TEXT,
  PDF: FileFormatAndMimeUtilities_M.PDF,
  DOCX: FileFormatAndMimeUtilities_M.DOCX,
  XLSX: FileFormatAndMimeUtilities_M.XLSX,
  IMAGE: "image",
  BINARY: "binary"
});
let eR = {
  md: "text/markdown",
  py: "text/x-python",
  txt: "text/plain",
  json: "application/json",
  yaml: "application/yaml",
  yml: "application/yaml",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  gif: "image/gif",
  webp: "image/webp",
  svg: "image/svg+xml",
  pdf: "application/pdf",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  xml: "text/xml",
  html: "text/html",
  htm: "text/html",
  css: "text/css",
  js: "application/javascript",
  ts: "application/typescript",
  sh: "application/x-shellscript"
};
let eO = e => eR[String(e || "").toLowerCase().split(".").pop()] || "application/octet-stream";
let eC = e => ("string" == typeof e ? e.toLowerCase() : "").startsWith("image/") ? eP.IMAGE : FileFormatAndMimeUtilities_S(e) || eP.BINARY;
let handleZipSourcePath = async ({
  zipSource,
  path
}) => {
  let r = await ec(),
    o = (await r.loadAsync(zipSource)).file(path);
  if (!o) throw Error(`Resource "${path}" not present in skill bundle.`);
  let a = eO(path);
  return eC(a) === eP.TEXT ? {
    textContent: await o.async("string"),
    base64Content: null,
    mimeType: a
  } : {
    textContent: null,
    base64Content: await o.async("base64"),
    mimeType: a
  };
};
const ChatUtilities_I = 0x1900000;
const ChatUtilities_i = 500;
const ChatUtilities_f = 0x3200000;
const ChatUtilities_E = 50;
const ChatUtilities_d = {
  uuid: eS,
  id: ef,
  title: "Skills",
  internalPlugin: true,
  userSettings: [],
  pluginFunctions: [{
    id: "fn_load_skill",
    name: "Load skill",
    openaiSpec: {
      name: ey
    }
  }, {
    id: "fn_read_skill_resource",
    name: "Read skill resource",
    openaiSpec: {
      name: ev
    }
  }]
};
const ChatUtilities_$ = ({
  frontmatter,
  body,
  resourcesIndex,
  sourceURL
}) => {
  let name = frontmatter.name,
    n = eD(frontmatter.metadata?.title),
    i = eD(frontmatter.license),
    p = eD(frontmatter.compatibility);
  return {
    id: name,
    title: n ? n.trim().slice(0, 200) : String(name || "").replace(/-/g, " ").replace(/\b\w/g, e => e.toUpperCase()),
    overviewMarkdown: String(frontmatter.description || "").split(/\n\n/)[0].trim().slice(0, 200),
    pluginType: eh,
    pluginFunctions: [],
    skill: {
      name,
      description: frontmatter.description,
      ...("string" == typeof body ? {
        body
      } : {}),
      ...(i ? {
        license: i
      } : {}),
      ...(p ? {
        compatibility: p
      } : {}),
      ...(frontmatter.metadata ? {
        metadata: frontmatter.metadata
      } : {}),
      ...(resourcesIndex ? {
        resourcesIndex
      } : {}),
      ...(sourceURL ? {
        sourceURL
      } : {})
    }
  };
};
const ChatUtilities_v = e => {
  if (!Array.isArray(e) || 0 === e.length) return null;
  let t = eT(e),
    r = eT(e.filter(eI)),
    o = [{
      id: "fn_load_skill",
      name: "Load skill",
      implementationType: "tm_internal",
      outputType: "respond_to_ai",
      openaiSpec: {
        name: ey,
        description: "Load the full instructions and resource manifest for a specialized skill. The list of available skills and when to use each one is provided in the system prompt. Each skill loads at most once per conversation.",
        parameters: {
          type: "object",
          properties: {
            name: {
              type: "string",
              description: "Name of the skill to load.",
              enum: t
            }
          },
          required: ["name"]
        }
      }
    }];
  return r.length > 0 && o.push({
    id: "fn_read_skill_resource",
    name: "Read skill resource",
    implementationType: "tm_internal",
    outputType: "respond_to_ai",
    openaiSpec: {
      name: ev,
      description: "Read a bundled resource (script, reference doc, asset) from a skill that was previously activated via load_skill.",
      parameters: {
        type: "object",
        properties: {
          skill: {
            type: "string",
            description: "Name of the skill that owns the resource.",
            enum: r
          },
          path: {
            type: "string",
            description: "Relative path to the resource inside the skill (one level deep)."
          }
        },
        required: ["skill", "path"]
      }
    }
  }), {
    uuid: eS,
    id: ef,
    title: "Skills",
    overviewMarkdown: "Loads instructions and resources from installed Agent Skills.",
    isServerPlugin: false,
    system: true,
    internalPlugin: true,
    hideUsageInUserConversation: true,
    userSettings: [],
    pluginFunctions: o
  };
};
const ChatUtilities_O = e => {
  if (!Array.isArray(e) || 0 === e.length) return "";
  let t = e.map(e => {
    let t = e?.skill?.name,
      r = String(e?.skill?.description || "").replace(/\s+/g, " ").trim();
    return t && r ? `<skill name="${String(t || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;")}">${r}</skill>` : null;
  }).filter(Boolean);
  return 0 === t.length ? "" : ["<SKILLS>", 'You have access to one or more "skills" — bundled procedural knowledge for\nspecific tasks. Skills are loaded on demand via the `load_skill` tool. When\na user request matches a skill\'s description below, call `load_skill` with\nits `name`. After loading, follow the returned instructions; if they\nreference resource files, use `read_skill_resource` to fetch them.\n\nDo not load skills that are not relevant to the current request. Each skill\nloads at most once per conversation.', "", "<available_skills>", ...t, "</available_skills>", "</SKILLS>"].join("\n");
};
const ChatUtilities_A = e => Array.isArray(e) ? e.filter(eb) : [];
const ChatUtilities_P = e => !!("string" != typeof e || 0 === e.length || e.startsWith(".")) || ek.test(e);
const ChatUtilities_U = e => !("string" != typeof e || 0 === e.length || e.startsWith("/") || e.startsWith("\\")) && e.split("/").every(ew);
const ChatUtilities_m = e => {
  let t,
    r = [];
  if ("string" != typeof e) return {
    frontmatter: {},
    body: "",
    rawFrontmatter: "",
    warnings: r
  };
  let o = e.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n"),
    a = o.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!a) return r.push("No YAML frontmatter found."), {
    frontmatter: {},
    body: o.trim(),
    rawFrontmatter: "",
    warnings: r
  };
  let n = a[1],
    i = (a[2] || "").trim();
  try {
    t = JsYamlJsYaml.load(n, {
      schema: JsYamlJsYaml.FAILSAFE_SCHEMA
    });
  } catch (error) {
    return r.push(`Failed to parse YAML frontmatter: ${error.message}`), {
      frontmatter: {},
      body: i,
      rawFrontmatter: n,
      warnings: r
    };
  }
  return {
    frontmatter: t && "object" == typeof t && !Array.isArray(t) ? t : {},
    body: i,
    rawFrontmatter: n,
    warnings: r
  };
};
const ChatUtilities_c = (e, {
  dirName
} = {}) => {
  let r = [],
    o = [];
  if (!e || "object" != typeof e) return o.push("Frontmatter must be an object."), {
    ok: false,
    warnings: r,
    errors: o
  };
  let {
      name,
      description,
      compatibility
    } = e,
    p = null != name && "" !== name;
  return p && "string" != typeof name ? o.push("`name` must be text.") : p ? (name.length > 64 && r.push("`name` exceeds 64 characters."), ex.test(name) || r.push("`name` must use only lowercase letters, digits, and single hyphens."), dirName && dirName !== name && r.push(`\`name\` (${name}) does not match parent directory name (${dirName}).`)) : r.push("Frontmatter `name` is missing."), "string" != typeof description || 0 === description.trim().length ? o.push("`description` is required (1-1024 chars, what + when to use).") : description.length > 1024 && r.push("`description` exceeds 1024 characters; it will still be loaded."), "string" == typeof compatibility && compatibility.length > 500 && r.push("`compatibility` exceeds 500 characters."), {
    ok: 0 === o.length,
    warnings: r,
    errors: o
  };
};
ChatUtilitiesSection1 = {
  I: ChatUtilities_I,
  i: ChatUtilities_i,
  f: ChatUtilities_f,
  r: eh,
  E: ChatUtilities_E,
  s: ef,
  d: ChatUtilities_d,
  n: eS,
  S: ey,
  t: ev,
  W: eP,
  $: ChatUtilities_$,
  v: ChatUtilities_v,
  O: ChatUtilities_O,
  Y: eC,
  q: handleZipSourcePath,
  A: ChatUtilities_A,
  K: eO,
  P: ChatUtilities_P,
  U: ChatUtilities_U,
  Z: eb,
  m: ChatUtilities_m,
  c: ChatUtilities_c
};
var ToolboxSection6 = ToolboxSection6Import;
ToolboxSection3Import;
import { createPublicKeyBytes } from "./ChatUtilitiesParts/publicKeyBytes.jsx";
let publicKeyBytes = createPublicKeyBytes();
let eA = JoseImport.default ?? JoseImport;
let eB = new ColorHashColorHash({
  lightness: 0.4
});
function eG() {
  return "ontouchstart" in window || navigator.maxTouchPoints > 0 || navigator.msMaxTouchPoints > 0;
}
let createSerialQueue = () => {
  let e;
  return t => e = (async e => {
    if (!e) return t();
    try {
      let r = await e;
      return t(r);
    } catch (error) {
      return t(void 0, error);
    }
  })(e);
};
let eF = "8c5c66b1-b77e-4221-9641-df7d24b94763";
let examplesFolderId = "fo-examples-default-bb07-4b85ea0ddad4";
let textEncoder = new TextEncoder();
let jsonByteLength = e => textEncoder.encode(JSON.stringify(e)).length;
let exceedsStorageAllowance = ({
  totalUsageBytes,
  limitUsageBytes
} = {}) => totalUsageBytes / limitUsageBytes > 1.1;
let defaultSystemPrompt = "You are a helpful AI assistant. Today is {local_date}, local time is {local_time}.";
let defaultModelId = "gpt-6.1-sol";
let suggestedModelIds = ["gpt-6.1-sol", "claude-sonnet-5-5", "gemini-4-argon"];
import { verifyLicenseToken } from "./ChatUtilitiesParts/verifyLicenseToken.jsx";
let md5Hash = e => (0, Md5.default)(e);
let sha256Hex = e => (0, CryptoJsSha256.default)(e).toString(CryptoJsEncHex.default);
let getMessageText = e => e ? "string" == typeof e ? e : Array.isArray(e) && e.filter(e => "text" === e.type).map(e => e.text).join("\n\n") || "" : "";
let eY = e => Lodash.default.maxBy(e.filter(Boolean), e => new Date(e).getTime());
let eZ = e => {
  if (e?.type !== "tm_multi_responses") return e?.createdAt;
  let t = (e.responses || []).map(e => e.messages?.[e.messages.length - 1]?.createdAt);
  return eY([e.createdAt, ...t]);
};
import { normalizeChats } from "./ChatUtilitiesParts/normalizeChats.jsx";
let resolveApiOrigin = e => ChatStorageSection2.f ? window.location.origin : RuntimeEnvironment_o() ? "" : e ? `https://${e}` : RuntimeEnvironment_H();
let getApiOrigin = e => resolveApiOrigin(e);
let tryParseJson = e => {
  try {
    return JSON.parse(e);
  } catch (error) {
    return null;
  }
};
let e3 = ["profile", "preferences", "modelSettings", "keyboardShortcuts", "customModels", "latestSeenUpdate", "pluginSettings", "characters", "prompts", "apiKeys"];
import { buildSyncChangeSet } from "./ChatUtilitiesParts/buildSyncChangeSet.jsx";
let e6 = (e, t, r) => getModelPrice({
  usage: {
    prompt_tokens: e
  },
  model: t,
  modelInfo: r
}).totalCostUSD;
import { getModelPrice } from "./ChatUtilitiesParts/getModelPrice.jsx";
let e7 = e => e ? Object.keys(e).reduce((t, r) => ("number" == typeof e[r] ? t[r] = Math.round(1e4 * e[r]) / 1e4 : t[r] = e[r], t), {}) : e;
let e9 = (e = {
  totalCostUSD: 0,
  totalTokens: 0,
  enhancedTokens: 0,
  enhancedCostUSD: 0,
  messageTokens: 0,
  messageCostUSD: 0
}, t) => {
  try {
    let r = getModelPrice(t);
    return {
      totalCostUSD: r.totalCostUSD + (e?.totalCostUSD || 0),
      totalTokens: r.totalTokens + (e?.totalTokens || 0),
      totalCachedTokens: r.totalCachedTokens + (e?.totalCachedTokens || 0),
      enhancedTokens: r.enhancedTokens + (e?.enhancedTokens || 0),
      enhancedCostUSD: r.enhancedCostUSD + (e?.enhancedCostUSD || 0),
      messageTokens: r.messageTokens + (e?.messageTokens || 0),
      messageCostUSD: r.messageCostUSD + (e?.messageCostUSD || 0),
      totalReasoningTokens: r.totalReasoningTokens + (e?.totalReasoningTokens || 0),
      recordedAt: t.recordedAt
    };
  } catch (error) {
    throw console.error("failed to update new token usage:", error), error;
  }
};
let defaultExportSelections = {
  chats: true,
  prompts: true,
  characters: true,
  plugins: true,
  profile: true,
  preferences: true,
  modelSettings: true,
  keyboardShortcuts: true,
  customModels: true,
  latestSeenUpdate: true,
  pluginSettings: true,
  attachments: true,
  apiKeys: true
};
let isChatFeatureEnabled = (e, t) => {
  let r,
    [o, a] = e.split(".");
  return "object" == typeof (r = a ? t?.[o]?.[a] ?? defaultChatFeatures[o]?.[a] : t?.[o] ?? defaultChatFeatures[o]) ? Object.keys(r).some(r => isChatFeatureEnabled(`${e}.${r}`, t)) : !!r;
};
let tr = (e, t) => ({
  basic: ["share", "premiumCharacters", "fillContentWithAI", "uploadDocuments"],
  standard: ["share", "premiumCharacters", "fillContentWithAI", "uploadDocuments"],
  extended: ["share", "premiumCharacters", "fillContentWithAI", "textToSpeech", "webSearch", "uploadDocuments", "vision"],
  premium: ["project", "artifacts", "canvas", "share", "premiumCharacters", "fillContentWithAI", "textToSpeech", "webSearch", "unlimitedPlugins", "uploadDocuments", "vision"]
})[t?.payload?.plan]?.includes(e);
import { migrateBlobStorage } from "./migrations/migrateBlobStorage.jsx";
import { migrateChatAgentReferences } from "./migrations/migrateChatAgentReferences.jsx";
let tn = async () => {
  let e = tryParseJson(Storage_o().getItem("TM_useUserPrompts"));
  e && Array.isArray(e) && ((await Storage_a()) || (await Storage_T().set("TM_useUserPrompts", e), Storage_o().removeItem("TM_useUserPrompts")));
};
let ti = async () => {
  let e = tryParseJson(Storage_o().getItem("TM_useUserCharacters"));
  e && Array.isArray(e) && ((await Storage_a()) || (await Storage_T().set("TM_useUserCharacters", e), Storage_o().removeItem("TM_useUserCharacters")));
};
import { restoreBuiltInAgentTypes } from "./migrations/restoreBuiltInAgentTypes.jsx";
import { migrateCustomModels } from "./migrations/migrateCustomModels.jsx";
let tu = async () => {
  let e = tryParseJson(Storage_o().getItem("TM_useInstalledPlugins"));
  e && Array.isArray(e) && ((await Storage_a()) || (await Storage_T().set("TM_useInstalledPlugins", e), Storage_o().removeItem("TM_useInstalledPlugins")));
};
import { migrateChatList } from "./migrations/migrateChatList.jsx";
import { migrateFolderList } from "./migrations/migrateFolderList.jsx";
import { migrateAnthropicEndpoint } from "./migrations/migrateAnthropicEndpoint.jsx";
import { migrateSearchKeyToPlugin } from "./migrations/migrateSearchKeyToPlugin.jsx";
import { migrateDefaultModel } from "./migrations/migrateDefaultModel.jsx";
import { migrateUserCharacters } from "./migrations/migrateUserCharacters.jsx";
import { migrateInstalledModelIds } from "./migrations/migrateInstalledModelIds.jsx";
let tS = async () => {
  Storage_o().removeItem("TM_useTokenUsage");
};
import { migrateFolderChatIds } from "./migrations/migrateFolderChatIds.jsx";
import { migrateDefaultModelParameters } from "./migrations/migrateDefaultModelParameters.jsx";
import { migrateProviderSettings } from "./migrations/migrateProviderSettings.jsx";
let tk = e => {
  if (!Array.isArray(e)) return {
    userProfiles: e,
    changed: false
  };
  let t = false,
    r = {
      openai: "openAIAPIKey",
      anthropic: "anthropicAPIKey",
      google: "geminiAPIKey"
    };
  return {
    userProfiles: e.map(e => {
      if (!e?.assignedAPIKey) return e;
      let o = Object.fromEntries(Object.entries(r).map(([t, r]) => {
        let o = e.assignedAPIKey[r];
        return o ? [t, {
          apiKey: o
        }] : null;
      }).filter(Boolean));
      t = true;
      let a = {
        ...e
      };
      delete a.assignedAPIKey;
      let n = {
        ...(a.providerSettings || {})
      };
      return Object.entries(o).forEach(([e, t]) => {
        n[e] = {
          ...(n[e] || {}),
          ...t
        };
      }), {
        ...a,
        providerSettings: n
      };
    }),
    changed: t
  };
};
import { migrateUserProfileHistory } from "./migrations/migrateUserProfileHistory.jsx";
import { migrateMessageAnnotations } from "./migrations/migrateMessageAnnotations.jsx";
import { removeUnusedOpenRouterImages } from "./migrations/removeUnusedOpenRouterImages.jsx";
let formatBytes = (e, t = 2) => {
  if (0 === e) return "0 Bytes";
  let r = Math.floor(Math.log(e) / Math.log(1e3));
  return `${parseFloat((e / Math.pow(1e3, r)).toFixed(t < 0 ? 0 : t))} ${["Bytes", "KB", "MB", "GB", "TB"][r]}`;
};
let tI = (e, {
  folderOpenState
} = {}) => {
  let r = {};
  e.forEach(e => {
    r[e.id] = {
      ...e,
      children: []
    };
  });
  let o = [];
  e.forEach(e => {
    e.parentID && r[e.parentID] ? r[e.parentID].children.push(r[e.id]) : o.push(r[e.id]);
  });
  let a = (e, r = 0) => {
    let o = [];
    for (let n of e.sort((e, t) => (e.order || 0) - (t.order || 0))) {
      let e = {
        ...n,
        depth: r
      };
      o.push(e), (folderOpenState ? folderOpenState[n.id] && n.children.length > 0 : n.children.length > 0) && (o = o.concat(a(n.children, r + 1)));
    }
    return o;
  };
  return a(o);
};
let keyboardShortcuts = {
  search: "K",
  sidebar: "B",
  newChat: "N",
  resetChat: "R",
  regenerate: "E",
  share: "S",
  clearContext: "J",
  togglePlugins: "P",
  copyLastMessage: "C",
  openVoiceInput: "V",
  toggleTempChat: "T"
};
let tR = e => e ? e.charAt(0).toUpperCase() + e.slice(1) : "";
import { createProviderToolDefinitions } from "./ChatUtilitiesParts/providerToolDefinitions.jsx";
let providerToolDefinitions = createProviderToolDefinitions();
let tC = () => {
  if (window.navigator.userAgent.includes("TypingMindMac")) return window.navigator.userAgent;
  let e = new UaParserJs.default(window.navigator.userAgent);
  return [e.getOS()?.name, e.getOS()?.version, e.getBrowser()?.name, e.getBrowser()?.version, e.getDevice()?.model].map(e => (e || "").trim()).filter(Boolean).join(" ");
};
function joinClassNames(...e) {
  return e.filter(Boolean).join(" ");
}
Object.fromEntries(Lodash.default.uniq([defaultModelId, ...(t = Object.values(builtInModels).filter(e => {
  let t = 1e3 * (modelPricing[e.id]?.completion || 0);
  return "openai" === e.providerID && e.id.startsWith("gpt-") && !e.id.includes("codex") && !e.deprecated && !e.bodyParams && e.releaseDate && t >= 2 && t <= 10;
}), Lodash.default.orderBy(t, "releaseDate", "desc").slice(0, 3).map(e => e.id))]).map(e => [e, true]));
import { createMessageActions } from "./ChatUtilitiesParts/messageActions.jsx";
let messageActions = createMessageActions();
let defaultUnpinnedActions = messageActions.filter(e => e.defaultUnpinned).map(e => e.id);
import { createDefaultChatFeatures } from "./ChatUtilitiesParts/defaultChatFeatures.jsx";
let defaultChatFeatures = createDefaultChatFeatures();
({
  ...defaultChatFeatures,
  defaultCharacters: false,
  modelSettings: true,
  addNewCharacters: false,
  systemMessage: false,
  customModels: false,
  addNewPlugins: false,
  importFromOpenAI: false,
  showUsageLimitsMessage: false,
  showChatInfo: false,
  showMultiResponseInfo: false,
  showCostEstimation: false,
  modelParametersSettings: true,
  multiModels: false,
  allowTemporaryChats: false,
  allowDynamicContext: false,
  useContextSummary: true,
  showContextSummary: false,
  externalShare: false,
  useMemory: false
});
let tU = {
  de,
  zhCN,
  vi,
  el,
  fr,
  it,
  ru,
  uk,
  es,
  pt,
  lb
};
let formatLocalizedDate = (e, t) => {
  let r = LocaleCookie_D();
  return DateFnsFormat(e, t, {
    locale: tU[r?.replace("-", "")]
  });
};
let tB = e => Array.from(new Map(e?.flatMap(e => e.tags || []).map(e => [e.name, e])), ([e, t]) => t);
function tG(e) {
  return e.filter(e => ["user", "assistant"].includes(e.role)).filter(e => e.content).map(e => ({
    role: e.role,
    content: e.content
  })).map(e => {
    if (Array.isArray(e.content)) {
      let t = e.content.filter(e => "text" !== e.type).map(e => {
        let t = "";
        return e.metadata?.name ? t += "File " + e.metadata.name : t += "Type: " + e.type, e.metadata?.type && (t += ` (${e.metadata.type})`), t;
      }).map(e => ` - [${e}]`).join("\n");
      return {
        ...e,
        content: e.content.filter(e => "text" === e.type && e.text).map(e => e.text).join("\n") + (t ? `

Attached:
${t}` : "")
      };
    }
    return e;
  });
}
let tj = (e, {
  userPluginSettings,
  idField = "id"
} = {}) => {
  if (!e || !e.userSettings || !Array.isArray(e.userSettings) || !e.userSettings.some(e => e.required)) return true;
  if (!userPluginSettings) return false;
  let o = userPluginSettings[e[idField]] || {};
  for (let t of e.userSettings.filter(e => e.required)) if (!o[t.name]) return false;
  return true;
};
let tF = {
  NONE: "NONE",
  ALL: "ALL",
  WITH_TAGS: "WITH_TAGS"
};
let tV = e => eB.hex(e);
let createShortId = () => NanoIdAndIcon(10);
let handleTextFilename = ({
  text,
  filename,
  type
}) => new File([new Blob([text], {
  type
})], filename, {
  type
});
let tW = ({
  character,
  characterSettings
}) => characterSettings[character.id] && "boolean" == typeof characterSettings[character.id]?.pinned ? characterSettings[character.id].pinned : character.pinned;
let tH = "u" < typeof navigator || (navigator.userAgent || navigator.vendor || window.opera || "").includes("TypingMindMac");
let tz = ["alloy", "echo", "fable", "onyx", "nova", "shimmer"];
async function tK() {
  let e = (await Storage_T().entries()).map(([e, t]) => e);
  await Storage_T().delMany(e);
}
let tQ = {
  elevenStability: 0.75,
  elevenClarity: 0.75,
  elevenVoice: "EXAVITQu4vr4xnSDxMaL",
  elevenModelID: ChatStorageSection4.z,
  openAISpeechVoice: tz[0],
  openAISpeechModel: "tts-1",
  openAISpeechSpeed: 1,
  browserVoiceRate: 1,
  browserVoicePitch: 1,
  autoSpeech: false
};
let tJ = e => e?.replace(/<(FILE_ATTACHMENT|FILE_CONTENT)\b[^>]*>.*?<\/\1>/gs, "");
let tX = () => {
  try {
    return window.self !== window.top;
  } catch (error) {
    return true;
  }
};
let asArray = e => Array.isArray(e) ? e : [];
let hueToColor = ({
  hue,
  level = 5,
  format = "string",
  saturation = 76
}) => "string" === format ? `hsl(${hue}deg ${saturation}% ${level}%)` : {
  h: hue,
  s: saturation,
  l: level
};
let tZ = ({
  hue
}) => hue === ApplicationConstants_b ? ApplicationConstants_M : `hsl(${hue}deg 60% 37%)`;
let t0 = 221;
let resourceTypes = {
  CHAT: "CHAT",
  PROMPT: "PROMPT",
  CHARACTER: "CHARACTER",
  PLUGIN: "PLUGIN",
  BLOB: "BLOB",
  KB: "KB",
  RECENTLY_DELETED: "RECENTLY_DELETED"
};
let t1 = {
  CHAT: "Chats",
  PROMPT: "Prompts",
  CHARACTER: "Agents",
  PLUGIN: "Plugins",
  BLOB: "Files",
  KB: "KB",
  RECENTLY_DELETED: "Recently deleted"
};
let t5 = {
  CHAT: {
    id: "8Q-lLG"
  },
  PROMPT: {
    id: "Qmr3jO"
  },
  CHARACTER: {
    id: "8Uv5e6"
  },
  PLUGIN: {
    id: "ohUJJM"
  },
  BLOB: {
    id: "sER-bs"
  },
  KB: {
    id: "FIkhWn"
  },
  RECENTLY_DELETED: {
    id: "lQhbeI"
  }
};
let t3 = {
  CHAT: {
    id: "5j4DOc"
  },
  PROMPT: {
    id: "Ad1kG_"
  },
  CHARACTER: {
    id: "ftfADk"
  },
  PLUGIN: {
    id: "eTB1Zi"
  },
  BLOB: {
    id: "49BbAW"
  },
  KB: {
    id: "MwRsd_"
  },
  RECENTLY_DELETED: {
    id: "y3o7dq"
  }
};
let shareTypes = {
  CHAT: "CHAT",
  CHARACTER: "CHARACTER",
  PLUGIN: "PLUGIN",
  ARTIFACT: "ARTIFACT"
};
import { normalizeUserProfiles } from "./migrations/normalizeUserProfiles.jsx";
let ChatUtilitiesView = e => `
<USER_PROFILE name="${e?.name}">
<DESCRIPTION>
This is the profile of the current user you are talking with. Use the information in this profile to personalize the conversation where needed.
</DESCRIPTION>
<PROFILE_DETAILS>
${e.information || "(Empty)"}
</PROFILE_DETAILS>
<RESPONSE_INSTRUCTION>
${e.customInstruction || "(Empty)"}
</RESPONSE_INSTRUCTION>
</USER_PROFILE>
`;
let t7 = e => e >= 1e6 ? `${(e / 1e6).toFixed(0)}M` : e >= 1e3 ? `${(e / 1e3).toFixed(0)}K` : e;
let t9 = async () => {
  let e = tryParseJson(Storage_o().getItem("TM_useDarkTheme"));
  null !== e && (Storage_o().setItem("TM_useThemeMode", JSON.stringify(e ? "dark" : "light")), Storage_o().removeItem("TM_useDarkTheme"));
};
let handleArgsToolInfo = ({
  args,
  toolInfo
}) => {
  let r;
  if (!args) return "";
  try {
    r = JSON.parse(args);
  } catch (error) {}
  return r ? toolInfo?.id === ApplicationConstants_d ? r.documentName?.trim() || "" : Object.keys(r).map(e => JSON.stringify(r[e])).join(", ") : `(${args.length}) ` + args;
};
let handlePluginFunctionPluginResponse = ({
  pluginFunction,
  pluginResponse
}) => {
  let r = "content_blocks" === pluginFunction.outputType;
  if (pluginResponse?._TM_CUSTOM_OUTPUT && !r) {
    if (pluginResponse?.type === "markdown") return {
      outputType: "render_markdown",
      response: pluginResponse?.data
    };
    if (pluginResponse?.type === "html") return {
      outputType: "render_html",
      response: pluginResponse.data?.source
    };
  }
  return {
    outputType: pluginFunction.outputType || "respond_to_ai",
    response: pluginResponse
  };
};
let rr = e => {
  let t = e?.pluginResponse;
  return t && void 0 === t.data ? "respond_to_ai" === t.type ? Array.isArray(e.content) ? {
    content: e.content
  } : e.content : void 0 : t?.data;
};
function ro(e) {
  if (!Array.isArray(e)) throw Error("Invalid User Settings: JSON string must be an array");
  for (let t = 0; t < e.length; t++) {
    if ("string" != typeof e[t].name) throw Error('Invalid User Settings: One of the setting\'s "name" parameter does not exists or is not a string');
    if ("string" != typeof e[t].label) throw Error('Invalid User Settings: One of the setting\'s "label" parameter does not exists or is not a string');
    if (e[t].type && "string" != typeof e[t].type) throw Error('Invalid User Settings: One of the setting\'s "type" parameter does not exists or is not a string');
    if (e[t].type && !["text", "password", "number", "email", "enum"].includes(e[t].type)) throw Error('Invalid User Settings: One of the setting\'s "type" parameter is not valid. It must be "text", "password", "number", "email" or "enum"');
  }
  return true;
}
function cloneValue(e) {
  return "u" > typeof structuredClone ? structuredClone(e) : JSON.parse(JSON.stringify(e));
}
let rn = e => e && Array.isArray(e) ? e.filter(e => "clear-context" !== e.type).map(e => `${tR(e.role)}: ${getMessageText(e.content) || ""}
`).join("\n") : "";
import { handleKeyAsNewDevice } from "./ChatUtilitiesParts/handleKeyAsNewDevice.jsx";
import { processMessages } from "./ChatUtilitiesParts/processMessages.jsx";
let rs = e => "object" == typeof e && "tool" === e.role && ("markdown" === e.format || e.pluginResponse?.type === "markdown" || "html" === e.format || e.pluginResponse?.type === "html" || e.pluginResponse?.type === "render_markdown" || e.pluginResponse?.type === "render_html");
let isWideViewport = () => window.innerWidth > 768;
let rd = e => {
  let t = !e.managed || e.managed && e.allowUserAPIKey && e.requireLicenseKey;
  return {
    showAPIKeysButton: !e.managed || e.managed && e.allowUserAPIKey,
    showLicenseKeyButton: t
  };
};
new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "usd"
});
let rl = e => {
  try {
    let hash = new URL(e).hash;
    if (!hash.startsWith("#chat=")) return {
      chatId: null,
      messageId: null
    };
    let [r, o] = hash.substring(1).split("&"),
      a = r.split("=")[1],
      n = new URLSearchParams(o).get("messageId");
    return {
      chatId: a,
      messageId: n
    };
  } catch (error) {
    return console.error("Error parsing URL:", error), {
      chatId: null,
      messageId: null
    };
  }
};
let rc = () => `${window.location.origin}`;
let rm = [{
  name: "variableName1",
  label: "Variable Name 1",
  description: "This value will be provided by the user and passed to the plugin function when called",
  required: true
}, {
  name: "varibaleName2",
  label: "Variable Name 2",
  description: "This value will be provided by the user and passed to the plugin function when called",
  type: "password",
  required: true
}];
let rg = () => {
  let e = "new_plugin_id_" + Math.floor(1e8 * Math.random());
  return {
    uuid: UuidUtilities_f2(),
    id: e,
    title: "New Plugin",
    overviewMarkdown: `## New Plugin

Describe your plugin here`,
    userSettings: "",
    syncedAt: null,
    createdAt: new Date(),
    pluginFunctions: [rf()]
  };
};
let rh = {
  type: "function",
  name: "get_weather",
  description: "Retrieves current weather for the given location.",
  parameters: {
    type: "object",
    properties: {
      location: {
        type: "string",
        description: "City and country e.g. Bogotá, Colombia"
      },
      units: {
        type: "string",
        enum: ["celsius", "fahrenheit"],
        description: "Units the temperature will be returned in."
      }
    },
    required: ["location", "units"],
    additionalProperties: false
  },
  strict: true
};
let rf = () => ({
  id: UuidUtilities_f2(),
  name: "New function",
  implementationType: "javascript",
  outputType: "respond_to_ai",
  code: 'function get_weather() { return "Sunny"; }',
  openaiSpec: rh
});
let parameterGroups = {
  global: ["temperature", "presencePenalty", "frequencyPenalty", "topP", "topK", "maxTokens", "contextLimit", "safetySettings", "promptCachingEnabled", "reasoningEffort", "imageSize"],
  openai: ["temperature", "presencePenalty", "frequencyPenalty", "topP", "maxTokens", "contextLimit", "reasoningEffort"],
  "openai-response-api": ["temperature", "presencePenalty", "frequencyPenalty", "topP", "maxTokens", "contextLimit", "reasoningEffort"],
  claude: ["temperature", "topP", "topK", "maxTokens", "contextLimit", "promptCachingEnabled", "reasoningEffort"],
  "bedrock-claude": ["temperature", "topP", "topK", "maxTokens", "contextLimit", "promptCachingEnabled", "reasoningEffort"],
  gemini: ["temperature", "topP", "topK", "maxTokens", "safetySettings", "contextLimit", "promptCachingEnabled", "reasoningEffort"]
};
let ChatUtilitiesView2 = e => e.map(e => ["", `<TRAINING_FILE name="${e.metadata?.name}">`, e.text, "</TRAINING_FILE>\n"].join("\n")).join("\n");
let speechRecognitionProviders = {
  BROWSER: "browser",
  OPENAI_WHISPER: "whisper",
  GROQ_WHISPER: "groq-whisper",
  AZURE_WHISPER: "azure-whisper"
};
let rx = () => {
  let e = new UaParserJs.default(navigator.userAgent).getBrowser().name || "";
  return /Safari/i.test(e);
};
let rk = e => e.toLowerCase().replace(/[\s-()]+/g, "");
let rw = (e, t) => {
  if (!e?.length || !t?.trim()) return e;
  let r = t.trim().split(/\s+/).filter(Boolean).map(e => rk(e)),
    o = rk(t);
  return e.filter(e => {
    let t = rk(e.title || "");
    return r.every(e => t.includes(e));
  }).map(e => {
    let t = +!!rk(e.title || "").includes(o);
    return {
      model: e,
      score: t
    };
  }).sort((e, t) => t.score - e.score).map(e => e.model);
};
import { handleQueryData } from "./ChatUtilitiesParts/handleQueryData.jsx";
import { uploadChatFile } from "./ChatUtilitiesParts/uploadChatFile.jsx";
import { collectMatchingResourceIds } from "./ChatUtilitiesParts/collectMatchingResourceIds.jsx";
let chatTitlePrompt = "Generate a short and relevant title for this chat based on the user message. You must strictly answer with only the title, no other text is allowed. If the chat messages are not sufficient to understand the context, use the first few words of the user message as the title.";
let rP = [{
  name: "Capterra",
  smallLogo: "/assets/landing-page/capterra-small-logo.png",
  badge: "/assets/capterra-badge.webp",
  darkBadge: "/assets/capterra-badge-dark.webp",
  stars: 5
}, {
  name: "Product Hunt",
  smallLogo: "/assets/product-hunt-logo.webp",
  badge: "/assets/producthunt-badge.webp",
  darkBadge: "/assets/producthunt-badge-dark.webp",
  stars: 4.9
}, {
  name: "Setapp",
  smallLogo: "/assets/setapp-144x144.png",
  badge: "/assets/setapp-badge.webp",
  darkBadge: "/assets/setapp-badge-dark.webp",
  stars: 4.5
}, {
  name: "TrustPilot",
  smallLogo: "/assets/trustpilot.svg",
  badge: "/assets/trustpilot-badge.webp",
  darkBadge: "/assets/trustpilot-badge-dark.webp",
  stars: 4.6
}];
let rR = e => {
  if (!e) return {
    shouldQueryTrainingData: false,
    tags: []
  };
  let t = e.trainingDataAcessibility === tF.WITH_TAGS,
    r = Array.isArray(e.trainingDataTags) ? e.trainingDataTags.filter(e => "string" == typeof e).map(e => e.trim()).filter(Boolean) : [],
    o = t ? r : void 0,
    a = 0 === r.length;
  return {
    shouldQueryTrainingData: e.trainingDataAcessibility !== tF.NONE && !(t && a),
    tags: o
  };
};
let rO = () => {
  let e = [];
  return {
    exec: t => {
      if ("function" != typeof t) throw Error("exec must be called with a function");
      if ("AsyncFunction" === t.constructor.name) throw Error("Async functions are not supported");
      try {
        let r = t();
        if ("function" != typeof r && void 0 !== r) throw Error(`Function "${t.name}" must return another function or undefined. Got ${typeof r} instead (${JSON.stringify(r)})`);
        r && e.push(r);
      } catch (error) {
        console.error("safe executor error ", error), captureException(error);
      }
    },
    returnValues: e
  };
};
function rC(e, t = 100, r = 1e4) {
  window._functionCallMonitor || (window._functionCallMonitor = {}), window._functionCallMonitor[e] || (window._functionCallMonitor[e] = {
    callHistory: [],
    totalCalls: 0
  });
  let o = window._functionCallMonitor[e],
    a = Date.now();
  for (o.callHistory.push(a), o.totalCalls++; o.callHistory.length > 0 && o.callHistory[0] < a - r;) o.callHistory.shift();
  if (o.callHistory.length > t) throw Error(`Potential infinite loop detected: '${e}' was called more than ${t} times in ${r / 1e3} seconds (total calls: ${o.totalCalls})`);
}
function rE(e) {
  let t = e?.outputCustomInstructions;
  return "string" == typeof t ? t.trim() : "";
}
let rL = ["outputTone", "outputLanguage", "outputStyle", "outputFormat", "outputCustomInstructions"];
function r_(e) {
  let t = Object.fromEntries(rL.map(t => [t, e?.[t]]).filter(([, e]) => "string" == typeof e && e.trim()));
  return Object.keys(t).length ? t : null;
}
function rM(e) {
  return Object.values(r_(e) || {}).reduce((e, t) => e + t.trim().length, 0);
}
function rU(e, t) {
  if (!t?.trim()) return e;
  let content = e.content;
  if ("string" == typeof content) return {
    ...e,
    content: content + "\n\n" + t
  };
  if (!Array.isArray(content)) return e;
  let o = content.findLastIndex(e => "text" === e.type);
  return -1 === o ? {
    ...e,
    content: [...content, {
      type: "text",
      text: t.trim()
    }]
  } : {
    ...e,
    content: content.map((e, r) => r === o ? {
      ...e,
      text: e.text + "\n\n" + t
    } : e)
  };
}
let rA = e => t => e.reduce(async (e, t) => t(await e), t);
import { createCharacterAvatarPaths } from "./ChatUtilitiesParts/characterAvatarPaths.jsx";
let characterAvatarPaths = createCharacterAvatarPaths();
function rG(e, t) {
  if (e.length !== t.length) return true;
  if (0 === e.length) return false;
  let r = new Map();
  for (let t of e) if (!t || null == t.id || null == t.updatedAt) return console.warn("Malformed chat object detected in oldChats during comparison:", t), true;else r.set(t.id, t.updatedAt);
  for (let e of t) if (!e || null == e.id || null == e.updatedAt) return console.warn("Malformed chat object detected in newChats during comparison:", e), true;else {
    let t = r.get(e.id);
    if (void 0 === t) return true;
    let o = new Date(t).getTime(),
      a = new Date(e.updatedAt).getTime();
    if (isNaN(o) || isNaN(a)) {
      if (console.warn("Invalid Date format encountered during comparison:", {
        oldUpdatedAt: t,
        newUpdatedAt: e.updatedAt
      }), String(t) !== String(e.updatedAt)) return true;
    } else if (o !== a) return true;
  }
  return false;
}
function isMacOS() {
  return window.navigator.userAgentData ? "macOS" === window.navigator.userAgentData.platform : window.navigator.userAgent.includes("Mac OS X");
}
let rF = (e, t) => {
  if (!e?.length || !t?.trim()) return e;
  let r = t.trim().split(/\s+/).filter(Boolean).map(e => rk(e)),
    o = rk(t);
  return e.filter(e => {
    let t = rk(e.title || ""),
      o = rk(e.description || ""),
      a = rk(e.id || "");
    return r.every(e => t.includes(e) || o.includes(e) || a.includes(e));
  }).map(e => {
    let t = rk(e.title || ""),
      r = rk(e.description || "");
    return {
      plugin: e,
      score: t.includes(o) || r.includes(o) ? 1 : 0
    };
  }).sort((e, t) => t.score - e.score).map(e => e.plugin);
};
let rV = e => "string" != typeof e ? e : e.replace(/[\\"\u0000-\u001F\u2028\u2029]/g, function (e) {
  switch (e) {
    case '"':
      return '\\"';
    case "\\":
      return "\\\\";
    case "\b":
      return "\\b";
    case "\f":
      return "\\f";
    case "\n":
      return "\\n";
    case "\r":
      return "\\r";
    case "	":
      return "\\t";
    case "\u2028":
      return "\\u2028";
    case "\u2029":
      return "\\u2029";
    default:
      return "\\u" + ("0000" + e.charCodeAt(0).toString(16)).slice(-4);
  }
});
function rq() {
  Array.prototype.findLastIndex || (Array.prototype.findLastIndex = function (e) {
    if (this == null) throw TypeError("Array.prototype.findLastIndex called on null or undefined");
    if ("function" != typeof e) throw TypeError("callback must be a function");
    let t = Object(this),
      r = t.length >>> 0;
    for (let o = r - 1; o >= 0; o--) if (e(t[o], o, t)) return o;
    return -1;
  });
}
let rN = 200;
let rW = 1;
function ChatUtilitiesView3(e) {
  return {
    uuid: e.uuid,
    createdAt: e.createdAt,
    role: "assistant",
    content: (e.responses || []).map(t => [`[System: the conversation continued in parallel with ${e.responses.length} models]`, "", `<response from="${t.model}">`, t.messages.map(e => [`${e.role}:`, ["user", "assistant"].includes(e.role) ? getMessageText(e?.content) : `[Unsupported content from ${e.role}]`].join("\n")).join("\n\n---\n\n"), "</response>"].join("\n")).join("\n\n")
  };
}
function handleHistoryMessagesResponseID({
  historyMessages,
  responseID
}) {
  return historyMessages.map(e => "tm_multi_responses" !== e.type || e.primaryResponseID ? e : {
    ...e,
    primaryResponseID: responseID
  });
}
function rK(e, t = 350, r = 350, o = 0.8) {
  return new Promise(a => {
    let n = document.createElement("canvas"),
      i = n.getContext("2d"),
      p = new Image();
    p.onload = () => {
      let {
        width,
        height
      } = p;
      width > height ? width > t && (height = height * t / width, width = t) : height > r && (width = width * r / height, height = r), n.width = width, n.height = height, i.drawImage(p, 0, 0, width, height), n.toBlob(a, e.type, o);
    }, p.src = URL.createObjectURL(e);
  });
}
messageActions.map(e => ({
  id: e.id,
  title: e.label
}));
let decryptPayload = (e, t) => {
  let r = e.replace("encrypted-", "");
  return r = r.substring(0, r.length - 5), CryptoJsAes.default.decrypt(r, t).toString(CryptoJsEncUtf8.default);
};
let rJ = (e, t) => {
  let r = CryptoJsAes.default.encrypt(e, t);
  return `encrypted-${r}-${e.slice(-4)}`;
};
let rX = e => {
  if (!e) return [];
  let t = e.function_call || e.tool_calls,
    r = Array.isArray(e.content) && e.content.find(e => "tool_use" === e.type);
  if (!t && !r) return [];
  let o = [];
  if (t) o = e.function_call ? [{
    id: "",
    type: "function",
    function: e.function_call
  }] : e.tool_calls;else if (r) {
    let t = e.content.find(e => "tool_use" === e.type);
    if ("string" == typeof t.input_json_string) return [];
    o = [t].map(e => ({
      id: e.id,
      index: 0,
      type: "function",
      function: {
        name: e.name,
        arguments: JSON.stringify(e.input)
      }
    }));
  }
  return o;
};
let r$ = e => {
  let t = "",
    r = [];
  return e && ("string" == typeof e.content ? t = e.content : Array.isArray(e.content) && e.content.forEach(e => {
    "text" === e.type ? t += e.text + "\n" : e.id && ApplicationConstants_p.includes(e.type) ? r.push({
      id: e.id || "",
      type: e.metadata?.type || "",
      url: e.sync?.url,
      name: e.metadata?.name || "Unknown",
      size: e.metadata?.size || 0,
      localBlobID: e.metadata?.localBlobID
    }) : console.warn("Unsupported content type for plugin:", e.type);
  })), {
    text: t,
    attachments: r
  };
};
let rY = async () => (await ChatStorage_T.getAllChatIDs()).filter(e => !ExampleChatData.chats.map(e => e.chatID).includes(e)).length;
let rZ = async () => {
  let e,
    t = await fetch(resolveApiOrigin() + "/api/cloud/account/passkeys/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + JsCookieJsCookie.get("typingmindcloud_token")
      }
    });
  if (!t.ok) throw Error("Failed to create passkey. Please try again.");
  let r = await t.json();
  try {
    e = await browserSupportsWebAuthnAutofill({
      optionsJSON: r
    });
  } catch (error) {
    if ("InvalidStateError" === error.name) throw Error("Passkey already registered with this device.");
    throw console.error("create passkey failed", error), captureException(error), Error("Failed to create passkey. Please try again.");
  }
  if (!(await fetch(resolveApiOrigin() + "/api/cloud/account/passkeys/verify-register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + JsCookieJsCookie.get("typingmindcloud_token")
    },
    body: JSON.stringify({
      credential: e
    })
  })).ok) throw Error("Failed to verify passkey registration.");
  return true;
};
let r0 = e => Array.isArray(e) ? e.flatMap(e => e?.type === "tool_result" ? r0(e.content) : e?.type === "tm_blob_file" && e.metadata?.fileFormat === "pdf" ? [e] : []) : [];
let r2 = e => {
  let t = 0,
    r = 0;
  for (let o of e) for (let e of r0(o.content)) t += (e.metadata?.size || 0) / 1048576, r += e.metadata?.numPages || 0;
  return {
    totalSizeInMB: t,
    totalSizeInPages: r
  };
};
let r1 = [{
  id: "open-ai-characters",
  title: "AI Agents",
  titleMsg: {
    id: "uHkL3b"
  },
  icon: ChatbotIcon,
  defaultUnpinned: true
}, {
  id: "open-prompt-library",
  title: "Prompt Library",
  titleMsg: {
    id: "MqJtNb"
  },
  icon: ChatStorage_f,
  defaultUnpinned: true
}, {
  id: "open-output-settings",
  title: "Style & Instructions",
  titleMsg: {
    id: "WKm6XW"
  },
  icon: ChatStorage_f7,
  defaultUnpinned: true
}, {
  id: "upload-files",
  title: "Upload Files",
  titleMsg: {
    id: "HAKBY9"
  },
  icon: ChatStorage_f2
}, {
  id: "voice-input",
  title: "Send Audio",
  titleMsg: {
    id: "DyDm_B"
  },
  icon: MicrophoneIcon,
  shortcutID: "openVoiceInput"
}, {
  id: "open-editor",
  title: "Open Editor",
  titleMsg: {
    id: "-2KIdc"
  },
  icon: ChatStorage_f3,
  defaultUnpinned: true
}, {
  id: "toggle-kb",
  title: "Knowledge Base",
  titleMsg: {
    id: "yWH3P0"
  },
  icon: ClockSearchAndUtilityIcons_f4,
  isToggle: true,
  defaultUnpinned: true
}, {
  id: "toggle-thinking",
  title: "Thinking Mode",
  titleMsg: {
    id: "3wI2Ns"
  },
  icon: ClockSearchAndUtilityIcons_f5,
  isToggle: true
}, {
  id: "toggle-background-mode",
  title: "Background Mode",
  titleMsg: {
    id: "jXHzTv"
  },
  icon: ClockSearchAndUtilityIcons,
  note: {
    id: "LBPV2S"
  },
  isToggle: true,
  defaultUnpinned: true
}];
let r5 = r1.filter(e => e.defaultUnpinned).map(e => e.id);
let r3 = e => ({
  name: "TypingMind",
  title: "TypingMind - All-in-one AI Workspace",
  version: ChatStorage_f8 || "1.0.0",
  redirectURI: e ? (RuntimeEnvironment_o() ? "http://localhost:9571" : ((e, {
    allowCustomDomain = true
  } = {}) => {
    let r,
      o = "https";
    if (e) {
      if (e.hostname && (allowCustomDomain || ChatStorageSection2.f)) "localhost" === (r = e.hostname).split(":")[0] && (o = "http");else {
        let t = RuntimeEnvironment_o() ? SharedEnvironment.sharedEnv.INSTANCE_BASE_HOSTNAME || "typingcloud.local:18151" : RuntimeEnvironment_l();
        r = `${e.subdomain}.${t}`;
      }
    } else {
      let uRL = new URL(RuntimeEnvironment_T());
      o = uRL.protocol.replace(":", ""), r = uRL.host;
    }
    return `${o}://${r}`;
  })(e)) + "/oauth/callback" : RuntimeEnvironment_o() ? "http://localhost:8151" : window.location.origin,
  protocolVersion: "2025-06-18"
});
let r4 = (e, t) => {
  if (!e || !t?.expires_in) return null;
  let expires_in = t.expires_in;
  return expires_in <= 0 ? null : new Date(new Date(e).getTime() + 1e3 * expires_in).toISOString();
};
let r6 = e => (e || []).map(e => ({
  id: e.id,
  uuid: e.id,
  sourceUUID: null,
  title: e.name,
  iconURL: e.iconURL,
  overviewMarkdown: e.description || "",
  enabled: e.enabled,
  emoji: null,
  isServerPlugin: true,
  hideUsageInUserConversation: void 0 !== e.hideUsageInUserConversation && e.hideUsageInUserConversation,
  turnedOnByDefault: void 0 !== e.turnedOnByDefault && e.turnedOnByDefault,
  userSettings: null,
  mcpHttpPlugin: true,
  createdAt: e.createdAt || new Date(),
  pluginFunctions: [{
    id: "func_" + e.id,
    name: "MCP HTTP",
    implementationType: "mcp_http",
    outputType: "respond_to_ai",
    mcpConnectionID: e.id,
    disabledToolNames: e.disabledToolNames || []
  }],
  pluginType: "PLUGIN_TYPE_MCP_HTTP"
}));
let getProviderTools = () => providerToolDefinitions.filter(e => !e.hidden).map(e => ({
  id: v5(e.id, eF),
  uuid: v5(e.id, eF),
  sourceUUID: null,
  title: e.name,
  iconURL: e.iconURL,
  overviewMarkdown: e.description || "",
  enabled: true,
  emoji: null,
  isServerPlugin: true,
  hideUsageInUserConversation: false,
  turnedOnByDefault: false,
  userSettings: null,
  mcpHttpPlugin: true,
  createdAt: new Date("2025-01-01"),
  pluginFunctions: [],
  pluginType: "PLUGIN_TYPE_PROVIDER_TOOL",
  providerToolID: e.id
}));
let r7 = async (e, t = {}) => {
  let r = RuntimeEnvironment_u();
  return await fetch(r + "/api/mcp-connect/fetch", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + JsCookieJsCookie.get("typingmindcloud_token")
    },
    body: JSON.stringify({
      url: e,
      options: t
    })
  });
};
let defaultModelParameters = {
  temperature: null,
  presencePenalty: null,
  frequencyPenalty: null,
  topP: null,
  topK: null,
  maxTokens: null,
  safetySettings: null,
  reasoningEffort: null,
  promptCachingEnabled: true,
  contextLimit: 0,
  extraModelParamsEnabled: false,
  imageSize: null
};
let oe = async (e, {
  shouldUpload,
  uploadEndpoint
} = {}) => {
  if (!e) return null;
  let o = cloneValue(e);
  o.id = UuidUtilities_f2();
  try {
    if (e?.metadata?.base64) {
      let t = AttachmentContentBuilders_F(e.metadata.base64, e.metadata.name),
        r = new Blob([t], {
          type: e.metadata.type
        });
      await ChatStorage_y({
        id: o.id,
        blob: r
      }), o.metadata.localBlobID = o.id, o.metadata.base64 = void 0;
    }
    if (e?.metadata?.localBlobID) {
      let t = await ChatStorage_W(e.metadata.localBlobID);
      if (!t) return null;
      await ChatStorage_y({
        id: o.id,
        blob: t
      }), o.metadata = {
        ...(o.metadata || {}),
        localBlobID: o.id
      }, o.sync = null;
    }
    if (e?.sync?.url) {
      let t = await PresignedResourceFetch_p(e.sync.url);
      if (!t) return null;
      let r = UuidUtilities_f2();
      await ChatStorage_y({
        id: r,
        blob: t
      }), o.metadata = {
        ...(o.metadata || {}),
        localBlobID: r
      }, o.sync = null;
    }
    if (shouldUpload) {
      let e = await ChatStorage_W(o.metadata.localBlobID),
        t = new File([e], o.metadata?.name || `file_${o.metadata.localBlobID}`, {
          type: e.type
        }),
        {
          blobURL,
          errorMessage,
          error,
          blobID
        } = await uploadChatFile({
          file: t,
          uploadEndpoint
        });
      if (error) throw console.error("Failed to upload cloned attachment", errorMessage, error), Error("Failed to upload cloned attachment: " + errorMessage);
      o.metadata.localBlobID = void 0, o.sync = {
        blobID,
        at: new Date(),
        url: blobURL
      };
    }
    return o;
  } catch (error) {
    throw console.error("Failed to clone training file attachment", error, e), error;
  }
};
let handleMessagesPercentageToCompress = ({
  messages,
  percentageToCompress = 0.7
}) => {
  if (!messages || 0 === messages.length) return {
    messages: [],
    endingMessageUUID: null,
    summarizedMessagesCount: 0
  };
  let r = Math.floor(messages.length * percentageToCompress),
    o = messages.slice(0, r + 1);
  for (; o.length > 0 && "assistant" !== o[o.length - 1].role;) o.pop();
  let a = o.length > 0 ? o[o.length - 1].uuid : null,
    n = messages.slice(0, o.length).map(e => e.appliedContextSummary?.summarizedMessagesCount || 1).reduce((e, t) => e + t, 0);
  return {
    messages: o,
    endingMessageUUID: a,
    summarizedMessagesCount: n
  };
};
function or(e, t) {
  return !!e && (e.uuid === ToolboxSection6.f.uuid || "PROVIDER_WEB_SEARCH" === e.providerToolID || "get_web_search_results" === e.id || "gpt_image_editor" === e.id || "get_calculation_result" === e.id || t);
}
export { ChatUtilitiesSection1, ChatUtilitiesApi };
export { SharedEnvironmentApi, publicKeyBytes, eA, eZ, eY, getMessageText, tryParseJson, jsonByteLength, examplesFolderId, e3, ProviderCatalogApi, e7, UuidUtilitiesApi, AttachmentContentBuildersApi, formatBytes, ChatStorageSection8, rY, tk, messageActions, ChatStorageSection3, tC, cloneValue };
export { joinClassNames, characterAvatarPaths, tF as $N, rq as fi, keyboardShortcuts, isMacOS, ChatUtilitiesView3, e6 as hc, isChatFeatureEnabled, migrateDefaultModel, migrateUserCharacters, tn as g0, ti as s1, tu as Ic, migrateChatList, migrateFolderList, migrateAnthropicEndpoint, normalizeUserProfiles, migrateUserProfileHistory, t9 as tf, migrateSearchKeyToPlugin, tS as Ms, migrateFolderChatIds, restoreBuiltInAgentTypes, migrateCustomModels, migrateBlobStorage, migrateChatAgentReferences, migrateDefaultModelParameters, migrateProviderSettings, migrateInstalledModelIds, migrateMessageAnnotations, removeUnusedOpenRouterImages, normalizeChats, resolveApiOrigin, formatLocalizedDate, md5Hash, defaultModelId, rg as A$, speechRecognitionProviders, createSerialQueue, defaultSystemPrompt, defaultUnpinnedActions, suggestedModelIds, chatTitlePrompt, rN as VI, rW as FA, t0 as zB, tk as qk, uploadChatFile, defaultExportSelections, exceedsStorageAllowance, buildSyncChangeSet, tK as ff, e7 as w0, e3 as V, collectMatchingResourceIds, defaultModelParameters, t1 as CE, resourceTypes, getApiOrigin, t5 as rZ, t3 as T4, rZ as hq, shareTypes, tQ as rg, parameterGroups, oe as wq, isWideViewport, tW as q0, rE as tc, rs as B5, r5 as hV, rO as u7, rl as h7, rM as Uj, rC as _3, rx as RW, handleHistoryMessagesResponseID, r_ as pC, rX as ON, e9 as TP, tG as jH, tV as aF, r1 as aq, asArray, tI as Jc, handleTextFilename, createShortId, hueToColor, tZ as f7, rG as ZI, tB as xP, tX as ca, verifyLicenseToken, handleKeyAsNewDevice, tH as iy, tr as JV, tR as O7, decryptPayload, rF as ZL, rP as LT, getProviderTools, rY as mt, rw as Qg, or as Al, tj as Lk, rn as q$, rd as uN, handleArgsToolInfo, rR as Xl, rA as S1, rr as o_, handleQueryData, handlePluginFunctionPluginResponse, r$ as T8, rU as r1, handleMessagesPercentageToCompress, providerToolDefinitions, ro as eN, rh as pz, rJ as o8, r6 as iE, rK as wP, tz as ow, ChatUtilitiesView2, ChatUtilitiesView, rV as JU, r3 as t5, r4 as Xp, r7 as ju, rc as sz, t7 as QS, eG as nG, rm as Ev, rf as iB, processMessages, r2 as XP };
export { eg as w, ec as y, em as C };
export { eb as Z, ChatUtilities_d, eh as r, eC as Y, eP as W, eO as K, ChatUtilities_m, ChatUtilities_c, ChatUtilities_$, ChatUtilities_A, ChatUtilities_O, ef as s, ChatUtilities_P, ChatUtilities_U, ChatUtilities_i, ChatUtilities_I, ChatUtilities_f };
