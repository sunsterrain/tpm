// Conversion plan, phase 2: the 117 ChatUtilitiesParts files and ChatUtilities.jsx become modules by responsibility.
import { openProject } from "../refactor.mjs";
const project = openProject("source");
const parts = "modules/ChatUtilitiesParts/";
const hub = "modules/ChatUtilities.jsx";
const read = (names) => names.trim().split(/\s+/);
const merge = (to, names) => project.merge(to, read(names).map((n) => parts + n + ".jsx"));
const move = (to, names) => project.move(hub, read(names), to);

const module = project.read(hub);
module.bare = [];
project.dropStatements(hub, () => true); // values that were computed and thrown away

project.bypass(hub);

project.move(parts + "helpers/uploadAttachment.jsx", ["cloneValue"], "shared/utils/data.js");
merge("shared/utils/data.js", "helpers/asArray helpers/uniqueTagsByName");
move("shared/utils/data.js", "isDeepEqual tryParseJson textEncoder jsonByteLength");
merge("shared/utils/browser.js", "helpers/isTouchDevice helpers/isInIframe helpers/isMacOS helpers/isSafariBrowser helpers/isWideViewport helpers/getDeviceInstanceName helpers/polyfillFindLastIndex");
move("shared/utils/browser.js", "IS_TYPINGMIND_MAC_APP");
merge("shared/utils/text.js", "helpers/filterByTitleOrDescription helpers/escapeJsonString helpers/formatBytes helpers/formatTokenCount helpers/createShortId");
merge("shared/utils/encryption.js", "helpers/decryptPayload helpers/encryptSecret helpers/sha256Hex helpers/md5Hash");
merge("shared/utils/asyncTasks.js", "helpers/createSerialQueue helpers/createSyncExecutor helpers/pipeAsync helpers/assertNoInfiniteLoop");
merge("shared/utils/files.js", "helpers/getMimeTypeForPath helpers/loadExportArchive helpers/handleTextFilename helpers/createImageThumbnail");
move("shared/utils/dates.js", "dateFnsLocales formatLocalizedDate");
merge("shared/utils/colors.js", "helpers/hueToColor helpers/getHueBackgroundColor data/DEFAULT_SIDEBAR_COLOR_HUE");
move("shared/utils/colors.js", "colorHashColorHash nameToHexColor");

merge("features/chat/conversation/messageText.js", "views/messageText helpers/appendTextToMessage helpers/stripFileAttachmentTags helpers/toPlainChatMessages");
merge("features/chat/conversation/messages.js", "helpers/getToolCallsFromMessage helpers/isHtmlOrMarkdownToolMessage helpers/getLastMessageDate helpers/handleHistoryMessagesResponseID");
merge("features/chat/generation/tokenUsage.js", "helpers/accumulateTokenUsage helpers/roundTokenUsage helpers/removeLegacyTokenUsage");
merge("features/chat/generation/prompts.js", "data/defaultSystemPrompt data/chatTitlePrompt views/buildTrainingFilesPrompt views/buildUserProfilePrompt helpers/countOutputSettingsChars helpers/getOutputCustomInstructions");
merge("features/chat/generation/requestPreparation.js", "processMessages helpers/handleMessagesPercentageToCompress data/DEFAULT_QUEUE_DELAY_SECONDS");
merge("features/chat/history/chatList.js", "normalizeChats helpers/haveChatsChanged helpers/countUserChats helpers/buildFolderTree helpers/parseChatHash data/examplesFolderId data/DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD");
merge("features/chat/chatFeatures.js", "defaultChatFeatures");
move("features/chat/chatFeatures.js", "defaultChatFeatures isChatFeatureEnabled");
merge("features/chat/chatActions.jsx", "messageActions");
move("features/chat/chatActions.jsx", "messageActions defaultUnpinnedActions SIDEBAR_NAV_ITEMS DEFAULT_HIDDEN_INPUT_ACTIONS");

merge("features/models/modelPricing.js", "getModelPrice helpers/estimatePromptCostUSD");
merge("features/models/modelDefaults.js", "data/defaultModelId data/defaultModelParameters data/suggestedModelIds data/parameterGroups");
merge("features/providers/providerTools.js", "providerToolDefinitions helpers/getApiKeyButtonVisibility");
move("features/providers/providerTools.js", "getProviderTools");

merge("features/agents/skills.js", "helpers/buildSkillCatalogueEntry helpers/buildSkillPluginFunctions helpers/buildSkillsPrompt data/ChatUtilities_E data/AGENT_UUID_NAMESPACE");
move("features/agents/skills.js", "SKILLS_PLUGIN");
merge("features/agents/skillBundles.js", "helpers/parseSkillFrontmatter helpers/validateSkillFrontmatter helpers/isInvalidSkillPathSegment helpers/isValidSkillResourcePath data/MAX_SKILL_RESOURCE_BYTES data/MAX_SKILL_RESOURCE_FILES data/ChatUtilities");
move("features/agents/skillBundles.js", "handleZipSourcePath");
merge("features/agents/agents.js", "helpers/isAgentPinned characterAvatarPaths");

merge("features/plugins/pluginDefinitions.js", "helpers/createNewPlugin helpers/mapServerPlugins helpers/hasRequiredPluginSettings helpers/validateUserSettings data/EXAMPLE_USER_SETTINGS");
move("features/plugins/pluginDefinitions.js", "isPluginAllowed");
merge("features/plugins/pluginExecution.js", "helpers/extractPluginInput helpers/getPluginResponseData helpers/handlePluginFunctionPluginResponse helpers/handleArgsToolInfo");
merge("features/plugins/pluginConnections.js", "helpers/mcpConnectFetch helpers/getOAuthCallbackURL helpers/computeTokenExpiryDate");
move("features/plugins/pluginConnections.js", "getOAuthClientMetadata");

merge("features/attachments/attachmentUploads.js", "uploadChatFile helpers/uploadAttachment helpers/summarizeAttachmentSizes helpers/exceedsStorageAllowance");
move("features/attachments/attachmentFormats.js", "ATTACHMENT_FORMAT getAttachmentFormatFromMime");
merge("features/knowledge/knowledgeSources.js", "handleQueryData helpers/getTrainingDataQuery");
merge("features/backup/dataTypes.js", "data/DATA_TYPE_LABELS data/DATA_TYPE_LABEL_MESSAGES data/RESOURCE_TYPE_LABEL_MESSAGES data/resourceTypes data/shareTypes data/SYNC_SECTIONS data/defaultExportSelections");
merge("features/backup/syncChanges.js", "buildSyncChangeSet collectMatchingResourceIds");
merge("features/account/license.js", "publicKeyBytes verifyLicenseToken handleKeyAsNewDevice helpers/hasPlanFeature");
move("features/account/license.js", "jose");
move("features/account/passkeys.js", "registerPasskey");
merge("features/settings/settingsDefaults.js", "data/keyboardShortcuts data/OPENAI_SPEECH_VOICES data/speechRecognitionProviders");
move("features/settings/settingsDefaults.js", "DEFAULT_SPEECH_SETTINGS");
merge("features/marketing/reviewSiteBadges.js", "data/REVIEW_SITE_BADGES");
move("services/api/appUrls.js", "resolveApiOrigin getApiOrigin getOrganizationURL");
merge("services/storage/legacyStorage.js", "helpers/clearAllStorageEntries helpers/migrateUserProfileAPIKeys");
move("services/storage/legacyStorage.js", "migrateUserPromptsToIndexedDB migrateUserCharactersToIndexedDB migrateInstalledPluginsToIndexedDB migrateDarkThemeToThemeMode");

project.remove(hub, ["filteredBuiltInModels"]);

project.rename("features/agents/skillBundles.js", { ChatUtilities: "MAX_SKILL_BUNDLE_BYTES", handleZipSourcePath: "readSkillBundleFile" });
project.rename("features/plugins/pluginExecution.js", { handleArgsToolInfo: "formatToolArguments", handlePluginFunctionPluginResponse: "resolvePluginOutput" });
project.rename("features/chat/conversation/messages.js", { handleHistoryMessagesResponseID: "setPrimaryResponse" });
project.rename("features/chat/conversation/messageText.js", { ChatUtilitiesView3: "combineParallelResponses" });
project.rename("features/chat/generation/requestPreparation.js", { processMessages: "addPromptCacheControl", handleMessagesPercentageToCompress: "selectMessagesToSummarize" });
project.rename("features/chat/chatActions.jsx", { SIDEBAR_NAV_ITEMS: "COMPOSER_ACTIONS", DEFAULT_HIDDEN_INPUT_ACTIONS: "DEFAULT_HIDDEN_COMPOSER_ACTIONS" });
project.rename("features/knowledge/knowledgeSources.js", { handleQueryData: "buildKnowledgeSourceCards" });
project.rename("features/account/license.js", { handleKeyAsNewDevice: "requestLicenseActivation" });
project.rename("shared/utils/files.js", { handleTextFilename: "createTextFile" });
project.rename("shared/utils/colors.js", { colorHashColorHash: "colorHash" });
project.remove("modules/data/WebpAssetFilenameCatalog.jsx", ["webpAssetFilenameCatalog", ...project.read("modules/data/WebpAssetFilenameCatalog.jsx").body.flatMap((s) => s.names)]); // an image list nothing reads
console.log(await project.save());
