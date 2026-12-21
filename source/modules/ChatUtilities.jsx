import { ClockSearchAndUtilityIcons } from "./icons/ClockSearchAndUtilityIcons.jsx";
import { MicrophoneIcon } from "./icons/MicrophoneIcon.jsx";
import { ChatbotIcon } from "./icons/ChatbotIcon.jsx";
import "./icons/NanoIdAndIcon.jsx";
import "buffer";
import { captureException } from "@sentry/browser";
import * as SimplewebauthnBrowserImport from "@simplewebauthn/browser";
import { browserSupportsWebAuthnAutofill } from "@simplewebauthn/browser";
import ColorHashColorHash from "color-hash";
import "crypto-js/aes";
import "crypto-js/enc-hex";
import "crypto-js/enc-utf8";
import "crypto-js/sha256";
import "./data/ExampleChatData.jsx";
import { WebpAssetFilenameCatalogApi as WebpAssetFilenameCatalogApiImport } from "./data/WebpAssetFilenameCatalog.jsx";
import { format as DateFnsFormat } from "date-fns";
import { de, el, es, fr, it, lb, pt, ru, uk, vi, zhCN } from "date-fns/locale";
import JsCookieJsCookie from "js-cookie";
import { resolveStoredLocale } from "./LocaleCookie.jsx";
import * as Lodash from "lodash";
import "md5";
import * as PapaparseImport from "papaparse";
import "ua-parser-js";
import { StackedCopyIcon } from "./icons/ClockSearchAndUtilityIcons.jsx";
import { LightbulbIcon } from "./icons/ClockSearchAndUtilityIcons.jsx";
import { BookmarkBookIcon } from "./ChatStorage.jsx";
import { PaperclipIcon } from "./ChatStorage.jsx";
import { PencilLineIcon } from "./ChatStorage.jsx";
import { MagicWandIcon } from "./ChatStorage.jsx";
import { APP_VERSION } from "./ChatStorage.jsx";
import { BuiltInPluginCatalogApi as BuiltInPluginCatalogApiImport } from "./data/BuiltInPluginCatalog.jsx";
import "./ChatStorage.jsx";
import { ChatStorageSection4 as ChatStorageSection4Import } from "./ChatStorage.jsx";
import { ChatStorageSection3 as ChatStorageSection3Import } from "./ChatStorage.jsx";
import { AttachmentContentBuildersApi as AttachmentContentBuildersApiImport } from "./attachments/AttachmentContentBuilders.jsx";
import "./attachments/AttachmentContentBuilders.jsx";
import { ChatStorageSection2 as ChatStorageSection2Import } from "./ChatStorage.jsx";
import { ChatStorageSection8 as ChatStorageSection8Import } from "./ChatStorage.jsx";
import "./ChatStorage.jsx";
import { ToolboxApi as ToolboxApiImport } from "./Toolbox.jsx";
import {
  getLocalStorage,
  isUsingLocalStorageFallback,
  getAppStorage,
} from "./Storage.jsx";
import { UuidUtilitiesApi as UuidUtilitiesApiImport } from "./state/UuidUtilities.jsx";
import "./state/UuidUtilities.jsx";
import { v5 } from "uuid";
import "./state/ApplicationConstants.jsx";
import "./attachments/PresignedResourceFetch.jsx";
import { ProviderCatalogApi as ProviderCatalogApiImport } from "./ProviderCatalog.jsx";
import { builtInModels, modelPricing } from "./ProviderCatalog.jsx";
import "./attachments/Base64DataUrlParser.jsx";
import { SharedEnvironmentApi as SharedEnvironmentApiImport } from "./state/SharedEnvironment.jsx";
import SharedEnvironment from "./state/SharedEnvironment.jsx";
import "js-yaml";
import {
  DOCUMENT_FILE_FORMAT,
  getFileFormatFromMimeType,
} from "./attachments/FileFormatAndMimeUtilities.jsx";
import { ToolboxSection6 as ToolboxSection6Import } from "./Toolbox.jsx";
import {
  getCloudUrl,
  getInstanceBaseHostname,
  getIndividualAppUrl,
} from "./state/RuntimeEnvironment.jsx";
import { isDevelopment } from "./state/RuntimeEnvironment.jsx";
import { ToolboxSection3 as ToolboxSection3Import } from "./Toolbox.jsx";
import * as JoseImport from "jose";
let ChatUtilitiesApi;
let ChatUtilitiesSection1;
let value;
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
    return assertNoInfiniteLoop;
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
    return function e(object, object2) {
      if (object === object2) return true;
      if (
        "object" != typeof object ||
        null === object ||
        "object" != typeof object2 ||
        null === object2
      )
        return object === object2;
      if (Array.isArray(object) && Array.isArray(object2)) {
        if (object.length !== object2.length) return false;
        for (let index = 0; index < object.length; index++)
          if (!e(object[index], object2[index])) return false;
        return true;
      }
      let keys = Object.keys(object),
        keys2 = Object.keys(object2);
      if (keys.length !== keys2.length) return false;
      for (let key of keys)
        if (!keys2.includes(key) || !e(object[key], object2[key])) return false;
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
    return getPluginResponseData;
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
    return helper3;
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
let ATTACHMENT_FORMAT = Object.freeze({
  TEXT: DOCUMENT_FILE_FORMAT.TEXT,
  PDF: DOCUMENT_FILE_FORMAT.PDF,
  DOCX: DOCUMENT_FILE_FORMAT.DOCX,
  XLSX: DOCUMENT_FILE_FORMAT.XLSX,
  IMAGE: "image",
  BINARY: "binary",
});
let getAttachmentFormatFromMime = (text) =>
  ("string" == typeof text ? text.toLowerCase() : "").startsWith("image/")
    ? ATTACHMENT_FORMAT.IMAGE
    : getFileFormatFromMimeType(text) || ATTACHMENT_FORMAT.BINARY;
let handleZipSourcePath = async ({ zipSource, path }) => {
  let jSZip = await loadJSZip(),
    value2 = (await jSZip.loadAsync(zipSource)).file(path);
  if (!value2) throw Error(`Resource "${path}" not present in skill bundle.`);
  let mimeTypeForPath = getMimeTypeForPath(path);
  return getAttachmentFormatFromMime(mimeTypeForPath) === ATTACHMENT_FORMAT.TEXT
    ? {
        textContent: await value2.async("string"),
        base64Content: null,
        mimeType: mimeTypeForPath,
      }
    : {
        textContent: null,
        base64Content: await value2.async("base64"),
        mimeType: mimeTypeForPath,
      };
};
const SKILLS_PLUGIN = {
  uuid: text2,
  id: SKILL_RUNTIME_ID,
  title: "Skills",
  internalPlugin: true,
  userSettings: [],
  pluginFunctions: [
    {
      id: "fn_load_skill",
      name: "Load skill",
      openaiSpec: {
        name: text3,
      },
    },
    {
      id: "fn_read_skill_resource",
      name: "Read skill resource",
      openaiSpec: {
        name: text4,
      },
    },
  ],
};
ChatUtilitiesSection1 = {
  I: MAX_SKILL_RESOURCE_BYTES,
  i: MAX_SKILL_RESOURCE_FILES,
  f: ChatUtilities,
  r: PLUGIN_TYPE_SKILL,
  E: ChatUtilities_E,
  s: SKILL_RUNTIME_ID,
  d: SKILLS_PLUGIN,
  n: text2,
  S: text3,
  t: text4,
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
let colorHashColorHash = new ColorHashColorHash({
  lightness: 0.4,
});
let textEncoder = new TextEncoder();
let jsonByteLength = (value2) =>
  textEncoder.encode(JSON.stringify(value2)).length;
import { verifyLicenseToken } from "./ChatUtilitiesParts/verifyLicenseToken.jsx";
import { normalizeChats } from "./ChatUtilitiesParts/normalizeChats.jsx";
let resolveApiOrigin = (value2) =>
  ChatStorageSection2.f
    ? window.location.origin
    : isDevelopment()
      ? ""
      : value2
        ? `https://${value2}`
        : getCloudUrl();
let getApiOrigin = (value2) => resolveApiOrigin(value2);
let tryParseJson = (json) => {
  try {
    return JSON.parse(json);
  } catch (error) {
    return null;
  }
};
import { buildSyncChangeSet } from "./ChatUtilitiesParts/buildSyncChangeSet.jsx";
import "./ChatUtilitiesParts/getModelPrice.jsx";
let isChatFeatureEnabled = (text, value2) => {
  let record,
    [value3, value4] = text.split(".");
  return "object" ==
    typeof (record = value4
      ? (value2?.[value3]?.[value4] ?? defaultChatFeatures[value3]?.[value4])
      : (value2?.[value3] ?? defaultChatFeatures[value3]))
    ? Object.keys(record).some((item) =>
        isChatFeatureEnabled(`${text}.${item}`, value2),
      )
    : !!record;
};
import { migrateBlobStorage } from "./migrations/migrateBlobStorage.jsx";
import { migrateChatAgentReferences } from "./migrations/migrateChatAgentReferences.jsx";
let migrateUserPromptsToIndexedDB = async () => {
  let value2 = tryParseJson(getLocalStorage().getItem("TM_useUserPrompts"));
  if (value2 && Array.isArray(value2)) {
    if (!(await isUsingLocalStorageFallback())) {
      await getAppStorage().set("TM_useUserPrompts", value2);
      getLocalStorage().removeItem("TM_useUserPrompts");
    }
  }
};
let migrateUserCharactersToIndexedDB = async () => {
  let value2 = tryParseJson(getLocalStorage().getItem("TM_useUserCharacters"));
  if (value2 && Array.isArray(value2)) {
    if (!(await isUsingLocalStorageFallback())) {
      await getAppStorage().set("TM_useUserCharacters", value2);
      getLocalStorage().removeItem("TM_useUserCharacters");
    }
  }
};
import { restoreBuiltInAgentTypes } from "./migrations/restoreBuiltInAgentTypes.jsx";
import { migrateCustomModels } from "./migrations/migrateCustomModels.jsx";
let migrateInstalledPluginsToIndexedDB = async () => {
  let value2 = tryParseJson(
    getLocalStorage().getItem("TM_useInstalledPlugins"),
  );
  if (value2 && Array.isArray(value2)) {
    if (!(await isUsingLocalStorageFallback())) {
      await getAppStorage().set("TM_useInstalledPlugins", value2);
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
import { migrateFolderChatIds } from "./migrations/migrateFolderChatIds.jsx";
import { migrateDefaultModelParameters } from "./migrations/migrateDefaultModelParameters.jsx";
import { migrateProviderSettings } from "./migrations/migrateProviderSettings.jsx";
import { migrateUserProfileHistory } from "./migrations/migrateUserProfileHistory.jsx";
import { migrateMessageAnnotations } from "./migrations/migrateMessageAnnotations.jsx";
import { removeUnusedOpenRouterImages } from "./migrations/removeUnusedOpenRouterImages.jsx";
import { createProviderToolDefinitions } from "./ChatUtilitiesParts/providerToolDefinitions.jsx";
let providerToolDefinitions = createProviderToolDefinitions();
Object.fromEntries(
  Lodash.default
    .uniq([
      defaultModelId,
      ...((value = Object.values(builtInModels).filter((item) => {
        let amount = 1e3 * (modelPricing[item.id]?.completion || 0);
        return (
          "openai" === item.providerID &&
          item.id.startsWith("gpt-") &&
          !item.id.includes("codex") &&
          !item.deprecated &&
          !item.bodyParams &&
          item.releaseDate &&
          amount >= 2 &&
          amount <= 10
        );
      })),
      Lodash.default
        .orderBy(value, "releaseDate", "desc")
        .slice(0, 3)
        .map((item) => item.id)),
    ])
    .map((item) => [item, true]),
);
import { createMessageActions } from "./ChatUtilitiesParts/messageActions.jsx";
let messageActions = createMessageActions();
let defaultUnpinnedActions = messageActions
  .filter((messageAction) => messageAction.defaultUnpinned)
  .map((item) => item.id);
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
let options4 = {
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
let formatLocalizedDate = (value2, value3) => {
  let storedLocale = resolveStoredLocale();
  return DateFnsFormat(value2, value3, {
    locale: options4[storedLocale?.replace("-", "")],
  });
};
let nameToHexColor = (value2) => colorHashColorHash.hex(value2);
let IS_TYPINGMIND_MAC_APP =
  "u" < typeof navigator ||
  (navigator.userAgent || navigator.vendor || window.opera || "").includes(
    "TypingMindMac",
  );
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
import { normalizeUserProfiles } from "./migrations/normalizeUserProfiles.jsx";
let migrateDarkThemeToThemeMode = async () => {
  let tryParseJsonResult = tryParseJson(
    getLocalStorage().getItem("TM_useDarkTheme"),
  );
  if (null !== tryParseJsonResult) {
    getLocalStorage().setItem(
      "TM_useThemeMode",
      JSON.stringify(tryParseJsonResult ? "dark" : "light"),
    );
    getLocalStorage().removeItem("TM_useDarkTheme");
  }
};
import { handleKeyAsNewDevice } from "./ChatUtilitiesParts/handleKeyAsNewDevice.jsx";
import { processMessages } from "./ChatUtilitiesParts/processMessages.jsx";
new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "usd",
});
import { handleQueryData } from "./ChatUtilitiesParts/handleQueryData.jsx";
import { uploadChatFile } from "./ChatUtilitiesParts/uploadChatFile.jsx";
import { collectMatchingResourceIds } from "./ChatUtilitiesParts/collectMatchingResourceIds.jsx";
import { createCharacterAvatarPaths } from "./ChatUtilitiesParts/characterAvatarPaths.jsx";
import {
  TRAINING_DATA_ACCESSIBILITY,
  getTrainingDataQuery,
} from "./ChatUtilitiesParts/helpers/getTrainingDataQuery.jsx";
import { RESOURCE_TYPE_LABEL_MESSAGES } from "./ChatUtilitiesParts/data/RESOURCE_TYPE_LABEL_MESSAGES.jsx";
import { DATA_TYPE_LABELS } from "./ChatUtilitiesParts/data/DATA_TYPE_LABELS.jsx";
import { DATA_TYPE_LABEL_MESSAGES } from "./ChatUtilitiesParts/data/DATA_TYPE_LABEL_MESSAGES.jsx";
import { resourceTypes } from "./ChatUtilitiesParts/data/resourceTypes.jsx";
import { keyboardShortcuts } from "./ChatUtilitiesParts/data/keyboardShortcuts.jsx";
import { defaultModelId } from "./ChatUtilitiesParts/data/defaultModelId.jsx";
import { defaultModelParameters } from "./ChatUtilitiesParts/data/defaultModelParameters.jsx";
import { DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD } from "./ChatUtilitiesParts/data/DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD.jsx";
import { DEFAULT_QUEUE_DELAY_SECONDS } from "./ChatUtilitiesParts/data/DEFAULT_QUEUE_DELAY_SECONDS.jsx";
import { DEFAULT_SIDEBAR_COLOR_HUE } from "./ChatUtilitiesParts/data/DEFAULT_SIDEBAR_COLOR_HUE.jsx";
import { parameterGroups } from "./ChatUtilitiesParts/data/parameterGroups.jsx";
import { defaultExportSelections } from "./ChatUtilitiesParts/data/defaultExportSelections.jsx";
import { defaultSystemPrompt } from "./ChatUtilitiesParts/data/defaultSystemPrompt.jsx";
import { chatTitlePrompt } from "./ChatUtilitiesParts/data/chatTitlePrompt.jsx";
import { suggestedModelIds } from "./ChatUtilitiesParts/data/suggestedModelIds.jsx";
import { examplesFolderId } from "./ChatUtilitiesParts/data/examplesFolderId.jsx";
import {
  DEFAULT_FUNCTION_SPEC,
  createNewFunction,
  createNewPlugin,
} from "./ChatUtilitiesParts/helpers/createNewPlugin.jsx";
import { EXAMPLE_USER_SETTINGS } from "./ChatUtilitiesParts/data/EXAMPLE_USER_SETTINGS.jsx";
import { OPENAI_SPEECH_VOICES } from "./ChatUtilitiesParts/data/OPENAI_SPEECH_VOICES.jsx";
import { shareTypes } from "./ChatUtilitiesParts/data/shareTypes.jsx";
import { REVIEW_SITE_BADGES } from "./ChatUtilitiesParts/data/REVIEW_SITE_BADGES.jsx";
import { SYNC_SECTIONS } from "./ChatUtilitiesParts/data/SYNC_SECTIONS.jsx";
import { speechRecognitionProviders } from "./ChatUtilitiesParts/data/speechRecognitionProviders.jsx";
import { appendTextToMessage } from "./ChatUtilitiesParts/helpers/appendTextToMessage.jsx";
import { estimatePromptCostUSD } from "./ChatUtilitiesParts/helpers/estimatePromptCostUSD.jsx";
import { computeTokenExpiryDate } from "./ChatUtilitiesParts/helpers/computeTokenExpiryDate.jsx";
import {
  ChatUtilitiesView3,
  capitalize,
  formatMessagesAsTranscript,
  getMessageText,
} from "./ChatUtilitiesParts/views/ChatUtilitiesView3.jsx";
import { assertNoInfiniteLoop } from "./ChatUtilitiesParts/helpers/assertNoInfiniteLoop.jsx";
import { isHtmlOrMarkdownToolMessage } from "./ChatUtilitiesParts/helpers/isHtmlOrMarkdownToolMessage.jsx";
import { summarizeAttachmentSizes } from "./ChatUtilitiesParts/helpers/summarizeAttachmentSizes.jsx";
import { joinClassNames } from "./ChatUtilitiesParts/helpers/joinClassNames.jsx";
import { clearAllStorageEntries } from "./ChatUtilitiesParts/helpers/clearAllStorageEntries.jsx";
import {
  cloneValue,
  uploadAttachment,
} from "./ChatUtilitiesParts/helpers/uploadAttachment.jsx";
import { haveChatsChanged } from "./ChatUtilitiesParts/helpers/haveChatsChanged.jsx";
import { extractPluginInput } from "./ChatUtilitiesParts/helpers/extractPluginInput.jsx";
import { toPlainChatMessages } from "./ChatUtilitiesParts/helpers/toPlainChatMessages.jsx";
import { createSerialQueue } from "./ChatUtilitiesParts/helpers/createSerialQueue.jsx";
import { handleTextFilename } from "./ChatUtilitiesParts/helpers/handleTextFilename.jsx";
import { createShortId } from "./ChatUtilitiesParts/helpers/createShortId.jsx";
import { createSyncExecutor } from "./ChatUtilitiesParts/helpers/createSyncExecutor.jsx";
import { ChatUtilitiesView2 } from "./ChatUtilitiesParts/views/ChatUtilitiesView2.jsx";
import { ChatUtilitiesView } from "./ChatUtilitiesParts/views/ChatUtilitiesView.jsx";
import { handleMessagesPercentageToCompress } from "./ChatUtilitiesParts/helpers/handleMessagesPercentageToCompress.jsx";
import { decryptPayload } from "./ChatUtilitiesParts/helpers/decryptPayload.jsx";
import { encryptSecret } from "./ChatUtilitiesParts/helpers/encryptSecret.jsx";
import { escapeJsonString } from "./ChatUtilitiesParts/helpers/escapeJsonString.jsx";
import { asArray } from "./ChatUtilitiesParts/helpers/asArray.jsx";
import { mcpConnectFetch } from "./ChatUtilitiesParts/helpers/mcpConnectFetch.jsx";
import { pipeAsync } from "./ChatUtilitiesParts/helpers/pipeAsync.jsx";
import { formatBytes } from "./ChatUtilitiesParts/helpers/formatBytes.jsx";
import { formatTokenCount } from "./ChatUtilitiesParts/helpers/formatTokenCount.jsx";
import { getHueBackgroundColor } from "./ChatUtilitiesParts/helpers/getHueBackgroundColor.jsx";
import { countUserChats } from "./ChatUtilitiesParts/helpers/countUserChats.jsx";
import { getOAuthCallbackURL } from "./ChatUtilitiesParts/helpers/getOAuthCallbackURL.jsx";
import { buildFolderTree } from "./ChatUtilitiesParts/helpers/buildFolderTree.jsx";
import { getApiKeyButtonVisibility } from "./ChatUtilitiesParts/helpers/getApiKeyButtonVisibility.jsx";
import {
  countOutputSettingsChars,
  pickOutputSettings,
} from "./ChatUtilitiesParts/helpers/countOutputSettingsChars.jsx";
import { getOutputCustomInstructions } from "./ChatUtilitiesParts/helpers/getOutputCustomInstructions.jsx";
import { handlePluginFunctionPluginResponse } from "./ChatUtilitiesParts/helpers/handlePluginFunctionPluginResponse.jsx";
import { hueToColor } from "./ChatUtilitiesParts/helpers/hueToColor.jsx";
import { handleArgsToolInfo } from "./ChatUtilitiesParts/helpers/handleArgsToolInfo.jsx";
import { getToolCallsFromMessage } from "./ChatUtilitiesParts/helpers/getToolCallsFromMessage.jsx";
import { getPluginResponseData } from "./ChatUtilitiesParts/helpers/getPluginResponseData.jsx";
import { uniqueTagsByName } from "./ChatUtilitiesParts/helpers/uniqueTagsByName.jsx";
import { hasRequiredPluginSettings } from "./ChatUtilitiesParts/helpers/hasRequiredPluginSettings.jsx";
import { isAgentPinned } from "./ChatUtilitiesParts/helpers/isAgentPinned.jsx";
import { isWideViewport } from "./ChatUtilitiesParts/helpers/isWideViewport.jsx";
import { hasPlanFeature } from "./ChatUtilitiesParts/helpers/hasPlanFeature.jsx";
import { isInIframe } from "./ChatUtilitiesParts/helpers/isInIframe.jsx";
import { isMacOS } from "./ChatUtilitiesParts/helpers/isMacOS.jsx";
import { exceedsStorageAllowance } from "./ChatUtilitiesParts/helpers/exceedsStorageAllowance.jsx";
import { isSafariBrowser } from "./ChatUtilitiesParts/helpers/isSafariBrowser.jsx";
import { isTouchDevice } from "./ChatUtilitiesParts/helpers/isTouchDevice.jsx";
import { mapServerPlugins } from "./ChatUtilitiesParts/helpers/mapServerPlugins.jsx";
import { migrateUserProfileAPIKeys } from "./ChatUtilitiesParts/helpers/migrateUserProfileAPIKeys.jsx";
import { parseChatHash } from "./ChatUtilitiesParts/helpers/parseChatHash.jsx";
import { polyfillFindLastIndex } from "./ChatUtilitiesParts/helpers/polyfillFindLastIndex.jsx";
import { removeLegacyTokenUsage } from "./ChatUtilitiesParts/helpers/removeLegacyTokenUsage.jsx";
import { helper3 } from "./ChatUtilitiesParts/helpers/helper3.jsx";
import { createImageThumbnail } from "./ChatUtilitiesParts/helpers/createImageThumbnail.jsx";
import { roundTokenUsage } from "./ChatUtilitiesParts/helpers/roundTokenUsage.jsx";
import {
  filterByTitleOrDescription,
  filterByTitleSearch,
} from "./ChatUtilitiesParts/helpers/filterByTitleOrDescription.jsx";
import { sha256Hex } from "./ChatUtilitiesParts/helpers/sha256Hex.jsx";
import { md5Hash } from "./ChatUtilitiesParts/helpers/md5Hash.jsx";
import { handleHistoryMessagesResponseID } from "./ChatUtilitiesParts/helpers/handleHistoryMessagesResponseID.jsx";
import { accumulateTokenUsage } from "./ChatUtilitiesParts/helpers/accumulateTokenUsage.jsx";
import { validateUserSettings } from "./ChatUtilitiesParts/helpers/validateUserSettings.jsx";
import { loadJSZip } from "./ChatUtilitiesParts/helpers/loadExportArchive.jsx";
import { getMimeTypeForPath } from "./ChatUtilitiesParts/helpers/getMimeTypeForPath.jsx";
import {
  SKILL_RUNTIME_ID,
  buildSkillPluginFunctions,
  text2,
  text3,
  text4,
} from "./ChatUtilitiesParts/helpers/buildSkillPluginFunctions.jsx";
import { MAX_SKILL_RESOURCE_BYTES } from "./ChatUtilitiesParts/data/MAX_SKILL_RESOURCE_BYTES.jsx";
import { MAX_SKILL_RESOURCE_FILES } from "./ChatUtilitiesParts/data/MAX_SKILL_RESOURCE_FILES.jsx";
import { ChatUtilities } from "./ChatUtilitiesParts/data/ChatUtilities.jsx";
import {
  PLUGIN_TYPE_SKILL,
  buildSkillCatalogueEntry,
  filterSkillPlugins,
  isSkillPlugin,
} from "./ChatUtilitiesParts/helpers/buildSkillCatalogueEntry.jsx";
import { ChatUtilities_E } from "./ChatUtilitiesParts/data/ChatUtilities_E.jsx";
import { buildSkillsPrompt } from "./ChatUtilitiesParts/helpers/buildSkillsPrompt.jsx";
import { isInvalidSkillPathSegment } from "./ChatUtilitiesParts/helpers/isInvalidSkillPathSegment.jsx";
import { isValidSkillResourcePath } from "./ChatUtilitiesParts/helpers/isValidSkillResourcePath.jsx";
import { parseSkillFrontmatter } from "./ChatUtilitiesParts/helpers/parseSkillFrontmatter.jsx";
import { validateSkillFrontmatter } from "./ChatUtilitiesParts/helpers/validateSkillFrontmatter.jsx";
import { text6 } from "./ChatUtilitiesParts/data/text6.jsx";
export {
  loadJSZip,
  readZipEntryAsString,
  loadExportArchive,
} from "./ChatUtilitiesParts/helpers/loadExportArchive.jsx";
export {
  PLUGIN_TYPE_SKILL,
  isSkillPlugin,
  buildSkillCatalogueEntry,
  filterSkillPlugins,
} from "./ChatUtilitiesParts/helpers/buildSkillCatalogueEntry.jsx";
export { SKILL_RUNTIME_ID } from "./ChatUtilitiesParts/helpers/buildSkillPluginFunctions.jsx";
export { getMimeTypeForPath } from "./ChatUtilitiesParts/helpers/getMimeTypeForPath.jsx";
export { MAX_SKILL_RESOURCE_BYTES } from "./ChatUtilitiesParts/data/MAX_SKILL_RESOURCE_BYTES.jsx";
export { MAX_SKILL_RESOURCE_FILES } from "./ChatUtilitiesParts/data/MAX_SKILL_RESOURCE_FILES.jsx";
export { ChatUtilities } from "./ChatUtilitiesParts/data/ChatUtilities.jsx";
export { buildSkillsPrompt } from "./ChatUtilitiesParts/helpers/buildSkillsPrompt.jsx";
export { isInvalidSkillPathSegment } from "./ChatUtilitiesParts/helpers/isInvalidSkillPathSegment.jsx";
export { isValidSkillResourcePath } from "./ChatUtilitiesParts/helpers/isValidSkillResourcePath.jsx";
export { parseSkillFrontmatter } from "./ChatUtilitiesParts/helpers/parseSkillFrontmatter.jsx";
export { validateSkillFrontmatter } from "./ChatUtilitiesParts/helpers/validateSkillFrontmatter.jsx";
export { isTouchDevice } from "./ChatUtilitiesParts/helpers/isTouchDevice.jsx";
export { createSerialQueue } from "./ChatUtilitiesParts/helpers/createSerialQueue.jsx";
export { examplesFolderId } from "./ChatUtilitiesParts/data/examplesFolderId.jsx";
export { exceedsStorageAllowance } from "./ChatUtilitiesParts/helpers/exceedsStorageAllowance.jsx";
export { defaultSystemPrompt } from "./ChatUtilitiesParts/data/defaultSystemPrompt.jsx";
export { defaultModelId } from "./ChatUtilitiesParts/data/defaultModelId.jsx";
export { suggestedModelIds } from "./ChatUtilitiesParts/data/suggestedModelIds.jsx";
export { md5Hash } from "./ChatUtilitiesParts/helpers/md5Hash.jsx";
export {
  getMessageText,
  capitalize,
  formatMessagesAsTranscript,
  ChatUtilitiesView3,
} from "./ChatUtilitiesParts/views/ChatUtilitiesView3.jsx";
export {
  latestDate,
  getLastMessageDate,
} from "./ChatUtilitiesParts/helpers/getLastMessageDate.jsx";
export {
  SYNC_SECTIONS as e3,
  SYNC_SECTIONS,
} from "./ChatUtilitiesParts/data/SYNC_SECTIONS.jsx";
export { estimatePromptCostUSD } from "./ChatUtilitiesParts/helpers/estimatePromptCostUSD.jsx";
export {
  roundTokenUsage as e7,
  roundTokenUsage,
} from "./ChatUtilitiesParts/helpers/roundTokenUsage.jsx";
export { accumulateTokenUsage } from "./ChatUtilitiesParts/helpers/accumulateTokenUsage.jsx";
export { defaultExportSelections } from "./ChatUtilitiesParts/data/defaultExportSelections.jsx";
export { hasPlanFeature } from "./ChatUtilitiesParts/helpers/hasPlanFeature.jsx";
export { removeLegacyTokenUsage } from "./ChatUtilitiesParts/helpers/removeLegacyTokenUsage.jsx";
export {
  migrateUserProfileAPIKeys as tk,
  migrateUserProfileAPIKeys,
} from "./ChatUtilitiesParts/helpers/migrateUserProfileAPIKeys.jsx";
export { formatBytes } from "./ChatUtilitiesParts/helpers/formatBytes.jsx";
export { buildFolderTree } from "./ChatUtilitiesParts/helpers/buildFolderTree.jsx";
export { keyboardShortcuts } from "./ChatUtilitiesParts/data/keyboardShortcuts.jsx";
export { getDeviceInstanceName } from "./ChatUtilitiesParts/helpers/getDeviceInstanceName.jsx";
export { joinClassNames } from "./ChatUtilitiesParts/helpers/joinClassNames.jsx";
export { uniqueTagsByName } from "./ChatUtilitiesParts/helpers/uniqueTagsByName.jsx";
export { toPlainChatMessages } from "./ChatUtilitiesParts/helpers/toPlainChatMessages.jsx";
export { hasRequiredPluginSettings } from "./ChatUtilitiesParts/helpers/hasRequiredPluginSettings.jsx";
export {
  TRAINING_DATA_ACCESSIBILITY,
  getTrainingDataQuery,
} from "./ChatUtilitiesParts/helpers/getTrainingDataQuery.jsx";
export { createShortId } from "./ChatUtilitiesParts/helpers/createShortId.jsx";
export { handleTextFilename } from "./ChatUtilitiesParts/helpers/handleTextFilename.jsx";
export { isAgentPinned } from "./ChatUtilitiesParts/helpers/isAgentPinned.jsx";
export { OPENAI_SPEECH_VOICES } from "./ChatUtilitiesParts/data/OPENAI_SPEECH_VOICES.jsx";
export { clearAllStorageEntries } from "./ChatUtilitiesParts/helpers/clearAllStorageEntries.jsx";
export { isInIframe } from "./ChatUtilitiesParts/helpers/isInIframe.jsx";
export { asArray } from "./ChatUtilitiesParts/helpers/asArray.jsx";
export { hueToColor } from "./ChatUtilitiesParts/helpers/hueToColor.jsx";
export { getHueBackgroundColor } from "./ChatUtilitiesParts/helpers/getHueBackgroundColor.jsx";
export { DEFAULT_SIDEBAR_COLOR_HUE } from "./ChatUtilitiesParts/data/DEFAULT_SIDEBAR_COLOR_HUE.jsx";
export { resourceTypes } from "./ChatUtilitiesParts/data/resourceTypes.jsx";
export { DATA_TYPE_LABELS } from "./ChatUtilitiesParts/data/DATA_TYPE_LABELS.jsx";
export { DATA_TYPE_LABEL_MESSAGES } from "./ChatUtilitiesParts/data/DATA_TYPE_LABEL_MESSAGES.jsx";
export { RESOURCE_TYPE_LABEL_MESSAGES } from "./ChatUtilitiesParts/data/RESOURCE_TYPE_LABEL_MESSAGES.jsx";
export { shareTypes } from "./ChatUtilitiesParts/data/shareTypes.jsx";
export { ChatUtilitiesView } from "./ChatUtilitiesParts/views/ChatUtilitiesView.jsx";
export { formatTokenCount } from "./ChatUtilitiesParts/helpers/formatTokenCount.jsx";
export { handleArgsToolInfo } from "./ChatUtilitiesParts/helpers/handleArgsToolInfo.jsx";
export { handlePluginFunctionPluginResponse } from "./ChatUtilitiesParts/helpers/handlePluginFunctionPluginResponse.jsx";
export { getPluginResponseData as o_ } from "./ChatUtilitiesParts/helpers/getPluginResponseData.jsx";
export { validateUserSettings } from "./ChatUtilitiesParts/helpers/validateUserSettings.jsx";
export {
  cloneValue,
  uploadAttachment,
} from "./ChatUtilitiesParts/helpers/uploadAttachment.jsx";
export { isHtmlOrMarkdownToolMessage } from "./ChatUtilitiesParts/helpers/isHtmlOrMarkdownToolMessage.jsx";
export { isWideViewport } from "./ChatUtilitiesParts/helpers/isWideViewport.jsx";
export { getApiKeyButtonVisibility } from "./ChatUtilitiesParts/helpers/getApiKeyButtonVisibility.jsx";
export { parseChatHash } from "./ChatUtilitiesParts/helpers/parseChatHash.jsx";
export { getOAuthCallbackURL } from "./ChatUtilitiesParts/helpers/getOAuthCallbackURL.jsx";
export { EXAMPLE_USER_SETTINGS } from "./ChatUtilitiesParts/data/EXAMPLE_USER_SETTINGS.jsx";
export {
  createNewPlugin,
  DEFAULT_FUNCTION_SPEC,
  createNewFunction,
} from "./ChatUtilitiesParts/helpers/createNewPlugin.jsx";
export { parameterGroups } from "./ChatUtilitiesParts/data/parameterGroups.jsx";
export { ChatUtilitiesView2 } from "./ChatUtilitiesParts/views/ChatUtilitiesView2.jsx";
export { speechRecognitionProviders } from "./ChatUtilitiesParts/data/speechRecognitionProviders.jsx";
export { isSafariBrowser } from "./ChatUtilitiesParts/helpers/isSafariBrowser.jsx";
export {
  filterByTitleSearch,
  filterByTitleOrDescription,
} from "./ChatUtilitiesParts/helpers/filterByTitleOrDescription.jsx";
export { chatTitlePrompt } from "./ChatUtilitiesParts/data/chatTitlePrompt.jsx";
export { REVIEW_SITE_BADGES } from "./ChatUtilitiesParts/data/REVIEW_SITE_BADGES.jsx";
export { createSyncExecutor } from "./ChatUtilitiesParts/helpers/createSyncExecutor.jsx";
export { assertNoInfiniteLoop as _3 } from "./ChatUtilitiesParts/helpers/assertNoInfiniteLoop.jsx";
export { getOutputCustomInstructions } from "./ChatUtilitiesParts/helpers/getOutputCustomInstructions.jsx";
export {
  pickOutputSettings,
  countOutputSettingsChars,
} from "./ChatUtilitiesParts/helpers/countOutputSettingsChars.jsx";
export { appendTextToMessage } from "./ChatUtilitiesParts/helpers/appendTextToMessage.jsx";
export { pipeAsync } from "./ChatUtilitiesParts/helpers/pipeAsync.jsx";
export { haveChatsChanged } from "./ChatUtilitiesParts/helpers/haveChatsChanged.jsx";
export { isMacOS } from "./ChatUtilitiesParts/helpers/isMacOS.jsx";
export { escapeJsonString } from "./ChatUtilitiesParts/helpers/escapeJsonString.jsx";
export { polyfillFindLastIndex } from "./ChatUtilitiesParts/helpers/polyfillFindLastIndex.jsx";
export { DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD } from "./ChatUtilitiesParts/data/DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD.jsx";
export { DEFAULT_QUEUE_DELAY_SECONDS } from "./ChatUtilitiesParts/data/DEFAULT_QUEUE_DELAY_SECONDS.jsx";
export { handleHistoryMessagesResponseID } from "./ChatUtilitiesParts/helpers/handleHistoryMessagesResponseID.jsx";
export { createImageThumbnail } from "./ChatUtilitiesParts/helpers/createImageThumbnail.jsx";
export { decryptPayload } from "./ChatUtilitiesParts/helpers/decryptPayload.jsx";
export { encryptSecret } from "./ChatUtilitiesParts/helpers/encryptSecret.jsx";
export { getToolCallsFromMessage } from "./ChatUtilitiesParts/helpers/getToolCallsFromMessage.jsx";
export { extractPluginInput } from "./ChatUtilitiesParts/helpers/extractPluginInput.jsx";
export {
  countUserChats as rY,
  countUserChats,
} from "./ChatUtilitiesParts/helpers/countUserChats.jsx";
export { summarizeAttachmentSizes } from "./ChatUtilitiesParts/helpers/summarizeAttachmentSizes.jsx";
export { computeTokenExpiryDate } from "./ChatUtilitiesParts/helpers/computeTokenExpiryDate.jsx";
export { mapServerPlugins } from "./ChatUtilitiesParts/helpers/mapServerPlugins.jsx";
export { mcpConnectFetch } from "./ChatUtilitiesParts/helpers/mcpConnectFetch.jsx";
export { defaultModelParameters } from "./ChatUtilitiesParts/data/defaultModelParameters.jsx";
export { handleMessagesPercentageToCompress } from "./ChatUtilitiesParts/helpers/handleMessagesPercentageToCompress.jsx";
let characterAvatarPaths = createCharacterAvatarPaths();
messageActions.map((messageAction) => ({
  id: messageAction.id,
  title: messageAction.label,
}));
let registerPasskey = async () => {
  let browserSupportsWebAuthnAutofillResult,
    response = await fetch(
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
  if (!response.ok) throw Error("Failed to create passkey. Please try again.");
  let data = await response.json();
  try {
    browserSupportsWebAuthnAutofillResult =
      await browserSupportsWebAuthnAutofill({
        optionsJSON: data,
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
            credential: browserSupportsWebAuthnAutofillResult,
          }),
        },
      )
    ).ok
  )
    throw Error("Failed to verify passkey registration.");
  return true;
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
  (item) => item.defaultUnpinned,
).map((item) => item.id);
let getOAuthClientMetadata = (value2) => ({
  name: "TypingMind",
  title: "TypingMind - All-in-one AI Workspace",
  version: APP_VERSION || "1.0.0",
  redirectURI: value2
    ? (isDevelopment()
        ? "http://localhost:9571"
        : ((value3, { allowCustomDomain = true } = {}) => {
            let hostname,
              text = "https";
            if (value3) {
              if (
                value3.hostname &&
                (allowCustomDomain || ChatStorageSection2.f)
              )
                "localhost" === (hostname = value3.hostname).split(":")[0] &&
                  (text = "http");
              else {
                let INSTANCE_BASE_HOSTNAME = isDevelopment()
                  ? SharedEnvironment.sharedEnv.INSTANCE_BASE_HOSTNAME ||
                    "typingcloud.local:18151"
                  : getInstanceBaseHostname();
                hostname = `${value3.subdomain}.${INSTANCE_BASE_HOSTNAME}`;
              }
            } else {
              let uRL = new URL(getIndividualAppUrl());
              text = uRL.protocol.replace(":", "");
              hostname = uRL.host;
            }
            return `${text}://${hostname}`;
          })(value2)) + "/oauth/callback"
    : isDevelopment()
      ? "http://localhost:8151"
      : window.location.origin,
  protocolVersion: "2025-06-18",
});
let getProviderTools = () =>
  providerToolDefinitions
    .filter((providerToolDefinition) => !providerToolDefinition.hidden)
    .map((item) => ({
      id: v5(item.id, text6),
      uuid: v5(item.id, text6),
      sourceUUID: null,
      title: item.name,
      iconURL: item.iconURL,
      overviewMarkdown: item.description || "",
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
      providerToolID: item.id,
    }));
function isPluginAllowed(value2, value3) {
  return (
    !!value2 &&
    (value2.uuid === ToolboxSection6.f.uuid ||
      "PROVIDER_WEB_SEARCH" === value2.providerToolID ||
      "get_web_search_results" === value2.id ||
      "gpt_image_editor" === value2.id ||
      "get_calculation_result" === value2.id ||
      value3)
  );
}
export { ChatUtilitiesSection1, ChatUtilitiesApi };
export {
  SharedEnvironmentApi,
  publicKeyBytes,
  jose,
  tryParseJson,
  jsonByteLength,
  ProviderCatalogApi,
  UuidUtilitiesApi,
  AttachmentContentBuildersApi,
  ChatStorageSection8,
  messageActions,
  ChatStorageSection3,
};
export {
  characterAvatarPaths,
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
  defaultUnpinnedActions,
  uploadChatFile,
  buildSyncChangeSet,
  collectMatchingResourceIds,
  getApiOrigin,
  registerPasskey,
  DEFAULT_SPEECH_SETTINGS,
  DEFAULT_HIDDEN_INPUT_ACTIONS,
  nameToHexColor,
  SIDEBAR_NAV_ITEMS,
  verifyLicenseToken,
  handleKeyAsNewDevice,
  IS_TYPINGMIND_MAC_APP,
  getProviderTools,
  isPluginAllowed,
  handleQueryData,
  providerToolDefinitions,
  getOAuthClientMetadata,
  processMessages,
};
export { SKILLS_PLUGIN, getAttachmentFormatFromMime, ATTACHMENT_FORMAT };
