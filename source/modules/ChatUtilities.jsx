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
import { resolveStoredLocale } from "./LocaleCookie.jsx";
import * as Lodash from "lodash";
import * as Md5 from "md5";
import * as PapaparseImport from "papaparse";
import * as UaParserJs from "ua-parser-js";
import { StackedCopyIcon } from "./icons/ClockSearchAndUtilityIcons.jsx";
import { LightbulbIcon } from "./icons/ClockSearchAndUtilityIcons.jsx";
import { BookmarkBookIcon } from "./ChatStorage.jsx";
import { PaperclipIcon } from "./ChatStorage.jsx";
import { PencilLineIcon } from "./ChatStorage.jsx";
import { MagicWandIcon } from "./ChatStorage.jsx";
import { APP_VERSION } from "./ChatStorage.jsx";
import { BuiltInPluginCatalogApi as BuiltInPluginCatalogApiImport } from "./data/BuiltInPluginCatalog.jsx";
import { chatStorage } from "./ChatStorage.jsx";
import { ChatStorageSection4 as ChatStorageSection4Import } from "./ChatStorage.jsx";
import { ChatStorageSection3 as ChatStorageSection3Import } from "./ChatStorage.jsx";
import { AttachmentContentBuildersApi as AttachmentContentBuildersApiImport } from "./attachments/AttachmentContentBuilders.jsx";
import { dataUrlToFile } from "./attachments/AttachmentContentBuilders.jsx";
import { ChatStorageSection2 as ChatStorageSection2Import } from "./ChatStorage.jsx";
import { ChatStorageSection8 as ChatStorageSection8Import } from "./ChatStorage.jsx";
import { saveBlob, getBlob } from "./ChatStorage.jsx";
import { ToolboxApi as ToolboxApiImport } from "./Toolbox.jsx";
import {
  getLocalStorage,
  isUsingLocalStorageFallback,
  getAppStorage,
} from "./Storage.jsx";
import { UuidUtilitiesApi as UuidUtilitiesApiImport } from "./state/UuidUtilities.jsx";
import { uuidv4 } from "./state/UuidUtilities.jsx";
import { v5 } from "uuid";
import {
  BRAND_HUE,
  BRAND_COLOR,
  READ_KB_DOCUMENT_PLUGIN_ID,
  SYNCABLE_BLOCK_TYPES,
} from "./state/ApplicationConstants.jsx";
import { fetchPresignedBlob } from "./attachments/PresignedResourceFetch.jsx";
import { ProviderCatalogApi as ProviderCatalogApiImport } from "./ProviderCatalog.jsx";
import { builtInModels, modelPricing } from "./ProviderCatalog.jsx";
import "./attachments/Base64DataUrlParser.jsx";
import { SharedEnvironmentApi as SharedEnvironmentApiImport } from "./state/SharedEnvironment.jsx";
import SharedEnvironment from "./state/SharedEnvironment.jsx";
import JsYamlJsYaml from "js-yaml";
import {
  DOCUMENT_FILE_FORMAT,
  getFileFormatFromMimeType,
} from "./attachments/FileFormatAndMimeUtilities.jsx";
import { ToolboxSection6 as ToolboxSection6Import } from "./Toolbox.jsx";
import {
  getCloudUrl,
  getInstanceBaseHostname,
  getIndividualAppUrl,
  getMcpConnectOrigin,
} from "./state/RuntimeEnvironment.jsx";
import { isDevelopment } from "./state/RuntimeEnvironment.jsx";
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
    return TRAINING_DATA_ACCESSIBILITY;
  },
  get T4() {
    return RESOURCE_TYPE_LABEL_MESSAGES;
  },
  get CE() {
    return DATA_TYPE_LABELS;
  },
  get rZ() {
    return DATA_TYPE_LABEL_MESSAGES;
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
    return DEFAULT_HIDDEN_INPUT_ACTIONS;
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
    return DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD;
  },
  get FA() {
    return DEFAULT_QUEUE_DELAY_SECONDS;
  },
  get zB() {
    return DEFAULT_SIDEBAR_COLOR_HUE;
  },
  get rg() {
    return DEFAULT_SPEECH_SETTINGS;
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
    return DEFAULT_FUNCTION_SPEC;
  },
  get Ev() {
    return EXAMPLE_USER_SETTINGS;
  },
  get aq() {
    return SIDEBAR_NAV_ITEMS;
  },
  get ow() {
    return OPENAI_SPEECH_VOICES;
  },
  get LI() {
    return providerToolDefinitions;
  },
  get shareTypes() {
    return shareTypes;
  },
  get LT() {
    return REVIEW_SITE_BADGES;
  },
  get V() {
    return SYNC_SECTIONS;
  },
  get speechRecognitionProviders() {
    return speechRecognitionProviders;
  },
  get vx() {
    return processMessages;
  },
  get r1() {
    return appendTextToMessage;
  },
  get hc() {
    return estimatePromptCostUSD;
  },
  get Xp() {
    return computeTokenExpiryDate;
  },
  get isChatFeatureEnabled() {
    return isChatFeatureEnabled;
  },
  get Al() {
    return isPluginAllowed;
  },
  get O7() {
    return capitalize;
  },
  get _3() {
    return rC;
  },
  get B5() {
    return isHtmlOrMarkdownToolMessage;
  },
  get ZY() {
    return handleKeyAsNewDevice;
  },
  get XP() {
    return summarizeAttachmentSizes;
  },
  get joinClassNames() {
    return joinClassNames;
  },
  get ff() {
    return clearAllStorageEntries;
  },
  get wq() {
    return uploadAttachment;
  },
  get ZI() {
    return haveChatsChanged;
  },
  get q$() {
    return formatMessagesAsTranscript;
  },
  get T8() {
    return extractPluginInput;
  },
  get jH() {
    return toPlainChatMessages;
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
    return registerPasskey;
  },
  get u7() {
    return createSyncExecutor;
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
      if (
        "object" != typeof t ||
        null === t ||
        "object" != typeof r ||
        null === r
      )
        return t === r;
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
    return encryptSecret;
  },
  get JU() {
    return escapeJsonString;
  },
  get asArray() {
    return asArray;
  },
  get ju() {
    return mcpConnectFetch;
  },
  get ic() {
    return collectMatchingResourceIds;
  },
  get S1() {
    return pipeAsync;
  },
  get formatBytes() {
    return formatBytes;
  },
  get QS() {
    return formatTokenCount;
  },
  get formatLocalizedDate() {
    return formatLocalizedDate;
  },
  get normalizeChats() {
    return normalizeChats;
  },
  get A$() {
    return createNewPlugin;
  },
  get iB() {
    return createNewFunction;
  },
  get Xl() {
    return getTrainingDataQuery;
  },
  get SH() {
    return buildSyncChangeSet;
  },
  get f7() {
    return getHueBackgroundColor;
  },
  get mt() {
    return countUserChats;
  },
  get sz() {
    return getOAuthCallbackURL;
  },
  get resolveApiOrigin() {
    return resolveApiOrigin;
  },
  get Jc() {
    return buildFolderTree;
  },
  get uN() {
    return getApiKeyButtonVisibility;
  },
  get t5() {
    return getOAuthClientMetadata;
  },
  get pC() {
    return pickOutputSettings;
  },
  get tc() {
    return getOutputCustomInstructions;
  },
  get Uj() {
    return countOutputSettingsChars;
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
    return nameToHexColor;
  },
  get getMessageText() {
    return getMessageText;
  },
  get PY() {
    return handleArgsToolInfo;
  },
  get ON() {
    return getToolCallsFromMessage;
  },
  get o_() {
    return rr;
  },
  get xP() {
    return uniqueTagsByName;
  },
  get Lk() {
    return hasRequiredPluginSettings;
  },
  get q0() {
    return isAgentPinned;
  },
  get isWideViewport() {
    return isWideViewport;
  },
  get JV() {
    return hasPlanFeature;
  },
  get ca() {
    return isInIframe;
  },
  get iy() {
    return IS_TYPINGMIND_MAC_APP;
  },
  get isMacOS() {
    return isMacOS;
  },
  get Ol() {
    return exceedsStorageAllowance;
  },
  get RW() {
    return isSafariBrowser;
  },
  get nG() {
    return isTouchDevice;
  },
  get iE() {
    return mapServerPlugins;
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
    return migrateUserCharactersToIndexedDB;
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
    return migrateInstalledPluginsToIndexedDB;
  },
  get g0() {
    return migrateUserPromptsToIndexedDB;
  },
  get LZ() {
    return migrateProviderSettings;
  },
  get tf() {
    return migrateDarkThemeToThemeMode;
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
    return migrateUserProfileAPIKeys;
  },
  get h7() {
    return parseChatHash;
  },
  get DN() {
    return handleQueryData;
  },
  get tryParseJson() {
    return tryParseJson;
  },
  get fi() {
    return polyfillFindLastIndex;
  },
  get Ms() {
    return removeLegacyTokenUsage;
  },
  get il() {
    return tJ;
  },
  get wP() {
    return createImageThumbnail;
  },
  get w0() {
    return roundTokenUsage;
  },
  get Qg() {
    return filterByTitleSearch;
  },
  get ZL() {
    return filterByTitleOrDescription;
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
    return accumulateTokenUsage;
  },
  get uploadChatFile() {
    return uploadChatFile;
  },
  get eN() {
    return validateUserSettings;
  },
  get cx() {
    return verifyLicenseToken;
  },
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
let loadJSZip = async () => (await import("jszip")).default;
let readZipEntryAsString = async (e, t) => {
  try {
    let r = new (await loadJSZip())(),
      o = await r.loadAsync(e);
    return await o.file(t).async("string");
  } catch (error) {
    console.error("Error reading file from zip:", error);
    throw Error(`Could not read the file: ${t}`);
  }
};
let loadExportArchive = async (e, t) => {
  let r = new (await loadJSZip())();
  try {
    let files = (await r.loadAsync(e)).files,
      a = {};
    if (files["metadata.json"])
      try {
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
          i =
            n.type ||
            {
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
              gz: "application/gzip",
            }[e.split(".").pop().toLowerCase()] ||
            "application/octet-stream",
          p = n.lastModified || (r.date ? r.date.getTime() : Date.now()),
          s = new File([o], e, {
            type: i,
            lastModified: p,
          });
        await t(e, s);
      }
    }
  } catch (error) {
    console.error("Error scanning zip file:", error);
    throw Error("Could not scan the zip file");
  }
};
let PLUGIN_TYPE_SKILL = "PLUGIN_TYPE_SKILL";
let SKILL_RUNTIME_ID = "tm_skill_runtime";
let eS = "00000000-0000-4000-8000-0000000000sk";
let ey = "load_skill";
let ev = "read_skill_resource";
let ex = /^[a-z0-9]+(-[a-z0-9]+)*$/;
let ek = /^(SKILL\.md|LICENSE(\.[a-z0-9]+)?|README(\.[a-z0-9]+)?)$/i;
let ew = (e) =>
  !(
    "string" != typeof e ||
    0 === e.length ||
    "." === e ||
    ".." === e ||
    /[\x00-\x1f\x7f]/.test(e) ||
    e.includes("\\")
  );
let eD = (e) => ("string" == typeof e && e.trim() ? e : void 0);
let isSkillPlugin = (e) => !!e && e.pluginType === PLUGIN_TYPE_SKILL;
let eT = (e) =>
  (e || [])
    .map((e) => e?.skill?.name)
    .filter((e) => "string" == typeof e && e.length > 0);
let eI = (e) =>
  Array.isArray(e?.skill?.resourcesIndex) && e.skill.resourcesIndex.length > 0;
let ATTACHMENT_FORMAT = Object.freeze({
  TEXT: DOCUMENT_FILE_FORMAT.TEXT,
  PDF: DOCUMENT_FILE_FORMAT.PDF,
  DOCX: DOCUMENT_FILE_FORMAT.DOCX,
  XLSX: DOCUMENT_FILE_FORMAT.XLSX,
  IMAGE: "image",
  BINARY: "binary",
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
  sh: "application/x-shellscript",
};
let getMimeTypeForPath = (e) =>
  eR[
    String(e || "")
      .toLowerCase()
      .split(".")
      .pop()
  ] || "application/octet-stream";
let getAttachmentFormatFromMime = (e) =>
  ("string" == typeof e ? e.toLowerCase() : "").startsWith("image/")
    ? ATTACHMENT_FORMAT.IMAGE
    : getFileFormatFromMimeType(e) || ATTACHMENT_FORMAT.BINARY;
let handleZipSourcePath = async ({ zipSource, path }) => {
  let r = await loadJSZip(),
    o = (await r.loadAsync(zipSource)).file(path);
  if (!o) throw Error(`Resource "${path}" not present in skill bundle.`);
  let a = getMimeTypeForPath(path);
  return getAttachmentFormatFromMime(a) === ATTACHMENT_FORMAT.TEXT
    ? {
        textContent: await o.async("string"),
        base64Content: null,
        mimeType: a,
      }
    : {
        textContent: null,
        base64Content: await o.async("base64"),
        mimeType: a,
      };
};
const MAX_SKILL_RESOURCE_BYTES = 0x1900000;
const MAX_SKILL_RESOURCE_FILES = 500;
const ChatUtilities = 0x3200000;
const ChatUtilities_E = 50;
const SKILLS_PLUGIN = {
  uuid: eS,
  id: SKILL_RUNTIME_ID,
  title: "Skills",
  internalPlugin: true,
  userSettings: [],
  pluginFunctions: [
    {
      id: "fn_load_skill",
      name: "Load skill",
      openaiSpec: {
        name: ey,
      },
    },
    {
      id: "fn_read_skill_resource",
      name: "Read skill resource",
      openaiSpec: {
        name: ev,
      },
    },
  ],
};
const buildSkillCatalogueEntry = ({
  frontmatter,
  body,
  resourcesIndex,
  sourceURL,
}) => {
  let name = frontmatter.name,
    n = eD(frontmatter.metadata?.title),
    i = eD(frontmatter.license),
    p = eD(frontmatter.compatibility);
  return {
    id: name,
    title: n
      ? n.trim().slice(0, 200)
      : String(name || "")
          .replace(/-/g, " ")
          .replace(/\b\w/g, (e) => e.toUpperCase()),
    overviewMarkdown: String(frontmatter.description || "")
      .split(/\n\n/)[0]
      .trim()
      .slice(0, 200),
    pluginType: PLUGIN_TYPE_SKILL,
    pluginFunctions: [],
    skill: {
      name,
      description: frontmatter.description,
      ...("string" == typeof body
        ? {
            body,
          }
        : {}),
      ...(i
        ? {
            license: i,
          }
        : {}),
      ...(p
        ? {
            compatibility: p,
          }
        : {}),
      ...(frontmatter.metadata
        ? {
            metadata: frontmatter.metadata,
          }
        : {}),
      ...(resourcesIndex
        ? {
            resourcesIndex,
          }
        : {}),
      ...(sourceURL
        ? {
            sourceURL,
          }
        : {}),
    },
  };
};
const buildSkillPluginFunctions = (e) => {
  if (!Array.isArray(e) || 0 === e.length) return null;
  let t = eT(e),
    r = eT(e.filter(eI)),
    o = [
      {
        id: "fn_load_skill",
        name: "Load skill",
        implementationType: "tm_internal",
        outputType: "respond_to_ai",
        openaiSpec: {
          name: ey,
          description:
            "Load the full instructions and resource manifest for a specialized skill. The list of available skills and when to use each one is provided in the system prompt. Each skill loads at most once per conversation.",
          parameters: {
            type: "object",
            properties: {
              name: {
                type: "string",
                description: "Name of the skill to load.",
                enum: t,
              },
            },
            required: ["name"],
          },
        },
      },
    ];
  r.length > 0 &&
    o.push({
      id: "fn_read_skill_resource",
      name: "Read skill resource",
      implementationType: "tm_internal",
      outputType: "respond_to_ai",
      openaiSpec: {
        name: ev,
        description:
          "Read a bundled resource (script, reference doc, asset) from a skill that was previously activated via load_skill.",
        parameters: {
          type: "object",
          properties: {
            skill: {
              type: "string",
              description: "Name of the skill that owns the resource.",
              enum: r,
            },
            path: {
              type: "string",
              description:
                "Relative path to the resource inside the skill (one level deep).",
            },
          },
          required: ["skill", "path"],
        },
      },
    });
  return {
    uuid: eS,
    id: SKILL_RUNTIME_ID,
    title: "Skills",
    overviewMarkdown:
      "Loads instructions and resources from installed Agent Skills.",
    isServerPlugin: false,
    system: true,
    internalPlugin: true,
    hideUsageInUserConversation: true,
    userSettings: [],
    pluginFunctions: o,
  };
};
const buildSkillsPrompt = (e) => {
  if (!Array.isArray(e) || 0 === e.length) return "";
  let t = e
    .map((e) => {
      let t = e?.skill?.name,
        r = String(e?.skill?.description || "")
          .replace(/\s+/g, " ")
          .trim();
      return t && r
        ? `<skill name="${String(t || "")
            .replace(/&/g, "&amp;")
            .replace(/"/g, "&quot;")}">${r}</skill>`
        : null;
    })
    .filter(Boolean);
  return 0 === t.length
    ? ""
    : [
        "<SKILLS>",
        'You have access to one or more "skills" — bundled procedural knowledge for\nspecific tasks. Skills are loaded on demand via the `load_skill` tool. When\na user request matches a skill\'s description below, call `load_skill` with\nits `name`. After loading, follow the returned instructions; if they\nreference resource files, use `read_skill_resource` to fetch them.\n\nDo not load skills that are not relevant to the current request. Each skill\nloads at most once per conversation.',
        "",
        "<available_skills>",
        ...t,
        "</available_skills>",
        "</SKILLS>",
      ].join("\n");
};
const filterSkillPlugins = (e) =>
  Array.isArray(e) ? e.filter(isSkillPlugin) : [];
const isInvalidSkillPathSegment = (e) =>
  !!("string" != typeof e || 0 === e.length || e.startsWith(".")) || ek.test(e);
const isValidSkillResourcePath = (e) =>
  !(
    "string" != typeof e ||
    0 === e.length ||
    e.startsWith("/") ||
    e.startsWith("\\")
  ) && e.split("/").every(ew);
const parseSkillFrontmatter = (e) => {
  let t,
    r = [];
  if ("string" != typeof e)
    return {
      frontmatter: {},
      body: "",
      rawFrontmatter: "",
      warnings: r,
    };
  let o = e.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n"),
    a = o.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!a) {
    r.push("No YAML frontmatter found.");
    return {
      frontmatter: {},
      body: o.trim(),
      rawFrontmatter: "",
      warnings: r,
    };
  }
  let n = a[1],
    i = (a[2] || "").trim();
  try {
    t = JsYamlJsYaml.load(n, {
      schema: JsYamlJsYaml.FAILSAFE_SCHEMA,
    });
  } catch (error) {
    r.push(`Failed to parse YAML frontmatter: ${error.message}`);
    return {
      frontmatter: {},
      body: i,
      rawFrontmatter: n,
      warnings: r,
    };
  }
  return {
    frontmatter: t && "object" == typeof t && !Array.isArray(t) ? t : {},
    body: i,
    rawFrontmatter: n,
    warnings: r,
  };
};
const validateSkillFrontmatter = (e, { dirName } = {}) => {
  let r = [],
    o = [];
  if (!e || "object" != typeof e) {
    o.push("Frontmatter must be an object.");
    return {
      ok: false,
      warnings: r,
      errors: o,
    };
  }
  let { name, description, compatibility } = e,
    p = null != name && "" !== name;
  if (p && "string" != typeof name) o.push("`name` must be text.");
  else if (p) {
    name.length > 64 && r.push("`name` exceeds 64 characters.");
    ex.test(name) ||
      r.push(
        "`name` must use only lowercase letters, digits, and single hyphens.",
      );
    dirName &&
      dirName !== name &&
      r.push(
        `\`name\` (${name}) does not match parent directory name (${dirName}).`,
      );
  } else r.push("Frontmatter `name` is missing.");
  "string" != typeof description || 0 === description.trim().length
    ? o.push("`description` is required (1-1024 chars, what + when to use).")
    : description.length > 1024 &&
      r.push("`description` exceeds 1024 characters; it will still be loaded.");
  "string" == typeof compatibility &&
    compatibility.length > 500 &&
    r.push("`compatibility` exceeds 500 characters.");
  return {
    ok: 0 === o.length,
    warnings: r,
    errors: o,
  };
};
ChatUtilitiesSection1 = {
  I: MAX_SKILL_RESOURCE_BYTES,
  i: MAX_SKILL_RESOURCE_FILES,
  f: ChatUtilities,
  r: PLUGIN_TYPE_SKILL,
  E: ChatUtilities_E,
  s: SKILL_RUNTIME_ID,
  d: SKILLS_PLUGIN,
  n: eS,
  S: ey,
  t: ev,
  W: ATTACHMENT_FORMAT,
  $: buildSkillCatalogueEntry,
  v: buildSkillPluginFunctions,
  O: buildSkillsPrompt,
  Y: getAttachmentFormatFromMime,
  q: handleZipSourcePath,
  A: filterSkillPlugins,
  K: getMimeTypeForPath,
  P: isInvalidSkillPathSegment,
  U: isValidSkillResourcePath,
  Z: isSkillPlugin,
  m: parseSkillFrontmatter,
  c: validateSkillFrontmatter,
};
var ToolboxSection6 = ToolboxSection6Import;
ToolboxSection3Import;
import { createPublicKeyBytes } from "./ChatUtilitiesParts/publicKeyBytes.jsx";
let publicKeyBytes = createPublicKeyBytes();
let jose = JoseImport.default ?? JoseImport;
let eB = new ColorHashColorHash({
  lightness: 0.4,
});
function isTouchDevice() {
  return (
    "ontouchstart" in window ||
    navigator.maxTouchPoints > 0 ||
    navigator.msMaxTouchPoints > 0
  );
}
let createSerialQueue = () => {
  let e;
  return (t) =>
    (e = (async (e) => {
      if (!e) return t();
      try {
        let r = await e;
        return t(r);
      } catch (error) {
        return t(void 0, error);
      }
    })(e));
};
let eF = "8c5c66b1-b77e-4221-9641-df7d24b94763";
let examplesFolderId = "fo-examples-default-bb07-4b85ea0ddad4";
let textEncoder = new TextEncoder();
let jsonByteLength = (e) => textEncoder.encode(JSON.stringify(e)).length;
let exceedsStorageAllowance = ({ totalUsageBytes, limitUsageBytes } = {}) =>
  totalUsageBytes / limitUsageBytes > 1.1;
let defaultSystemPrompt =
  "You are a helpful AI assistant. Today is {local_date}, local time is {local_time}.";
let defaultModelId = "gpt-6.1-sol";
let suggestedModelIds = ["gpt-6.1-sol", "claude-sonnet-5-5", "gemini-4-argon"];
import { verifyLicenseToken } from "./ChatUtilitiesParts/verifyLicenseToken.jsx";
let md5Hash = (e) => (0, Md5.default)(e);
let sha256Hex = (e) =>
  (0, CryptoJsSha256.default)(e).toString(CryptoJsEncHex.default);
let getMessageText = (e) =>
  e
    ? "string" == typeof e
      ? e
      : (Array.isArray(e) &&
          e
            .filter((e) => "text" === e.type)
            .map((e) => e.text)
            .join("\n\n")) ||
        ""
    : "";
let latestDate = (e) =>
  Lodash.default.maxBy(e.filter(Boolean), (e) => new Date(e).getTime());
let getLastMessageDate = (e) => {
  if (e?.type !== "tm_multi_responses") return e?.createdAt;
  let t = (e.responses || []).map(
    (e) => e.messages?.[e.messages.length - 1]?.createdAt,
  );
  return latestDate([e.createdAt, ...t]);
};
import { normalizeChats } from "./ChatUtilitiesParts/normalizeChats.jsx";
let resolveApiOrigin = (e) =>
  ChatStorageSection2.f
    ? window.location.origin
    : isDevelopment()
      ? ""
      : e
        ? `https://${e}`
        : getCloudUrl();
let getApiOrigin = (e) => resolveApiOrigin(e);
let tryParseJson = (e) => {
  try {
    return JSON.parse(e);
  } catch (error) {
    return null;
  }
};
let SYNC_SECTIONS = [
  "profile",
  "preferences",
  "modelSettings",
  "keyboardShortcuts",
  "customModels",
  "latestSeenUpdate",
  "pluginSettings",
  "characters",
  "prompts",
  "apiKeys",
];
import { buildSyncChangeSet } from "./ChatUtilitiesParts/buildSyncChangeSet.jsx";
let estimatePromptCostUSD = (e, t, r) =>
  getModelPrice({
    usage: {
      prompt_tokens: e,
    },
    model: t,
    modelInfo: r,
  }).totalCostUSD;
import { getModelPrice } from "./ChatUtilitiesParts/getModelPrice.jsx";
let roundTokenUsage = (e) =>
  e
    ? Object.keys(e).reduce((t, r) => {
        "number" == typeof e[r]
          ? (t[r] = Math.round(1e4 * e[r]) / 1e4)
          : (t[r] = e[r]);
        return t;
      }, {})
    : e;
let accumulateTokenUsage = (
  e = {
    totalCostUSD: 0,
    totalTokens: 0,
    enhancedTokens: 0,
    enhancedCostUSD: 0,
    messageTokens: 0,
    messageCostUSD: 0,
  },
  t,
) => {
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
      totalReasoningTokens:
        r.totalReasoningTokens + (e?.totalReasoningTokens || 0),
      recordedAt: t.recordedAt,
    };
  } catch (error) {
    console.error("failed to update new token usage:", error);
    throw error;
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
  apiKeys: true,
};
let isChatFeatureEnabled = (e, t) => {
  let r,
    [o, a] = e.split(".");
  return "object" ==
    typeof (r = a
      ? (t?.[o]?.[a] ?? defaultChatFeatures[o]?.[a])
      : (t?.[o] ?? defaultChatFeatures[o]))
    ? Object.keys(r).some((r) => isChatFeatureEnabled(`${e}.${r}`, t))
    : !!r;
};
let hasPlanFeature = (e, t) =>
  ({
    basic: [
      "share",
      "premiumCharacters",
      "fillContentWithAI",
      "uploadDocuments",
    ],
    standard: [
      "share",
      "premiumCharacters",
      "fillContentWithAI",
      "uploadDocuments",
    ],
    extended: [
      "share",
      "premiumCharacters",
      "fillContentWithAI",
      "textToSpeech",
      "webSearch",
      "uploadDocuments",
      "vision",
    ],
    premium: [
      "project",
      "artifacts",
      "canvas",
      "share",
      "premiumCharacters",
      "fillContentWithAI",
      "textToSpeech",
      "webSearch",
      "unlimitedPlugins",
      "uploadDocuments",
      "vision",
    ],
  })[t?.payload?.plan]?.includes(e);
import { migrateBlobStorage } from "./migrations/migrateBlobStorage.jsx";
import { migrateChatAgentReferences } from "./migrations/migrateChatAgentReferences.jsx";
let migrateUserPromptsToIndexedDB = async () => {
  let e = tryParseJson(getLocalStorage().getItem("TM_useUserPrompts"));
  if (e && Array.isArray(e)) {
    if (!(await isUsingLocalStorageFallback())) {
      await getAppStorage().set("TM_useUserPrompts", e);
      getLocalStorage().removeItem("TM_useUserPrompts");
    }
  }
};
let migrateUserCharactersToIndexedDB = async () => {
  let e = tryParseJson(getLocalStorage().getItem("TM_useUserCharacters"));
  if (e && Array.isArray(e)) {
    if (!(await isUsingLocalStorageFallback())) {
      await getAppStorage().set("TM_useUserCharacters", e);
      getLocalStorage().removeItem("TM_useUserCharacters");
    }
  }
};
import { restoreBuiltInAgentTypes } from "./migrations/restoreBuiltInAgentTypes.jsx";
import { migrateCustomModels } from "./migrations/migrateCustomModels.jsx";
let migrateInstalledPluginsToIndexedDB = async () => {
  let e = tryParseJson(getLocalStorage().getItem("TM_useInstalledPlugins"));
  if (e && Array.isArray(e)) {
    if (!(await isUsingLocalStorageFallback())) {
      await getAppStorage().set("TM_useInstalledPlugins", e);
      getLocalStorage().removeItem("TM_useInstalledPlugins");
    }
  }
};
import { migrateChatList } from "./migrations/migrateChatList.jsx";
import { migrateFolderList } from "./migrations/migrateFolderList.jsx";
import { migrateAnthropicEndpoint } from "./migrations/migrateAnthropicEndpoint.jsx";
import { migrateSearchKeyToPlugin } from "./migrations/migrateSearchKeyToPlugin.jsx";
import { migrateDefaultModel } from "./migrations/migrateDefaultModel.jsx";
import { migrateUserCharacters } from "./migrations/migrateUserCharacters.jsx";
import { migrateInstalledModelIds } from "./migrations/migrateInstalledModelIds.jsx";
let removeLegacyTokenUsage = async () => {
  getLocalStorage().removeItem("TM_useTokenUsage");
};
import { migrateFolderChatIds } from "./migrations/migrateFolderChatIds.jsx";
import { migrateDefaultModelParameters } from "./migrations/migrateDefaultModelParameters.jsx";
import { migrateProviderSettings } from "./migrations/migrateProviderSettings.jsx";
let migrateUserProfileAPIKeys = (e) => {
  if (!Array.isArray(e))
    return {
      userProfiles: e,
      changed: false,
    };
  let t = false,
    r = {
      openai: "openAIAPIKey",
      anthropic: "anthropicAPIKey",
      google: "geminiAPIKey",
    };
  return {
    userProfiles: e.map((e) => {
      if (!e?.assignedAPIKey) return e;
      let o = Object.fromEntries(
        Object.entries(r)
          .map(([t, r]) => {
            let o = e.assignedAPIKey[r];
            return o
              ? [
                  t,
                  {
                    apiKey: o,
                  },
                ]
              : null;
          })
          .filter(Boolean),
      );
      t = true;
      let a = {
        ...e,
      };
      delete a.assignedAPIKey;
      let n = {
        ...(a.providerSettings || {}),
      };
      Object.entries(o).forEach(([e, t]) => {
        n[e] = {
          ...(n[e] || {}),
          ...t,
        };
      });
      return {
        ...a,
        providerSettings: n,
      };
    }),
    changed: t,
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
let buildFolderTree = (e, { folderOpenState } = {}) => {
  let r = {};
  e.forEach((e) => {
    r[e.id] = {
      ...e,
      children: [],
    };
  });
  let o = [];
  e.forEach((e) => {
    e.parentID && r[e.parentID]
      ? r[e.parentID].children.push(r[e.id])
      : o.push(r[e.id]);
  });
  let a = (e, r = 0) => {
    let o = [];
    for (let n of e.sort((e, t) => (e.order || 0) - (t.order || 0))) {
      let e = {
        ...n,
        depth: r,
      };
      o.push(e);
      (folderOpenState
        ? folderOpenState[n.id] && n.children.length > 0
        : n.children.length > 0) && (o = o.concat(a(n.children, r + 1)));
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
  toggleTempChat: "T",
};
let capitalize = (e) => (e ? e.charAt(0).toUpperCase() + e.slice(1) : "");
import { createProviderToolDefinitions } from "./ChatUtilitiesParts/providerToolDefinitions.jsx";
let providerToolDefinitions = createProviderToolDefinitions();
let getDeviceInstanceName = () => {
  if (window.navigator.userAgent.includes("TypingMindMac"))
    return window.navigator.userAgent;
  let e = new UaParserJs.default(window.navigator.userAgent);
  return [
    e.getOS()?.name,
    e.getOS()?.version,
    e.getBrowser()?.name,
    e.getBrowser()?.version,
    e.getDevice()?.model,
  ]
    .map((e) => (e || "").trim())
    .filter(Boolean)
    .join(" ");
};
function joinClassNames(...e) {
  return e.filter(Boolean).join(" ");
}
Object.fromEntries(
  Lodash.default
    .uniq([
      defaultModelId,
      ...((t = Object.values(builtInModels).filter((e) => {
        let t = 1e3 * (modelPricing[e.id]?.completion || 0);
        return (
          "openai" === e.providerID &&
          e.id.startsWith("gpt-") &&
          !e.id.includes("codex") &&
          !e.deprecated &&
          !e.bodyParams &&
          e.releaseDate &&
          t >= 2 &&
          t <= 10
        );
      })),
      Lodash.default
        .orderBy(t, "releaseDate", "desc")
        .slice(0, 3)
        .map((e) => e.id)),
    ])
    .map((e) => [e, true]),
);
import { createMessageActions } from "./ChatUtilitiesParts/messageActions.jsx";
let messageActions = createMessageActions();
let defaultUnpinnedActions = messageActions
  .filter((e) => e.defaultUnpinned)
  .map((e) => e.id);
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
  useMemory: false,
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
  lb,
};
let formatLocalizedDate = (e, t) => {
  let r = resolveStoredLocale();
  return DateFnsFormat(e, t, {
    locale: tU[r?.replace("-", "")],
  });
};
let uniqueTagsByName = (e) =>
  Array.from(
    new Map(e?.flatMap((e) => e.tags || []).map((e) => [e.name, e])),
    ([e, t]) => t,
  );
function toPlainChatMessages(e) {
  return e
    .filter((e) => ["user", "assistant"].includes(e.role))
    .filter((e) => e.content)
    .map((e) => ({
      role: e.role,
      content: e.content,
    }))
    .map((e) => {
      if (Array.isArray(e.content)) {
        let t = e.content
          .filter((e) => "text" !== e.type)
          .map((e) => {
            let t = "";
            e.metadata?.name
              ? (t += "File " + e.metadata.name)
              : (t += "Type: " + e.type);
            e.metadata?.type && (t += ` (${e.metadata.type})`);
            return t;
          })
          .map((e) => ` - [${e}]`)
          .join("\n");
        return {
          ...e,
          content:
            e.content
              .filter((e) => "text" === e.type && e.text)
              .map((e) => e.text)
              .join("\n") +
            (t
              ? `

Attached:
${t}`
              : ""),
        };
      }
      return e;
    });
}
let hasRequiredPluginSettings = (
  e,
  { userPluginSettings, idField = "id" } = {},
) => {
  if (
    !e ||
    !e.userSettings ||
    !Array.isArray(e.userSettings) ||
    !e.userSettings.some((e) => e.required)
  )
    return true;
  if (!userPluginSettings) return false;
  let o = userPluginSettings[e[idField]] || {};
  for (let t of e.userSettings.filter((e) => e.required))
    if (!o[t.name]) return false;
  return true;
};
let TRAINING_DATA_ACCESSIBILITY = {
  NONE: "NONE",
  ALL: "ALL",
  WITH_TAGS: "WITH_TAGS",
};
let nameToHexColor = (e) => eB.hex(e);
let createShortId = () => NanoIdAndIcon(10);
let handleTextFilename = ({ text, filename, type }) =>
  new File(
    [
      new Blob([text], {
        type,
      }),
    ],
    filename,
    {
      type,
    },
  );
let isAgentPinned = ({ character, characterSettings }) =>
  characterSettings[character.id] &&
  "boolean" == typeof characterSettings[character.id]?.pinned
    ? characterSettings[character.id].pinned
    : character.pinned;
let IS_TYPINGMIND_MAC_APP =
  "u" < typeof navigator ||
  (navigator.userAgent || navigator.vendor || window.opera || "").includes(
    "TypingMindMac",
  );
let OPENAI_SPEECH_VOICES = [
  "alloy",
  "echo",
  "fable",
  "onyx",
  "nova",
  "shimmer",
];
async function clearAllStorageEntries() {
  let e = (await getAppStorage().entries()).map(([e, t]) => e);
  await getAppStorage().delMany(e);
}
let DEFAULT_SPEECH_SETTINGS = {
  elevenStability: 0.75,
  elevenClarity: 0.75,
  elevenVoice: "EXAVITQu4vr4xnSDxMaL",
  elevenModelID: ChatStorageSection4.z,
  openAISpeechVoice: OPENAI_SPEECH_VOICES[0],
  openAISpeechModel: "tts-1",
  openAISpeechSpeed: 1,
  browserVoiceRate: 1,
  browserVoicePitch: 1,
  autoSpeech: false,
};
let tJ = (e) =>
  e?.replace(/<(FILE_ATTACHMENT|FILE_CONTENT)\b[^>]*>.*?<\/\1>/gs, "");
let isInIframe = () => {
  try {
    return window.self !== window.top;
  } catch (error) {
    return true;
  }
};
let asArray = (e) => (Array.isArray(e) ? e : []);
let hueToColor = ({ hue, level = 5, format = "string", saturation = 76 }) =>
  "string" === format
    ? `hsl(${hue}deg ${saturation}% ${level}%)`
    : {
        h: hue,
        s: saturation,
        l: level,
      };
let getHueBackgroundColor = ({ hue }) =>
  hue === BRAND_HUE ? BRAND_COLOR : `hsl(${hue}deg 60% 37%)`;
let DEFAULT_SIDEBAR_COLOR_HUE = 221;
let resourceTypes = {
  CHAT: "CHAT",
  PROMPT: "PROMPT",
  CHARACTER: "CHARACTER",
  PLUGIN: "PLUGIN",
  BLOB: "BLOB",
  KB: "KB",
  RECENTLY_DELETED: "RECENTLY_DELETED",
};
let DATA_TYPE_LABELS = {
  CHAT: "Chats",
  PROMPT: "Prompts",
  CHARACTER: "Agents",
  PLUGIN: "Plugins",
  BLOB: "Files",
  KB: "KB",
  RECENTLY_DELETED: "Recently deleted",
};
let DATA_TYPE_LABEL_MESSAGES = {
  CHAT: {
    id: "8Q-lLG",
  },
  PROMPT: {
    id: "Qmr3jO",
  },
  CHARACTER: {
    id: "8Uv5e6",
  },
  PLUGIN: {
    id: "ohUJJM",
  },
  BLOB: {
    id: "sER-bs",
  },
  KB: {
    id: "FIkhWn",
  },
  RECENTLY_DELETED: {
    id: "lQhbeI",
  },
};
let RESOURCE_TYPE_LABEL_MESSAGES = {
  CHAT: {
    id: "5j4DOc",
  },
  PROMPT: {
    id: "Ad1kG_",
  },
  CHARACTER: {
    id: "ftfADk",
  },
  PLUGIN: {
    id: "eTB1Zi",
  },
  BLOB: {
    id: "49BbAW",
  },
  KB: {
    id: "MwRsd_",
  },
  RECENTLY_DELETED: {
    id: "y3o7dq",
  },
};
let shareTypes = {
  CHAT: "CHAT",
  CHARACTER: "CHARACTER",
  PLUGIN: "PLUGIN",
  ARTIFACT: "ARTIFACT",
};
import { normalizeUserProfiles } from "./migrations/normalizeUserProfiles.jsx";
let ChatUtilitiesView = (e) => `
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
let formatTokenCount = (e) =>
  e >= 1e6
    ? `${(e / 1e6).toFixed(0)}M`
    : e >= 1e3
      ? `${(e / 1e3).toFixed(0)}K`
      : e;
let migrateDarkThemeToThemeMode = async () => {
  let e = tryParseJson(getLocalStorage().getItem("TM_useDarkTheme"));
  if (null !== e) {
    getLocalStorage().setItem(
      "TM_useThemeMode",
      JSON.stringify(e ? "dark" : "light"),
    );
    getLocalStorage().removeItem("TM_useDarkTheme");
  }
};
let handleArgsToolInfo = ({ args, toolInfo }) => {
  let r;
  if (!args) return "";
  try {
    r = JSON.parse(args);
  } catch (error) {}
  return r
    ? toolInfo?.id === READ_KB_DOCUMENT_PLUGIN_ID
      ? r.documentName?.trim() || ""
      : Object.keys(r)
          .map((e) => JSON.stringify(r[e]))
          .join(", ")
    : `(${args.length}) ` + args;
};
let handlePluginFunctionPluginResponse = ({
  pluginFunction,
  pluginResponse,
}) => {
  let r = "content_blocks" === pluginFunction.outputType;
  if (pluginResponse?._TM_CUSTOM_OUTPUT && !r) {
    if (pluginResponse?.type === "markdown")
      return {
        outputType: "render_markdown",
        response: pluginResponse?.data,
      };
    if (pluginResponse?.type === "html")
      return {
        outputType: "render_html",
        response: pluginResponse.data?.source,
      };
  }
  return {
    outputType: pluginFunction.outputType || "respond_to_ai",
    response: pluginResponse,
  };
};
let rr = (e) => {
  let t = e?.pluginResponse;
  return t && void 0 === t.data
    ? "respond_to_ai" === t.type
      ? Array.isArray(e.content)
        ? {
            content: e.content,
          }
        : e.content
      : void 0
    : t?.data;
};
function validateUserSettings(e) {
  if (!Array.isArray(e))
    throw Error("Invalid User Settings: JSON string must be an array");
  for (let t = 0; t < e.length; t++) {
    if ("string" != typeof e[t].name)
      throw Error(
        'Invalid User Settings: One of the setting\'s "name" parameter does not exists or is not a string',
      );
    if ("string" != typeof e[t].label)
      throw Error(
        'Invalid User Settings: One of the setting\'s "label" parameter does not exists or is not a string',
      );
    if (e[t].type && "string" != typeof e[t].type)
      throw Error(
        'Invalid User Settings: One of the setting\'s "type" parameter does not exists or is not a string',
      );
    if (
      e[t].type &&
      !["text", "password", "number", "email", "enum"].includes(e[t].type)
    )
      throw Error(
        'Invalid User Settings: One of the setting\'s "type" parameter is not valid. It must be "text", "password", "number", "email" or "enum"',
      );
  }
  return true;
}
function cloneValue(e) {
  return "u" > typeof structuredClone
    ? structuredClone(e)
    : JSON.parse(JSON.stringify(e));
}
let formatMessagesAsTranscript = (e) =>
  e && Array.isArray(e)
    ? e
        .filter((e) => "clear-context" !== e.type)
        .map(
          (e) => `${capitalize(e.role)}: ${getMessageText(e.content) || ""}
`,
        )
        .join("\n")
    : "";
import { handleKeyAsNewDevice } from "./ChatUtilitiesParts/handleKeyAsNewDevice.jsx";
import { processMessages } from "./ChatUtilitiesParts/processMessages.jsx";
let isHtmlOrMarkdownToolMessage = (e) =>
  "object" == typeof e &&
  "tool" === e.role &&
  ("markdown" === e.format ||
    e.pluginResponse?.type === "markdown" ||
    "html" === e.format ||
    e.pluginResponse?.type === "html" ||
    e.pluginResponse?.type === "render_markdown" ||
    e.pluginResponse?.type === "render_html");
let isWideViewport = () => window.innerWidth > 768;
let getApiKeyButtonVisibility = (e) => {
  let t = !e.managed || (e.managed && e.allowUserAPIKey && e.requireLicenseKey);
  return {
    showAPIKeysButton: !e.managed || (e.managed && e.allowUserAPIKey),
    showLicenseKeyButton: t,
  };
};
new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "usd",
});
let parseChatHash = (e) => {
  try {
    let hash = new URL(e).hash;
    if (!hash.startsWith("#chat="))
      return {
        chatId: null,
        messageId: null,
      };
    let [r, o] = hash.substring(1).split("&"),
      a = r.split("=")[1],
      n = new URLSearchParams(o).get("messageId");
    return {
      chatId: a,
      messageId: n,
    };
  } catch (error) {
    console.error("Error parsing URL:", error);
    return {
      chatId: null,
      messageId: null,
    };
  }
};
let getOAuthCallbackURL = () => `${window.location.origin}`;
let EXAMPLE_USER_SETTINGS = [
  {
    name: "variableName1",
    label: "Variable Name 1",
    description:
      "This value will be provided by the user and passed to the plugin function when called",
    required: true,
  },
  {
    name: "varibaleName2",
    label: "Variable Name 2",
    description:
      "This value will be provided by the user and passed to the plugin function when called",
    type: "password",
    required: true,
  },
];
let createNewPlugin = () => {
  let e = "new_plugin_id_" + Math.floor(1e8 * Math.random());
  return {
    uuid: uuidv4(),
    id: e,
    title: "New Plugin",
    overviewMarkdown: `## New Plugin

Describe your plugin here`,
    userSettings: "",
    syncedAt: null,
    createdAt: new Date(),
    pluginFunctions: [createNewFunction()],
  };
};
let DEFAULT_FUNCTION_SPEC = {
  type: "function",
  name: "get_weather",
  description: "Retrieves current weather for the given location.",
  parameters: {
    type: "object",
    properties: {
      location: {
        type: "string",
        description: "City and country e.g. Bogotá, Colombia",
      },
      units: {
        type: "string",
        enum: ["celsius", "fahrenheit"],
        description: "Units the temperature will be returned in.",
      },
    },
    required: ["location", "units"],
    additionalProperties: false,
  },
  strict: true,
};
let createNewFunction = () => ({
  id: uuidv4(),
  name: "New function",
  implementationType: "javascript",
  outputType: "respond_to_ai",
  code: 'function get_weather() { return "Sunny"; }',
  openaiSpec: DEFAULT_FUNCTION_SPEC,
});
let parameterGroups = {
  global: [
    "temperature",
    "presencePenalty",
    "frequencyPenalty",
    "topP",
    "topK",
    "maxTokens",
    "contextLimit",
    "safetySettings",
    "promptCachingEnabled",
    "reasoningEffort",
    "imageSize",
  ],
  openai: [
    "temperature",
    "presencePenalty",
    "frequencyPenalty",
    "topP",
    "maxTokens",
    "contextLimit",
    "reasoningEffort",
  ],
  "openai-response-api": [
    "temperature",
    "presencePenalty",
    "frequencyPenalty",
    "topP",
    "maxTokens",
    "contextLimit",
    "reasoningEffort",
  ],
  claude: [
    "temperature",
    "topP",
    "topK",
    "maxTokens",
    "contextLimit",
    "promptCachingEnabled",
    "reasoningEffort",
  ],
  "bedrock-claude": [
    "temperature",
    "topP",
    "topK",
    "maxTokens",
    "contextLimit",
    "promptCachingEnabled",
    "reasoningEffort",
  ],
  gemini: [
    "temperature",
    "topP",
    "topK",
    "maxTokens",
    "safetySettings",
    "contextLimit",
    "promptCachingEnabled",
    "reasoningEffort",
  ],
};
let ChatUtilitiesView2 = (e) =>
  e
    .map((e) =>
      [
        "",
        `<TRAINING_FILE name="${e.metadata?.name}">`,
        e.text,
        "</TRAINING_FILE>\n",
      ].join("\n"),
    )
    .join("\n");
let speechRecognitionProviders = {
  BROWSER: "browser",
  OPENAI_WHISPER: "whisper",
  GROQ_WHISPER: "groq-whisper",
  AZURE_WHISPER: "azure-whisper",
};
let isSafariBrowser = () => {
  let e = new UaParserJs.default(navigator.userAgent).getBrowser().name || "";
  return /Safari/i.test(e);
};
let rk = (e) => e.toLowerCase().replace(/[\s-()]+/g, "");
let filterByTitleSearch = (e, t) => {
  if (!e?.length || !t?.trim()) return e;
  let r = t
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((e) => rk(e)),
    o = rk(t);
  return e
    .filter((e) => {
      let t = rk(e.title || "");
      return r.every((e) => t.includes(e));
    })
    .map((e) => {
      let t = +!!rk(e.title || "").includes(o);
      return {
        model: e,
        score: t,
      };
    })
    .sort((e, t) => t.score - e.score)
    .map((e) => e.model);
};
import { handleQueryData } from "./ChatUtilitiesParts/handleQueryData.jsx";
import { uploadChatFile } from "./ChatUtilitiesParts/uploadChatFile.jsx";
import { collectMatchingResourceIds } from "./ChatUtilitiesParts/collectMatchingResourceIds.jsx";
let chatTitlePrompt =
  "Generate a short and relevant title for this chat based on the user message. You must strictly answer with only the title, no other text is allowed. If the chat messages are not sufficient to understand the context, use the first few words of the user message as the title.";
let REVIEW_SITE_BADGES = [
  {
    name: "Capterra",
    smallLogo: "/assets/landing-page/capterra-small-logo.png",
    badge: "/assets/capterra-badge.webp",
    darkBadge: "/assets/capterra-badge-dark.webp",
    stars: 5,
  },
  {
    name: "Product Hunt",
    smallLogo: "/assets/product-hunt-logo.webp",
    badge: "/assets/producthunt-badge.webp",
    darkBadge: "/assets/producthunt-badge-dark.webp",
    stars: 4.9,
  },
  {
    name: "Setapp",
    smallLogo: "/assets/setapp-144x144.png",
    badge: "/assets/setapp-badge.webp",
    darkBadge: "/assets/setapp-badge-dark.webp",
    stars: 4.5,
  },
  {
    name: "TrustPilot",
    smallLogo: "/assets/trustpilot.svg",
    badge: "/assets/trustpilot-badge.webp",
    darkBadge: "/assets/trustpilot-badge-dark.webp",
    stars: 4.6,
  },
];
let getTrainingDataQuery = (e) => {
  if (!e)
    return {
      shouldQueryTrainingData: false,
      tags: [],
    };
  let t = e.trainingDataAcessibility === TRAINING_DATA_ACCESSIBILITY.WITH_TAGS,
    r = Array.isArray(e.trainingDataTags)
      ? e.trainingDataTags
          .filter((e) => "string" == typeof e)
          .map((e) => e.trim())
          .filter(Boolean)
      : [],
    o = t ? r : void 0,
    a = 0 === r.length;
  return {
    shouldQueryTrainingData:
      e.trainingDataAcessibility !== TRAINING_DATA_ACCESSIBILITY.NONE &&
      !(t && a),
    tags: o,
  };
};
let createSyncExecutor = () => {
  let e = [];
  return {
    exec: (t) => {
      if ("function" != typeof t)
        throw Error("exec must be called with a function");
      if ("AsyncFunction" === t.constructor.name)
        throw Error("Async functions are not supported");
      try {
        let r = t();
        if ("function" != typeof r && void 0 !== r)
          throw Error(
            `Function "${t.name}" must return another function or undefined. Got ${typeof r} instead (${JSON.stringify(r)})`,
          );
        r && e.push(r);
      } catch (error) {
        console.error("safe executor error ", error);
        captureException(error);
      }
    },
    returnValues: e,
  };
};
function rC(e, t = 100, r = 1e4) {
  window._functionCallMonitor || (window._functionCallMonitor = {});
  window._functionCallMonitor[e] ||
    (window._functionCallMonitor[e] = {
      callHistory: [],
      totalCalls: 0,
    });
  let o = window._functionCallMonitor[e],
    a = Date.now();
  for (
    o.callHistory.push(a), o.totalCalls++;
    o.callHistory.length > 0 && o.callHistory[0] < a - r;

  )
    o.callHistory.shift();
  if (o.callHistory.length > t)
    throw Error(
      `Potential infinite loop detected: '${e}' was called more than ${t} times in ${r / 1e3} seconds (total calls: ${o.totalCalls})`,
    );
}
function getOutputCustomInstructions(e) {
  let t = e?.outputCustomInstructions;
  return "string" == typeof t ? t.trim() : "";
}
let rL = [
  "outputTone",
  "outputLanguage",
  "outputStyle",
  "outputFormat",
  "outputCustomInstructions",
];
function pickOutputSettings(e) {
  let t = Object.fromEntries(
    rL
      .map((t) => [t, e?.[t]])
      .filter(([, e]) => "string" == typeof e && e.trim()),
  );
  return Object.keys(t).length ? t : null;
}
function countOutputSettingsChars(e) {
  return Object.values(pickOutputSettings(e) || {}).reduce(
    (e, t) => e + t.trim().length,
    0,
  );
}
function appendTextToMessage(e, t) {
  if (!t?.trim()) return e;
  let content = e.content;
  if ("string" == typeof content)
    return {
      ...e,
      content: content + "\n\n" + t,
    };
  if (!Array.isArray(content)) return e;
  let o = content.findLastIndex((e) => "text" === e.type);
  return -1 === o
    ? {
        ...e,
        content: [
          ...content,
          {
            type: "text",
            text: t.trim(),
          },
        ],
      }
    : {
        ...e,
        content: content.map((e, r) =>
          r === o
            ? {
                ...e,
                text: e.text + "\n\n" + t,
              }
            : e,
        ),
      };
}
let pipeAsync = (e) => (t) => e.reduce(async (e, t) => t(await e), t);
import { createCharacterAvatarPaths } from "./ChatUtilitiesParts/characterAvatarPaths.jsx";
let characterAvatarPaths = createCharacterAvatarPaths();
function haveChatsChanged(e, t) {
  if (e.length !== t.length) return true;
  if (0 === e.length) return false;
  let r = new Map();
  for (let t of e)
    if (!t || null == t.id || null == t.updatedAt) {
      console.warn(
        "Malformed chat object detected in oldChats during comparison:",
        t,
      );
      return true;
    } else r.set(t.id, t.updatedAt);
  for (let e of t)
    if (!e || null == e.id || null == e.updatedAt) {
      console.warn(
        "Malformed chat object detected in newChats during comparison:",
        e,
      );
      return true;
    } else {
      let t = r.get(e.id);
      if (void 0 === t) return true;
      let o = new Date(t).getTime(),
        a = new Date(e.updatedAt).getTime();
      if (isNaN(o) || isNaN(a)) {
        console.warn("Invalid Date format encountered during comparison:", {
          oldUpdatedAt: t,
          newUpdatedAt: e.updatedAt,
        });
        if (String(t) !== String(e.updatedAt)) return true;
      } else if (o !== a) return true;
    }
  return false;
}
function isMacOS() {
  return window.navigator.userAgentData
    ? "macOS" === window.navigator.userAgentData.platform
    : window.navigator.userAgent.includes("Mac OS X");
}
let filterByTitleOrDescription = (e, t) => {
  if (!e?.length || !t?.trim()) return e;
  let r = t
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((e) => rk(e)),
    o = rk(t);
  return e
    .filter((e) => {
      let t = rk(e.title || ""),
        o = rk(e.description || ""),
        a = rk(e.id || "");
      return r.every((e) => t.includes(e) || o.includes(e) || a.includes(e));
    })
    .map((e) => {
      let t = rk(e.title || ""),
        r = rk(e.description || "");
      return {
        plugin: e,
        score: t.includes(o) || r.includes(o) ? 1 : 0,
      };
    })
    .sort((e, t) => t.score - e.score)
    .map((e) => e.plugin);
};
let escapeJsonString = (e) =>
  "string" != typeof e
    ? e
    : e.replace(/[\\"\u0000-\u001F\u2028\u2029]/g, function (e) {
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
function polyfillFindLastIndex() {
  Array.prototype.findLastIndex ||
    (Array.prototype.findLastIndex = function (e) {
      if (this == null)
        throw TypeError(
          "Array.prototype.findLastIndex called on null or undefined",
        );
      if ("function" != typeof e)
        throw TypeError("callback must be a function");
      let t = Object(this),
        r = t.length >>> 0;
      for (let o = r - 1; o >= 0; o--) if (e(t[o], o, t)) return o;
      return -1;
    });
}
let DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD = 200;
let DEFAULT_QUEUE_DELAY_SECONDS = 1;
function ChatUtilitiesView3(e) {
  return {
    uuid: e.uuid,
    createdAt: e.createdAt,
    role: "assistant",
    content: (e.responses || [])
      .map((t) =>
        [
          `[System: the conversation continued in parallel with ${e.responses.length} models]`,
          "",
          `<response from="${t.model}">`,
          t.messages
            .map((e) =>
              [
                `${e.role}:`,
                ["user", "assistant"].includes(e.role)
                  ? getMessageText(e?.content)
                  : `[Unsupported content from ${e.role}]`,
              ].join("\n"),
            )
            .join("\n\n---\n\n"),
          "</response>",
        ].join("\n"),
      )
      .join("\n\n"),
  };
}
function handleHistoryMessagesResponseID({ historyMessages, responseID }) {
  return historyMessages.map((e) =>
    "tm_multi_responses" !== e.type || e.primaryResponseID
      ? e
      : {
          ...e,
          primaryResponseID: responseID,
        },
  );
}
function createImageThumbnail(e, t = 350, r = 350, o = 0.8) {
  return new Promise((a) => {
    let n = document.createElement("canvas"),
      i = n.getContext("2d"),
      p = new Image();
    p.onload = () => {
      let { width, height } = p;
      if (width > height) {
        if (width > t) {
          height = (height * t) / width;
          width = t;
        }
      } else if (height > r) {
        width = (width * r) / height;
        height = r;
      }
      n.width = width;
      n.height = height;
      i.drawImage(p, 0, 0, width, height);
      n.toBlob(a, e.type, o);
    };
    p.src = URL.createObjectURL(e);
  });
}
messageActions.map((e) => ({
  id: e.id,
  title: e.label,
}));
let decryptPayload = (e, t) => {
  let r = e.replace("encrypted-", "");
  r = r.substring(0, r.length - 5);
  return CryptoJsAes.default.decrypt(r, t).toString(CryptoJsEncUtf8.default);
};
let encryptSecret = (e, t) => {
  let r = CryptoJsAes.default.encrypt(e, t);
  return `encrypted-${r}-${e.slice(-4)}`;
};
let getToolCallsFromMessage = (e) => {
  if (!e) return [];
  let t = e.function_call || e.tool_calls,
    r =
      Array.isArray(e.content) && e.content.find((e) => "tool_use" === e.type);
  if (!t && !r) return [];
  let o = [];
  if (t)
    o = e.function_call
      ? [
          {
            id: "",
            type: "function",
            function: e.function_call,
          },
        ]
      : e.tool_calls;
  else if (r) {
    let t = e.content.find((e) => "tool_use" === e.type);
    if ("string" == typeof t.input_json_string) return [];
    o = [t].map((e) => ({
      id: e.id,
      index: 0,
      type: "function",
      function: {
        name: e.name,
        arguments: JSON.stringify(e.input),
      },
    }));
  }
  return o;
};
let extractPluginInput = (e) => {
  let t = "",
    r = [];
  e &&
    ("string" == typeof e.content
      ? (t = e.content)
      : Array.isArray(e.content) &&
        e.content.forEach((e) => {
          "text" === e.type
            ? (t += e.text + "\n")
            : e.id && SYNCABLE_BLOCK_TYPES.includes(e.type)
              ? r.push({
                  id: e.id || "",
                  type: e.metadata?.type || "",
                  url: e.sync?.url,
                  name: e.metadata?.name || "Unknown",
                  size: e.metadata?.size || 0,
                  localBlobID: e.metadata?.localBlobID,
                })
              : console.warn("Unsupported content type for plugin:", e.type);
        }));
  return {
    text: t,
    attachments: r,
  };
};
let countUserChats = async () =>
  (await chatStorage.getAllChatIDs()).filter(
    (e) => !ExampleChatData.chats.map((e) => e.chatID).includes(e),
  ).length;
let registerPasskey = async () => {
  let e,
    t = await fetch(
      resolveApiOrigin() + "/api/cloud/account/passkeys/register",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization:
            "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
        },
      },
    );
  if (!t.ok) throw Error("Failed to create passkey. Please try again.");
  let r = await t.json();
  try {
    e = await browserSupportsWebAuthnAutofill({
      optionsJSON: r,
    });
  } catch (error) {
    if ("InvalidStateError" === error.name)
      throw Error("Passkey already registered with this device.");
    console.error("create passkey failed", error);
    captureException(error);
    throw Error("Failed to create passkey. Please try again.");
  }
  if (
    !(
      await fetch(
        resolveApiOrigin() + "/api/cloud/account/passkeys/verify-register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization:
              "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
          },
          body: JSON.stringify({
            credential: e,
          }),
        },
      )
    ).ok
  )
    throw Error("Failed to verify passkey registration.");
  return true;
};
let r0 = (e) =>
  Array.isArray(e)
    ? e.flatMap((e) =>
        e?.type === "tool_result"
          ? r0(e.content)
          : e?.type === "tm_blob_file" && e.metadata?.fileFormat === "pdf"
            ? [e]
            : [],
      )
    : [];
let summarizeAttachmentSizes = (e) => {
  let t = 0,
    r = 0;
  for (let o of e)
    for (let e of r0(o.content)) {
      t += (e.metadata?.size || 0) / 1048576;
      r += e.metadata?.numPages || 0;
    }
  return {
    totalSizeInMB: t,
    totalSizeInPages: r,
  };
};
let SIDEBAR_NAV_ITEMS = [
  {
    id: "open-ai-characters",
    title: "AI Agents",
    titleMsg: {
      id: "uHkL3b",
    },
    icon: ChatbotIcon,
    defaultUnpinned: true,
  },
  {
    id: "open-prompt-library",
    title: "Prompt Library",
    titleMsg: {
      id: "MqJtNb",
    },
    icon: BookmarkBookIcon,
    defaultUnpinned: true,
  },
  {
    id: "open-output-settings",
    title: "Style & Instructions",
    titleMsg: {
      id: "WKm6XW",
    },
    icon: MagicWandIcon,
    defaultUnpinned: true,
  },
  {
    id: "upload-files",
    title: "Upload Files",
    titleMsg: {
      id: "HAKBY9",
    },
    icon: PaperclipIcon,
  },
  {
    id: "voice-input",
    title: "Send Audio",
    titleMsg: {
      id: "DyDm_B",
    },
    icon: MicrophoneIcon,
    shortcutID: "openVoiceInput",
  },
  {
    id: "open-editor",
    title: "Open Editor",
    titleMsg: {
      id: "-2KIdc",
    },
    icon: PencilLineIcon,
    defaultUnpinned: true,
  },
  {
    id: "toggle-kb",
    title: "Knowledge Base",
    titleMsg: {
      id: "yWH3P0",
    },
    icon: StackedCopyIcon,
    isToggle: true,
    defaultUnpinned: true,
  },
  {
    id: "toggle-thinking",
    title: "Thinking Mode",
    titleMsg: {
      id: "3wI2Ns",
    },
    icon: LightbulbIcon,
    isToggle: true,
  },
  {
    id: "toggle-background-mode",
    title: "Background Mode",
    titleMsg: {
      id: "jXHzTv",
    },
    icon: ClockSearchAndUtilityIcons,
    note: {
      id: "LBPV2S",
    },
    isToggle: true,
    defaultUnpinned: true,
  },
];
let DEFAULT_HIDDEN_INPUT_ACTIONS = SIDEBAR_NAV_ITEMS.filter(
  (e) => e.defaultUnpinned,
).map((e) => e.id);
let getOAuthClientMetadata = (e) => ({
  name: "TypingMind",
  title: "TypingMind - All-in-one AI Workspace",
  version: APP_VERSION || "1.0.0",
  redirectURI: e
    ? (isDevelopment()
        ? "http://localhost:9571"
        : ((e, { allowCustomDomain = true } = {}) => {
            let r,
              o = "https";
            if (e) {
              if (e.hostname && (allowCustomDomain || ChatStorageSection2.f))
                "localhost" === (r = e.hostname).split(":")[0] && (o = "http");
              else {
                let t = isDevelopment()
                  ? SharedEnvironment.sharedEnv.INSTANCE_BASE_HOSTNAME ||
                    "typingcloud.local:18151"
                  : getInstanceBaseHostname();
                r = `${e.subdomain}.${t}`;
              }
            } else {
              let uRL = new URL(getIndividualAppUrl());
              o = uRL.protocol.replace(":", "");
              r = uRL.host;
            }
            return `${o}://${r}`;
          })(e)) + "/oauth/callback"
    : isDevelopment()
      ? "http://localhost:8151"
      : window.location.origin,
  protocolVersion: "2025-06-18",
});
let computeTokenExpiryDate = (e, t) => {
  if (!e || !t?.expires_in) return null;
  let expires_in = t.expires_in;
  return expires_in <= 0
    ? null
    : new Date(new Date(e).getTime() + 1e3 * expires_in).toISOString();
};
let mapServerPlugins = (e) =>
  (e || []).map((e) => ({
    id: e.id,
    uuid: e.id,
    sourceUUID: null,
    title: e.name,
    iconURL: e.iconURL,
    overviewMarkdown: e.description || "",
    enabled: e.enabled,
    emoji: null,
    isServerPlugin: true,
    hideUsageInUserConversation:
      void 0 !== e.hideUsageInUserConversation && e.hideUsageInUserConversation,
    turnedOnByDefault: void 0 !== e.turnedOnByDefault && e.turnedOnByDefault,
    userSettings: null,
    mcpHttpPlugin: true,
    createdAt: e.createdAt || new Date(),
    pluginFunctions: [
      {
        id: "func_" + e.id,
        name: "MCP HTTP",
        implementationType: "mcp_http",
        outputType: "respond_to_ai",
        mcpConnectionID: e.id,
        disabledToolNames: e.disabledToolNames || [],
      },
    ],
    pluginType: "PLUGIN_TYPE_MCP_HTTP",
  }));
let getProviderTools = () =>
  providerToolDefinitions
    .filter((e) => !e.hidden)
    .map((e) => ({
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
      providerToolID: e.id,
    }));
let mcpConnectFetch = async (e, t = {}) => {
  let r = getMcpConnectOrigin();
  return await fetch(r + "/api/mcp-connect/fetch", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
    },
    body: JSON.stringify({
      url: e,
      options: t,
    }),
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
  imageSize: null,
};
let uploadAttachment = async (e, { shouldUpload, uploadEndpoint } = {}) => {
  if (!e) return null;
  let o = cloneValue(e);
  o.id = uuidv4();
  try {
    if (e?.metadata?.base64) {
      let t = dataUrlToFile(e.metadata.base64, e.metadata.name),
        r = new Blob([t], {
          type: e.metadata.type,
        });
      await saveBlob({
        id: o.id,
        blob: r,
      });
      o.metadata.localBlobID = o.id;
      o.metadata.base64 = void 0;
    }
    if (e?.metadata?.localBlobID) {
      let t = await getBlob(e.metadata.localBlobID);
      if (!t) return null;
      await saveBlob({
        id: o.id,
        blob: t,
      });
      o.metadata = {
        ...(o.metadata || {}),
        localBlobID: o.id,
      };
      o.sync = null;
    }
    if (e?.sync?.url) {
      let t = await fetchPresignedBlob(e.sync.url);
      if (!t) return null;
      let r = uuidv4();
      await saveBlob({
        id: r,
        blob: t,
      });
      o.metadata = {
        ...(o.metadata || {}),
        localBlobID: r,
      };
      o.sync = null;
    }
    if (shouldUpload) {
      let e = await getBlob(o.metadata.localBlobID),
        t = new File(
          [e],
          o.metadata?.name || `file_${o.metadata.localBlobID}`,
          {
            type: e.type,
          },
        ),
        { blobURL, errorMessage, error, blobID } = await uploadChatFile({
          file: t,
          uploadEndpoint,
        });
      if (error) {
        console.error(
          "Failed to upload cloned attachment",
          errorMessage,
          error,
        );
        throw Error("Failed to upload cloned attachment: " + errorMessage);
      }
      o.metadata.localBlobID = void 0;
      o.sync = {
        blobID,
        at: new Date(),
        url: blobURL,
      };
    }
    return o;
  } catch (error) {
    console.error("Failed to clone training file attachment", error, e);
    throw error;
  }
};
let handleMessagesPercentageToCompress = ({
  messages,
  percentageToCompress = 0.7,
}) => {
  if (!messages || 0 === messages.length)
    return {
      messages: [],
      endingMessageUUID: null,
      summarizedMessagesCount: 0,
    };
  let r = Math.floor(messages.length * percentageToCompress),
    o = messages.slice(0, r + 1);
  for (; o.length > 0 && "assistant" !== o[o.length - 1].role; ) o.pop();
  let a = o.length > 0 ? o[o.length - 1].uuid : null,
    n = messages
      .slice(0, o.length)
      .map((e) => e.appliedContextSummary?.summarizedMessagesCount || 1)
      .reduce((e, t) => e + t, 0);
  return {
    messages: o,
    endingMessageUUID: a,
    summarizedMessagesCount: n,
  };
};
function isPluginAllowed(e, t) {
  return (
    !!e &&
    (e.uuid === ToolboxSection6.f.uuid ||
      "PROVIDER_WEB_SEARCH" === e.providerToolID ||
      "get_web_search_results" === e.id ||
      "gpt_image_editor" === e.id ||
      "get_calculation_result" === e.id ||
      t)
  );
}
export { ChatUtilitiesSection1, ChatUtilitiesApi };
export {
  SharedEnvironmentApi,
  publicKeyBytes,
  jose,
  getLastMessageDate,
  latestDate,
  getMessageText,
  tryParseJson,
  jsonByteLength,
  examplesFolderId,
  SYNC_SECTIONS as e3,
  ProviderCatalogApi,
  roundTokenUsage as e7,
  UuidUtilitiesApi,
  AttachmentContentBuildersApi,
  formatBytes,
  ChatStorageSection8,
  countUserChats as rY,
  migrateUserProfileAPIKeys as tk,
  messageActions,
  ChatStorageSection3,
  getDeviceInstanceName,
  cloneValue,
};
export {
  joinClassNames,
  characterAvatarPaths,
  TRAINING_DATA_ACCESSIBILITY,
  polyfillFindLastIndex,
  keyboardShortcuts,
  isMacOS,
  ChatUtilitiesView3,
  estimatePromptCostUSD,
  isChatFeatureEnabled,
  migrateDefaultModel,
  migrateUserCharacters,
  migrateUserPromptsToIndexedDB,
  migrateUserCharactersToIndexedDB,
  migrateInstalledPluginsToIndexedDB,
  migrateChatList,
  migrateFolderList,
  migrateAnthropicEndpoint,
  normalizeUserProfiles,
  migrateUserProfileHistory,
  migrateDarkThemeToThemeMode,
  migrateSearchKeyToPlugin,
  removeLegacyTokenUsage,
  migrateFolderChatIds,
  restoreBuiltInAgentTypes,
  migrateCustomModels,
  migrateBlobStorage,
  migrateChatAgentReferences,
  migrateDefaultModelParameters,
  migrateProviderSettings,
  migrateInstalledModelIds,
  migrateMessageAnnotations,
  removeUnusedOpenRouterImages,
  normalizeChats,
  resolveApiOrigin,
  formatLocalizedDate,
  md5Hash,
  defaultModelId,
  createNewPlugin,
  speechRecognitionProviders,
  createSerialQueue,
  defaultSystemPrompt,
  defaultUnpinnedActions,
  suggestedModelIds,
  chatTitlePrompt,
  DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD,
  DEFAULT_QUEUE_DELAY_SECONDS,
  DEFAULT_SIDEBAR_COLOR_HUE,
  migrateUserProfileAPIKeys,
  uploadChatFile,
  defaultExportSelections,
  exceedsStorageAllowance,
  buildSyncChangeSet,
  clearAllStorageEntries,
  roundTokenUsage,
  SYNC_SECTIONS,
  collectMatchingResourceIds,
  defaultModelParameters,
  DATA_TYPE_LABELS,
  resourceTypes,
  getApiOrigin,
  DATA_TYPE_LABEL_MESSAGES,
  RESOURCE_TYPE_LABEL_MESSAGES,
  registerPasskey,
  shareTypes,
  DEFAULT_SPEECH_SETTINGS,
  parameterGroups,
  uploadAttachment,
  isWideViewport,
  isAgentPinned,
  getOutputCustomInstructions,
  isHtmlOrMarkdownToolMessage,
  DEFAULT_HIDDEN_INPUT_ACTIONS,
  createSyncExecutor,
  parseChatHash,
  countOutputSettingsChars,
  rC as _3,
  isSafariBrowser,
  handleHistoryMessagesResponseID,
  pickOutputSettings,
  getToolCallsFromMessage,
  accumulateTokenUsage,
  toPlainChatMessages,
  nameToHexColor,
  SIDEBAR_NAV_ITEMS,
  asArray,
  buildFolderTree,
  handleTextFilename,
  createShortId,
  hueToColor,
  getHueBackgroundColor,
  haveChatsChanged,
  uniqueTagsByName,
  isInIframe,
  verifyLicenseToken,
  handleKeyAsNewDevice,
  IS_TYPINGMIND_MAC_APP,
  hasPlanFeature,
  capitalize,
  decryptPayload,
  filterByTitleOrDescription,
  REVIEW_SITE_BADGES,
  getProviderTools,
  countUserChats,
  filterByTitleSearch,
  isPluginAllowed,
  hasRequiredPluginSettings,
  formatMessagesAsTranscript,
  getApiKeyButtonVisibility,
  handleArgsToolInfo,
  getTrainingDataQuery,
  pipeAsync,
  rr as o_,
  handleQueryData,
  handlePluginFunctionPluginResponse,
  extractPluginInput,
  appendTextToMessage,
  handleMessagesPercentageToCompress,
  providerToolDefinitions,
  validateUserSettings,
  DEFAULT_FUNCTION_SPEC,
  encryptSecret,
  mapServerPlugins,
  createImageThumbnail,
  OPENAI_SPEECH_VOICES,
  ChatUtilitiesView2,
  ChatUtilitiesView,
  escapeJsonString,
  getOAuthClientMetadata,
  computeTokenExpiryDate,
  mcpConnectFetch,
  getOAuthCallbackURL,
  formatTokenCount,
  isTouchDevice,
  EXAMPLE_USER_SETTINGS,
  createNewFunction,
  processMessages,
  summarizeAttachmentSizes,
};
export { loadExportArchive, loadJSZip, readZipEntryAsString };
export {
  isSkillPlugin,
  SKILLS_PLUGIN,
  PLUGIN_TYPE_SKILL,
  getAttachmentFormatFromMime,
  ATTACHMENT_FORMAT,
  getMimeTypeForPath,
  parseSkillFrontmatter,
  validateSkillFrontmatter,
  buildSkillCatalogueEntry,
  filterSkillPlugins,
  buildSkillsPrompt,
  SKILL_RUNTIME_ID,
  isInvalidSkillPathSegment,
  isValidSkillResourcePath,
  MAX_SKILL_RESOURCE_FILES,
  MAX_SKILL_RESOURCE_BYTES,
  ChatUtilities,
};
