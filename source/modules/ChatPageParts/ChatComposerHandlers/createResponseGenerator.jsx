import { v4 as uuidv4 } from "uuid";
import {
  ModelResponseGenerator,
  loadSkillResourceFromLocalBlob,
  runPlugin,
  RemoteModelResponseGenerator,
} from "../../ModelResponse.jsx";
import { CONTEXT_LIMIT_SUMMARY_PROMPT } from "../../state/ApplicationConstants.jsx";
import { getOrCreateCachedValue } from "../../state/ClientCache.jsx";
import { getBlobAsDataURL } from "../../ChatStorage.jsx";
import { getBlobPresignTokens } from "../../attachments/SyncBlobPresigning.jsx";
export function createResponseGenerator(
  {
    allPlugins,
    findCharacterByTitle,
    chatController,
    chatID,
    contextSummarySettings,
    findCharacterByID,
    getClientSideMCPClient,
    getModelInfo,
    getProviderWithSettingsByID,
    listKnowledgeDocuments,
    searchKnowledge,
    readKnowledgeDocument,
    mcpConnections,
    modelsSettings2: modelsSettings,
    pluginOAuthTokens,
    userPluginSettings,
    activeModelParameters,
    getScopedMemories,
    saveChatAttachments,
    useClientSideModel,
  },
  { generatorID, metadata = {}, customSystemPrompt } = {},
) {
  const generatorID2 = generatorID || uuidv4();
  const { getAttachmentRegistry } = chatController;
  const modelResponseGenerator = useClientSideModel
    ? new ModelResponseGenerator({
        id: generatorID2,
        metadata,
        getModelByID: (modelID) => {
          const modelInfo = getModelInfo(modelID);
          if (!modelInfo) return null;
          const modelsSettings2Entry = modelsSettings[modelID];
          return modelsSettings2Entry?.useTypingMindProxy
            ? {
                ...modelInfo,
                useTypingMindProxy: true,
                expireTypingMindProxyAt:
                  modelsSettings2Entry.expireTypingMindProxyAt,
              }
            : modelInfo;
        },
        getProviderWithSettingsByID: (modelID) =>
          getProviderWithSettingsByID(modelID, {
            chatID,
          }),
        getAgentByID: (agentID) => findCharacterByID(agentID),
        getAgentByName: (agentName) => findCharacterByTitle(agentName),
        getPluginByUUID: (allPluginUUID) =>
          allPlugins.find((allPlugin) => allPlugin.uuid === allPluginUUID),
        getPluginByFunctionName: (allPluginID) =>
          allPlugins.find((allPlugin) => allPlugin.id === allPluginID),
        getPluginSettingValuesByUUID: (allPluginUUID) => {
          const found = allPlugins.find(
            (allPlugin) => allPlugin.uuid === allPluginUUID,
          );
          return (found && userPluginSettings[found.id]) || {};
        },
        getPluginUserCredentialsByUUID: (pluginUUID) =>
          pluginOAuthTokens?.[pluginUUID],
        getSystemPrompt: () =>
          customSystemPrompt ?? activeModelParameters.systemMessage,
        getKnowledgeBaseIndex: listKnowledgeDocuments,
        getKnowledgeBaseQueryResult: searchKnowledge,
        getKnowledgeBaseChunksContent: readKnowledgeDocument,
        getMemoriesByEntity: getScopedMemories,
        getContextSummarySettings: async () => ({
          enabled: contextSummarySettings?.enabled ?? true,
          prompt:
            contextSummarySettings?.prompt || CONTEXT_LIMIT_SUMMARY_PROMPT,
        }),
        cacheController: getOrCreateCachedValue,
        blobStorageController: {
          getBlobBase64: getBlobAsDataURL,
        },
        loadSkillResource: loadSkillResourceFromLocalBlob,
        pluginRunner: {
          runPlugin,
        },
        pluginExecutionTimeout: 0x3b9ac9ff,
        saveChatAttachments,
        backgroundRequestTimeout: 0x3b9ac9ff,
        getMCPClientWithLock: async (mcpConnectionID, task) => {
          const found = mcpConnections.find(
            (mcpConnection) => mcpConnection.id === mcpConnectionID,
          );
          return await getClientSideMCPClient({
            mcpConnection: found,
            key: `chat:${chatID}`,
            fn: task,
          });
        },
        createPresignedBlobURLs: async ({ syncedAttachments }) =>
          await getBlobPresignTokens(
            syncedAttachments.map((syncedAttachment) => syncedAttachment.sync),
          ),
        getChatAttachmentRegistry: getAttachmentRegistry,
      })
    : new RemoteModelResponseGenerator({
        id: generatorID2,
        metadata,
        getChatAttachmentRegistry: getAttachmentRegistry,
        saveChatAttachments,
        getClientPluginSettings: () => {
          const result = {};
          Object.entries(userPluginSettings).forEach(
            ([key, userPluginSetting]) => {
              const found = allPlugins.find(
                (allPlugin) => allPlugin.id === key,
              );
              if (found) {
                result[found.uuid] = userPluginSetting;
              }
            },
          );
          return result;
        },
        getClientPluginCredentials: () => pluginOAuthTokens,
      });
  chatController.addGenerator(modelResponseGenerator);
  return modelResponseGenerator;
}
