import { v4 as uuidv4 } from "uuid";
import { ModelResponseGenerator } from "../../generation/ModelResponseGenerator.js";
import { runPlugin } from "../../generation/runPlugin.js";
import { RemoteModelResponseGenerator } from "../../generation/RemoteModelResponseGenerator.js";
import { loadSkillResourceFromLocalBlob } from "../../generation/ModelResponse.js";
import { CONTEXT_LIMIT_SUMMARY_PROMPT } from "../../../../shared/constants/ApplicationConstants.js";
import { getOrCreateCachedValue } from "../../../../services/api/ClientCache.js";
import { getBlobAsDataURL } from "../../../../services/storage/ChatStorage.js";
import { getBlobPresignTokens } from "../../../attachments/getBlobPresignTokens.js";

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
    modelsSettings,
    pluginOAuthTokens,
    userPluginSettings,
    activeModelParameters,
    getScopedMemories,
    saveChatAttachments,
    useClientSideModel,
  },
  { generatorID, metadata = {}, customSystemPrompt } = {},
) {
  const resolvedGeneratorID = generatorID || uuidv4();
  const { getAttachmentRegistry } = chatController;
  const modelResponseGenerator = useClientSideModel
    ? new ModelResponseGenerator({
        id: resolvedGeneratorID,
        metadata,
        getModelByID: (modelID) => {
          const modelInfo = getModelInfo(modelID);
          if (!modelInfo) return null;
          const modelsSettings2Entry = modelsSettings[modelID];
          return modelsSettings2Entry?.useTypingMindProxy
            ? {
                ...modelInfo,
                useTypingMindProxy: true,
                expireTypingMindProxyAt: modelsSettings2Entry.expireTypingMindProxyAt,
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
          allPlugins.find((plugin) => plugin.uuid === allPluginUUID),
        getPluginByFunctionName: (allPluginID) =>
          allPlugins.find((plugin) => plugin.id === allPluginID),
        getPluginSettingValuesByUUID: (allPluginUUID) => {
          const matchingPlugin = allPlugins.find((plugin) => plugin.uuid === allPluginUUID);
          return (matchingPlugin && userPluginSettings[matchingPlugin.id]) || {};
        },
        getPluginUserCredentialsByUUID: (pluginUUID) => pluginOAuthTokens?.[pluginUUID],
        getSystemPrompt: () => customSystemPrompt ?? activeModelParameters.systemMessage,
        getKnowledgeBaseIndex: listKnowledgeDocuments,
        getKnowledgeBaseQueryResult: searchKnowledge,
        getKnowledgeBaseChunksContent: readKnowledgeDocument,
        getMemoriesByEntity: getScopedMemories,
        getContextSummarySettings: async () => ({
          enabled: contextSummarySettings?.enabled ?? true,
          prompt: contextSummarySettings?.prompt || CONTEXT_LIMIT_SUMMARY_PROMPT,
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
          const matchingMcpConnection = mcpConnections.find(
            (mcpConnection) => mcpConnection.id === mcpConnectionID,
          );
          return await getClientSideMCPClient({
            mcpConnection: matchingMcpConnection,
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
        id: resolvedGeneratorID,
        metadata,
        getChatAttachmentRegistry: getAttachmentRegistry,
        saveChatAttachments,
        getClientPluginSettings: () => {
          const result = {};
          Object.entries(userPluginSettings).forEach(([key, userPluginSetting]) => {
            const matchingPlugin = allPlugins.find((plugin) => plugin.id === key);
            if (matchingPlugin) {
              result[matchingPlugin.uuid] = userPluginSetting;
            }
          });
          return result;
        },
        getClientPluginCredentials: () => pluginOAuthTokens,
      });
  chatController.addGenerator(modelResponseGenerator);
  return modelResponseGenerator;
}
