import {
  ClockSearchAndUtilityIcons,
  StackedCopyIcon,
  LightbulbIcon,
} from "./icons/ClockSearchAndUtilityIcons.jsx";
import { MicrophoneIcon } from "./icons/MicrophoneIcon.jsx";
import { ChatbotIcon } from "./icons/ChatbotIcon.jsx";
import "./icons/NanoIdAndIcon.jsx";
import "buffer";
import { captureException } from "@sentry/browser";
import { browserSupportsWebAuthnAutofill } from "@simplewebauthn/browser";
import ColorHashColorHash from "color-hash";
import "crypto-js/aes";
import "crypto-js/enc-hex";
import "crypto-js/enc-utf8";
import "crypto-js/sha256";
import "./data/ExampleChatData.jsx";
import "./data/WebpAssetFilenameCatalog.jsx";
import { format as DateFnsFormat } from "date-fns";
import { de, el, es, fr, it, lb, pt, ru, uk, vi, zhCN } from "date-fns/locale";
import Cookies from "js-cookie";
import { resolveStoredLocale } from "./LocaleCookie.jsx";
import * as Lodash from "lodash";
import "md5";
import "papaparse";
import "ua-parser-js";
import {
  BookmarkBookIcon,
  DEFAULT_ELEVEN_MODEL_ID,
  IS_SELF_HOSTED_BUILD,
  PaperclipIcon,
  PencilLineIcon,
  MagicWandIcon,
  APP_VERSION,
} from "./ChatStorage.jsx";
import "./data/BuiltInPluginCatalog.jsx";
import "./attachments/AttachmentContentBuilders.jsx";
import { TOOLBOX_PLUGIN } from "./Toolbox.jsx";
import {
  getLocalStorage,
  isUsingLocalStorageFallback,
  getAppStorage,
} from "./Storage.jsx";
import { v5 } from "uuid";
import "./state/ApplicationConstants.jsx";
import "./attachments/PresignedResourceFetch.jsx";
import { builtInModels, modelPricing } from "./ProviderCatalog.jsx";
import "./attachments/Base64DataUrlParser.jsx";
import SharedEnvironment from "./state/SharedEnvironment.jsx";
import "js-yaml";
import {
  DOCUMENT_FILE_FORMAT,
  getFileFormatFromMimeType,
} from "./attachments/FileFormatAndMimeUtilities.jsx";
import {
  getCloudUrl,
  getInstanceBaseHostname,
  getIndividualAppUrl,
  isDevelopment,
} from "./state/RuntimeEnvironment.jsx";
import * as JoseImport from "jose";
let filteredBuiltInModels;
function isDeepEqual(previousState, mapped) {
  if (previousState === mapped) return true;
  if (
    typeof previousState != "object" ||
    previousState === null ||
    typeof mapped != "object" ||
    mapped === null
  )
    return previousState === mapped;
  if (Array.isArray(previousState) && Array.isArray(mapped)) {
    if (previousState.length !== mapped.length) return false;
    for (let index = 0; index < previousState.length; index++) {
      if (!isDeepEqual(previousState[index], mapped[index])) return false;
    }
    return true;
  }
  const keys = Object.keys(previousState);
  const keys2 = Object.keys(mapped);
  if (keys.length !== keys2.length) return false;
  for (const key of keys) {
    if (!keys2.includes(key) || !isDeepEqual(previousState[key], mapped[key]))
      return false;
  }
  return true;
}
const ATTACHMENT_FORMAT = Object.freeze({
  TEXT: DOCUMENT_FILE_FORMAT.TEXT,
  PDF: DOCUMENT_FILE_FORMAT.PDF,
  DOCX: DOCUMENT_FILE_FORMAT.DOCX,
  XLSX: DOCUMENT_FILE_FORMAT.XLSX,
  IMAGE: "image",
  BINARY: "binary",
});
const getAttachmentFormatFromMime = (text) =>
  (typeof text == "string" ? text.toLowerCase() : "").startsWith("image/")
    ? ATTACHMENT_FORMAT.IMAGE
    : getFileFormatFromMimeType(text) || ATTACHMENT_FORMAT.BINARY;
const handleZipSourcePath = async ({ zipSource, path }) => {
  const jSZip = await loadJSZip();
  const zipEntry = (await jSZip.loadAsync(zipSource)).file(path);
  if (!zipEntry) throw Error(`Resource "${path}" not present in skill bundle.`);
  const mimeTypeForPath = getMimeTypeForPath(path);
  return getAttachmentFormatFromMime(mimeTypeForPath) === ATTACHMENT_FORMAT.TEXT
    ? {
        textContent: await zipEntry.async("string"),
        base64Content: null,
        mimeType: mimeTypeForPath,
      }
    : {
        textContent: null,
        base64Content: await zipEntry.async("base64"),
        mimeType: mimeTypeForPath,
      };
};
const SKILLS_PLUGIN = {
  uuid: SKILL_PLUGIN_UUID,
  id: SKILL_RUNTIME_ID,
  title: "Skills",
  internalPlugin: true,
  userSettings: [],
  pluginFunctions: [
    {
      id: "fn_load_skill",
      name: "Load skill",
      openaiSpec: {
        name: LOAD_SKILL_FUNCTION,
      },
    },
    {
      id: "fn_read_skill_resource",
      name: "Read skill resource",
      openaiSpec: {
        name: READ_SKILL_RESOURCE_FUNCTION,
      },
    },
  ],
};
import { createPublicKeyBytes } from "./ChatUtilitiesParts/publicKeyBytes.jsx";
const publicKeyBytes = createPublicKeyBytes();
const jose = JoseImport;
const colorHashColorHash = new ColorHashColorHash({
  lightness: 0.4,
});
const textEncoder = new TextEncoder();
const jsonByteLength = (data) =>
  textEncoder.encode(JSON.stringify(data)).length;
import { verifyLicenseToken } from "./ChatUtilitiesParts/verifyLicenseToken.jsx";
import { normalizeChats } from "./ChatUtilitiesParts/normalizeChats.jsx";
const resolveApiOrigin = (orgURL) =>
  IS_SELF_HOSTED_BUILD
    ? window.location.origin
    : isDevelopment()
      ? ""
      : orgURL
        ? `https://${orgURL}`
        : getCloudUrl();
const getApiOrigin = (orgURL) => resolveApiOrigin(orgURL);
const tryParseJson = (json) => {
  try {
    return JSON.parse(json);
  } catch (error) {
    return null;
  }
};
import { buildSyncChangeSet } from "./ChatUtilitiesParts/buildSyncChangeSet.jsx";
import "./ChatUtilitiesParts/getModelPrice.jsx";
const isChatFeatureEnabled = (text, chatFeatures) => {
  let chatFeature;
  const [featureName, subFeatureName] = text.split(".");
  return typeof (chatFeature = subFeatureName
    ? (chatFeatures?.[featureName]?.[subFeatureName] ??
      defaultChatFeatures[featureName]?.[subFeatureName])
    : (chatFeatures?.[featureName] ?? defaultChatFeatures[featureName])) ==
    "object"
    ? Object.keys(chatFeature).some((chatFeatureKey) =>
        isChatFeatureEnabled(`${text}.${chatFeatureKey}`, chatFeatures),
      )
    : !!chatFeature;
};
import { migrateBlobStorage } from "./migrations/migrateBlobStorage.jsx";
import { migrateChatAgentReferences } from "./migrations/migrateChatAgentReferences.jsx";
const migrateUserPromptsToIndexedDB = async () => {
  const storedPrompts = tryParseJson(
    getLocalStorage().getItem("TM_useUserPrompts"),
  );
  if (
    storedPrompts &&
    Array.isArray(storedPrompts) &&
    !(await isUsingLocalStorageFallback())
  ) {
    await getAppStorage().set("TM_useUserPrompts", storedPrompts);
    getLocalStorage().removeItem("TM_useUserPrompts");
  }
};
const migrateUserCharactersToIndexedDB = async () => {
  const storedCharacters = tryParseJson(
    getLocalStorage().getItem("TM_useUserCharacters"),
  );
  if (
    storedCharacters &&
    Array.isArray(storedCharacters) &&
    !(await isUsingLocalStorageFallback())
  ) {
    await getAppStorage().set("TM_useUserCharacters", storedCharacters);
    getLocalStorage().removeItem("TM_useUserCharacters");
  }
};
import { restoreBuiltInAgentTypes } from "./migrations/restoreBuiltInAgentTypes.jsx";
import { migrateCustomModels } from "./migrations/migrateCustomModels.jsx";
const migrateInstalledPluginsToIndexedDB = async () => {
  const storedPlugins = tryParseJson(
    getLocalStorage().getItem("TM_useInstalledPlugins"),
  );
  if (
    storedPlugins &&
    Array.isArray(storedPlugins) &&
    !(await isUsingLocalStorageFallback())
  ) {
    await getAppStorage().set("TM_useInstalledPlugins", storedPlugins);
    getLocalStorage().removeItem("TM_useInstalledPlugins");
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
const providerToolDefinitions = createProviderToolDefinitions();
Object.fromEntries(
  Lodash.default
    .uniq([
      defaultModelId,
      ...((filteredBuiltInModels = Object.values(builtInModels).filter(
        (builtInModel) => {
          const amount = 1e3 * (modelPricing[builtInModel.id]?.completion || 0);
          return (
            builtInModel.providerID === "openai" &&
            builtInModel.id.startsWith("gpt-") &&
            !builtInModel.id.includes("codex") &&
            !builtInModel.deprecated &&
            !builtInModel.bodyParams &&
            builtInModel.releaseDate &&
            amount >= 2 &&
            amount <= 10
          );
        },
      )),
      Lodash.default
        .orderBy(filteredBuiltInModels, "releaseDate", "desc")
        .slice(0, 3)
        .map((item) => item.id)),
    ])
    .map((item) => [item, true]),
);
import { createMessageActions } from "./ChatUtilitiesParts/messageActions.jsx";
const messageActions = createMessageActions();
const defaultUnpinnedActions = messageActions
  .filter((messageAction) => messageAction.defaultUnpinned)
  .map((messageAction) => messageAction.id);
import { createDefaultChatFeatures } from "./ChatUtilitiesParts/defaultChatFeatures.jsx";
const defaultChatFeatures = createDefaultChatFeatures();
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
const dateFnsLocales = {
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
const formatLocalizedDate = (date, dateFormat) => {
  const storedLocale = resolveStoredLocale();
  return DateFnsFormat(date, dateFormat, {
    locale: dateFnsLocales[storedLocale?.replace("-", "")],
  });
};
const nameToHexColor = (tagName) => colorHashColorHash.hex(tagName);
const IS_TYPINGMIND_MAC_APP =
  typeof navigator === "undefined" ||
  (navigator.userAgent || navigator.vendor || window.opera || "").includes(
    "TypingMindMac",
  );
const DEFAULT_SPEECH_SETTINGS = {
  elevenStability: 0.75,
  elevenClarity: 0.75,
  elevenVoice: "EXAVITQu4vr4xnSDxMaL",
  elevenModelID: DEFAULT_ELEVEN_MODEL_ID,
  openAISpeechVoice: OPENAI_SPEECH_VOICES[0],
  openAISpeechModel: "tts-1",
  openAISpeechSpeed: 1,
  browserVoiceRate: 1,
  browserVoicePitch: 1,
  autoSpeech: false,
};
import { normalizeUserProfiles } from "./migrations/normalizeUserProfiles.jsx";
const migrateDarkThemeToThemeMode = async () => {
  const tryParseJsonResult = tryParseJson(
    getLocalStorage().getItem("TM_useDarkTheme"),
  );
  if (tryParseJsonResult !== null) {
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
import "./ChatUtilitiesParts/helpers/getTrainingDataQuery.jsx";
import "./ChatUtilitiesParts/data/RESOURCE_TYPE_LABEL_MESSAGES.jsx";
import "./ChatUtilitiesParts/data/DATA_TYPE_LABELS.jsx";
import "./ChatUtilitiesParts/data/DATA_TYPE_LABEL_MESSAGES.jsx";
import "./ChatUtilitiesParts/data/resourceTypes.jsx";
import "./ChatUtilitiesParts/data/keyboardShortcuts.jsx";
import { defaultModelId } from "./ChatUtilitiesParts/data/defaultModelId.jsx";
import "./ChatUtilitiesParts/data/defaultModelParameters.jsx";
import "./ChatUtilitiesParts/data/DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD.jsx";
import "./ChatUtilitiesParts/data/DEFAULT_QUEUE_DELAY_SECONDS.jsx";
import "./ChatUtilitiesParts/data/DEFAULT_SIDEBAR_COLOR_HUE.jsx";
import "./ChatUtilitiesParts/data/parameterGroups.jsx";
import "./ChatUtilitiesParts/data/defaultExportSelections.jsx";
import "./ChatUtilitiesParts/data/defaultSystemPrompt.jsx";
import "./ChatUtilitiesParts/data/chatTitlePrompt.jsx";
import "./ChatUtilitiesParts/data/suggestedModelIds.jsx";
import "./ChatUtilitiesParts/data/examplesFolderId.jsx";
import "./ChatUtilitiesParts/helpers/createNewPlugin.jsx";
import "./ChatUtilitiesParts/data/EXAMPLE_USER_SETTINGS.jsx";
import { OPENAI_SPEECH_VOICES } from "./ChatUtilitiesParts/data/OPENAI_SPEECH_VOICES.jsx";
import "./ChatUtilitiesParts/data/shareTypes.jsx";
import "./ChatUtilitiesParts/data/REVIEW_SITE_BADGES.jsx";
import "./ChatUtilitiesParts/data/SYNC_SECTIONS.jsx";
import "./ChatUtilitiesParts/data/speechRecognitionProviders.jsx";
import "./ChatUtilitiesParts/helpers/appendTextToMessage.jsx";
import "./ChatUtilitiesParts/helpers/estimatePromptCostUSD.jsx";
import "./ChatUtilitiesParts/helpers/computeTokenExpiryDate.jsx";
import "./ChatUtilitiesParts/views/messageText.jsx";
import "./ChatUtilitiesParts/helpers/assertNoInfiniteLoop.jsx";
import "./ChatUtilitiesParts/helpers/isHtmlOrMarkdownToolMessage.jsx";
import "./ChatUtilitiesParts/helpers/summarizeAttachmentSizes.jsx";
import "./ChatUtilitiesParts/helpers/clearAllStorageEntries.jsx";
import "./ChatUtilitiesParts/helpers/uploadAttachment.jsx";
import "./ChatUtilitiesParts/helpers/haveChatsChanged.jsx";
import "./ChatUtilitiesParts/helpers/extractPluginInput.jsx";
import "./ChatUtilitiesParts/helpers/toPlainChatMessages.jsx";
import "./ChatUtilitiesParts/helpers/createSerialQueue.jsx";
import "./ChatUtilitiesParts/helpers/handleTextFilename.jsx";
import "./ChatUtilitiesParts/helpers/createShortId.jsx";
import "./ChatUtilitiesParts/helpers/createSyncExecutor.jsx";
import "./ChatUtilitiesParts/views/buildTrainingFilesPrompt.jsx";
import "./ChatUtilitiesParts/views/buildUserProfilePrompt.jsx";
import "./ChatUtilitiesParts/helpers/handleMessagesPercentageToCompress.jsx";
import "./ChatUtilitiesParts/helpers/decryptPayload.jsx";
import "./ChatUtilitiesParts/helpers/encryptSecret.jsx";
import "./ChatUtilitiesParts/helpers/escapeJsonString.jsx";
import "./ChatUtilitiesParts/helpers/asArray.jsx";
import "./ChatUtilitiesParts/helpers/mcpConnectFetch.jsx";
import "./ChatUtilitiesParts/helpers/pipeAsync.jsx";
import "./ChatUtilitiesParts/helpers/formatBytes.jsx";
import "./ChatUtilitiesParts/helpers/formatTokenCount.jsx";
import "./ChatUtilitiesParts/helpers/getHueBackgroundColor.jsx";
import "./ChatUtilitiesParts/helpers/countUserChats.jsx";
import "./ChatUtilitiesParts/helpers/getOAuthCallbackURL.jsx";
import "./ChatUtilitiesParts/helpers/buildFolderTree.jsx";
import "./ChatUtilitiesParts/helpers/getApiKeyButtonVisibility.jsx";
import "./ChatUtilitiesParts/helpers/countOutputSettingsChars.jsx";
import "./ChatUtilitiesParts/helpers/getOutputCustomInstructions.jsx";
import "./ChatUtilitiesParts/helpers/handlePluginFunctionPluginResponse.jsx";
import "./ChatUtilitiesParts/helpers/hueToColor.jsx";
import "./ChatUtilitiesParts/helpers/handleArgsToolInfo.jsx";
import "./ChatUtilitiesParts/helpers/getToolCallsFromMessage.jsx";
import "./ChatUtilitiesParts/helpers/getPluginResponseData.jsx";
import "./ChatUtilitiesParts/helpers/uniqueTagsByName.jsx";
import "./ChatUtilitiesParts/helpers/hasRequiredPluginSettings.jsx";
import "./ChatUtilitiesParts/helpers/isAgentPinned.jsx";
import "./ChatUtilitiesParts/helpers/isWideViewport.jsx";
import "./ChatUtilitiesParts/helpers/hasPlanFeature.jsx";
import "./ChatUtilitiesParts/helpers/isInIframe.jsx";
import "./ChatUtilitiesParts/helpers/isMacOS.jsx";
import "./ChatUtilitiesParts/helpers/exceedsStorageAllowance.jsx";
import "./ChatUtilitiesParts/helpers/isSafariBrowser.jsx";
import "./ChatUtilitiesParts/helpers/isTouchDevice.jsx";
import "./ChatUtilitiesParts/helpers/mapServerPlugins.jsx";
import "./ChatUtilitiesParts/helpers/migrateUserProfileAPIKeys.jsx";
import "./ChatUtilitiesParts/helpers/parseChatHash.jsx";
import "./ChatUtilitiesParts/helpers/polyfillFindLastIndex.jsx";
import "./ChatUtilitiesParts/helpers/removeLegacyTokenUsage.jsx";
import "./ChatUtilitiesParts/helpers/stripFileAttachmentTags.jsx";
import "./ChatUtilitiesParts/helpers/createImageThumbnail.jsx";
import "./ChatUtilitiesParts/helpers/roundTokenUsage.jsx";
import "./ChatUtilitiesParts/helpers/filterByTitleOrDescription.jsx";
import "./ChatUtilitiesParts/helpers/sha256Hex.jsx";
import "./ChatUtilitiesParts/helpers/md5Hash.jsx";
import "./ChatUtilitiesParts/helpers/handleHistoryMessagesResponseID.jsx";
import "./ChatUtilitiesParts/helpers/accumulateTokenUsage.jsx";
import "./ChatUtilitiesParts/helpers/validateUserSettings.jsx";
import { loadJSZip } from "./ChatUtilitiesParts/helpers/loadExportArchive.jsx";
import { getMimeTypeForPath } from "./ChatUtilitiesParts/helpers/getMimeTypeForPath.jsx";
import {
  SKILL_RUNTIME_ID,
  SKILL_PLUGIN_UUID,
  LOAD_SKILL_FUNCTION,
  READ_SKILL_RESOURCE_FUNCTION,
} from "./ChatUtilitiesParts/helpers/buildSkillPluginFunctions.jsx";
import "./ChatUtilitiesParts/data/MAX_SKILL_RESOURCE_BYTES.jsx";
import "./ChatUtilitiesParts/data/MAX_SKILL_RESOURCE_FILES.jsx";
import "./ChatUtilitiesParts/data/ChatUtilities.jsx";
import "./ChatUtilitiesParts/helpers/buildSkillCatalogueEntry.jsx";
import "./ChatUtilitiesParts/data/ChatUtilities_E.jsx";
import "./ChatUtilitiesParts/helpers/buildSkillsPrompt.jsx";
import "./ChatUtilitiesParts/helpers/isInvalidSkillPathSegment.jsx";
import "./ChatUtilitiesParts/helpers/isValidSkillResourcePath.jsx";
import "./ChatUtilitiesParts/helpers/parseSkillFrontmatter.jsx";
import "./ChatUtilitiesParts/helpers/validateSkillFrontmatter.jsx";
import { AGENT_UUID_NAMESPACE } from "./ChatUtilitiesParts/data/AGENT_UUID_NAMESPACE.jsx";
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
} from "./ChatUtilitiesParts/views/messageText.jsx";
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
export { buildUserProfilePrompt } from "./ChatUtilitiesParts/views/buildUserProfilePrompt.jsx";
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
export { buildTrainingFilesPrompt } from "./ChatUtilitiesParts/views/buildTrainingFilesPrompt.jsx";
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
const characterAvatarPaths = createCharacterAvatarPaths();
messageActions.map((messageAction) => ({
  id: messageAction.id,
  title: messageAction.label,
}));
const registerPasskey = async () => {
  let browserSupportsWebAuthnAutofillResult;
  const response = await fetch(
    resolveApiOrigin() + "/api/cloud/account/passkeys/register",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + Cookies.get("typingmindcloud_token"),
      },
    },
  );
  if (!response.ok) throw Error("Failed to create passkey. Please try again.");
  const data = await response.json();
  try {
    browserSupportsWebAuthnAutofillResult =
      await browserSupportsWebAuthnAutofill({
        optionsJSON: data,
      });
  } catch (error) {
    if (error.name === "InvalidStateError")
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
            Authorization: "Bearer " + Cookies.get("typingmindcloud_token"),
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
const SIDEBAR_NAV_ITEMS = [
  {
    id: "open-ai-characters",
    title: "AI Agents",
    titleMsg: {
      id: "uHkL3b" /* AI Agents */,
    },
    icon: ChatbotIcon,
    defaultUnpinned: true,
  },
  {
    id: "open-prompt-library",
    title: "Prompt Library",
    titleMsg: {
      id: "MqJtNb" /* Prompt Library */,
    },
    icon: BookmarkBookIcon,
    defaultUnpinned: true,
  },
  {
    id: "open-output-settings",
    title: "Style & Instructions",
    titleMsg: {
      id: "WKm6XW" /* Style & Instructions */,
    },
    icon: MagicWandIcon,
    defaultUnpinned: true,
  },
  {
    id: "upload-files",
    title: "Upload Files",
    titleMsg: {
      id: "HAKBY9" /* Upload Files */,
    },
    icon: PaperclipIcon,
  },
  {
    id: "voice-input",
    title: "Send Audio",
    titleMsg: {
      id: "DyDm_B" /* Send Audio */,
    },
    icon: MicrophoneIcon,
    shortcutID: "openVoiceInput",
  },
  {
    id: "open-editor",
    title: "Open Editor",
    titleMsg: {
      id: "-2KIdc" /* Open Editor */,
    },
    icon: PencilLineIcon,
    defaultUnpinned: true,
  },
  {
    id: "toggle-kb",
    title: "Knowledge Base",
    titleMsg: {
      id: "yWH3P0" /* Knowledge Base */,
    },
    icon: StackedCopyIcon,
    isToggle: true,
    defaultUnpinned: true,
  },
  {
    id: "toggle-thinking",
    title: "Thinking Mode",
    titleMsg: {
      id: "3wI2Ns" /* Thinking Mode */,
    },
    icon: LightbulbIcon,
    isToggle: true,
  },
  {
    id: "toggle-background-mode",
    title: "Background Mode",
    titleMsg: {
      id: "jXHzTv" /* Background Mode */,
    },
    icon: ClockSearchAndUtilityIcons,
    note: {
      id: "LBPV2S" /* Run long running tasks asynchronously in the background. Suitable for reasoning models can... */,
    },
    isToggle: true,
    defaultUnpinned: true,
  },
];
const DEFAULT_HIDDEN_INPUT_ACTIONS = SIDEBAR_NAV_ITEMS.filter(
  (item) => item.defaultUnpinned,
).map((item) => item.id);
const getOAuthClientMetadata = (orgInfo) => ({
  name: "TypingMind",
  title: "TypingMind - All-in-one AI Workspace",
  version: APP_VERSION || "1.0.0",
  redirectURI: orgInfo
    ? (isDevelopment()
        ? "http://localhost:9571"
        : ((organization, { allowCustomDomain = true } = {}) => {
            let hostname;
            let text = "https";
            if (organization) {
              if (
                organization.hostname &&
                (allowCustomDomain || IS_SELF_HOSTED_BUILD)
              ) {
                if (
                  (hostname = organization.hostname).split(":")[0] ===
                  "localhost"
                ) {
                  text = "http";
                }
              } else {
                const INSTANCE_BASE_HOSTNAME = isDevelopment()
                  ? SharedEnvironment.sharedEnv.INSTANCE_BASE_HOSTNAME ||
                    "typingcloud.local:18151"
                  : getInstanceBaseHostname();
                hostname = `${organization.subdomain}.${INSTANCE_BASE_HOSTNAME}`;
              }
            } else {
              const uRL = new URL(getIndividualAppUrl());
              text = uRL.protocol.replace(":", "");
              hostname = uRL.host;
            }
            return `${text}://${hostname}`;
          })(orgInfo)) + "/oauth/callback"
    : isDevelopment()
      ? "http://localhost:8151"
      : window.location.origin,
  protocolVersion: "2025-06-18",
});
const getProviderTools = () =>
  providerToolDefinitions
    .filter((providerToolDefinition) => !providerToolDefinition.hidden)
    .map((providerToolDefinition) => ({
      id: v5(providerToolDefinition.id, AGENT_UUID_NAMESPACE),
      uuid: v5(providerToolDefinition.id, AGENT_UUID_NAMESPACE),
      sourceUUID: null,
      title: providerToolDefinition.name,
      iconURL: providerToolDefinition.iconURL,
      overviewMarkdown: providerToolDefinition.description || "",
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
      providerToolID: providerToolDefinition.id,
    }));
function isPluginAllowed(plugin, isExtraPluginAllowed) {
  return (
    !!plugin &&
    (plugin.uuid === TOOLBOX_PLUGIN.uuid ||
      plugin.providerToolID === "PROVIDER_WEB_SEARCH" ||
      plugin.id === "get_web_search_results" ||
      plugin.id === "gpt_image_editor" ||
      plugin.id === "get_calculation_result" ||
      isExtraPluginAllowed)
  );
}
export { publicKeyBytes, jose, tryParseJson, jsonByteLength, messageActions };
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
export { isDeepEqual };
export { handleZipSourcePath };
