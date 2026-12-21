import { uuidv4 } from "../../state/UuidUtilities.jsx";
import {
  ModelResponseGenerator,
  loadSkillResourceFromLocalBlob,
  runPlugin,
  RemoteModelResponseGenerator,
} from "../../ModelResponse.jsx";
import { CONTEXT_LIMIT_SUMMARY_PROMPT } from "../../state/ApplicationConstants.jsx";
import { handleCacheKeyCacheGroup2 } from "../../state/ClientCache.jsx";
import { getBlobAsDataURL } from "../../ChatStorage.jsx";
import { getBlobPresignTokens } from "../../attachments/SyncBlobPresigning.jsx";
export function chatComposerCallback3(
  {
    allPlugins,
    callback22,
    chatController,
    chatID,
    contextSummarySettings,
    findCharacterByID,
    getClientSideMCPClient,
    getModelInfo,
    getProviderWithSettingsByID,
    helper,
    helper2,
    helper3,
    mcpConnections,
    modelsSettings2,
    pluginOAuthTokens,
    userPluginSettings,
    value26,
    value30,
    value31,
    value32,
  },
  { generatorID, metadata: metadata2 = {}, customSystemPrompt } = {},
) {
  let value6,
    value14 = generatorID || uuidv4(),
    { getAttachmentRegistry } = chatController;
  value6 = value32
    ? new ModelResponseGenerator({
        id: value14,
        metadata: metadata2,
        getModelByID: (value15) => {
          let modelInfo2 = getModelInfo(value15);
          if (!modelInfo2) return null;
          let modelsSettings2Entry = modelsSettings2[value15];
          return modelsSettings2Entry?.useTypingMindProxy
            ? {
                ...modelInfo2,
                useTypingMindProxy: true,
                expireTypingMindProxyAt:
                  modelsSettings2Entry.expireTypingMindProxyAt,
              }
            : modelInfo2;
        },
        getProviderWithSettingsByID: (value15) =>
          getProviderWithSettingsByID(value15, {
            chatID,
          }),
        getAgentByID: (value15) => findCharacterByID(value15),
        getAgentByName: (value15) => callback22(value15),
        getPluginByUUID: (value15) =>
          allPlugins.find((allPlugin) => allPlugin.uuid === value15),
        getPluginByFunctionName: (value15) =>
          allPlugins.find((allPlugin) => allPlugin.id === value15),
        getPluginSettingValuesByUUID: (value15) => {
          let found = allPlugins.find(
            (allPlugin) => allPlugin.uuid === value15,
          );
          return (found && userPluginSettings[found.id]) || {};
        },
        getPluginUserCredentialsByUUID: (value15) =>
          pluginOAuthTokens?.[value15],
        getSystemPrompt: () => customSystemPrompt ?? value26.systemMessage,
        getKnowledgeBaseIndex: helper,
        getKnowledgeBaseQueryResult: helper2,
        getKnowledgeBaseChunksContent: helper3,
        getMemoriesByEntity: value30,
        getContextSummarySettings: async () => ({
          enabled: contextSummarySettings?.enabled ?? true,
          prompt:
            contextSummarySettings?.prompt || CONTEXT_LIMIT_SUMMARY_PROMPT,
        }),
        cacheController: handleCacheKeyCacheGroup2,
        blobStorageController: {
          getBlobBase64: getBlobAsDataURL,
        },
        loadSkillResource: loadSkillResourceFromLocalBlob,
        pluginRunner: {
          runPlugin,
        },
        pluginExecutionTimeout: 0x3b9ac9ff,
        saveChatAttachments: value31,
        backgroundRequestTimeout: 0x3b9ac9ff,
        getMCPClientWithLock: async (value15, value16) => {
          let found = mcpConnections.find(
            (mcpConnection) => mcpConnection.id === value15,
          );
          return await getClientSideMCPClient({
            mcpConnection: found,
            key: `chat:${chatID}`,
            fn: value16,
          });
        },
        createPresignedBlobURLs: async ({ syncedAttachments }) =>
          await getBlobPresignTokens(
            syncedAttachments.map((syncedAttachment) => syncedAttachment.sync),
          ),
        getChatAttachmentRegistry: getAttachmentRegistry,
      })
    : new RemoteModelResponseGenerator({
        id: value14,
        metadata: metadata2,
        getChatAttachmentRegistry: getAttachmentRegistry,
        saveChatAttachments: value31,
        getClientPluginSettings: () => {
          let result = {};
          Object.entries(userPluginSettings).forEach(([value15, value16]) => {
            let found = allPlugins.find(
              (allPlugin) => allPlugin.id === value15,
            );
            found && (result[found.uuid] = value16);
          });
          return result;
        },
        getClientPluginCredentials: () => pluginOAuthTokens,
      });
  chatController.addGenerator(value6);
  return value6;
}
