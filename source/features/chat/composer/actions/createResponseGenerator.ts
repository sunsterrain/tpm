import type { ModelParameters, Plugin } from "../../../../shared/types";
import { v4 as uuidv4 } from "uuid";
import { ModelResponseGenerator } from "../../generation/ModelResponseGenerator.ts";
import { runPlugin } from "../../generation/runPlugin.ts";
import { RemoteModelResponseGenerator } from "../../generation/RemoteModelResponseGenerator.ts";
import { loadSkillResourceFromLocalBlob } from "../../generation/ModelResponse.ts";
import { CONTEXT_LIMIT_SUMMARY_PROMPT } from "../../../../shared/constants/ApplicationConstants.ts";
import { getOrCreateCachedValue } from "../../../../services/api/ClientCache.ts";
import { getBlobAsDataURL } from "../../../../services/storage/ChatStorage.ts";
import { getBlobPresignTokens } from "../../../attachments/getBlobPresignTokens.ts";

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
  }: {
    allPlugins: Plugin[];
    findCharacterByTitle: (...args: any[]) => any;
    chatController: any;
    chatID: string;
    contextSummarySettings: any;
    findCharacterByID: any;
    getClientSideMCPClient: (...args: any[]) => any;
    getModelInfo: (...args: any[]) => any;
    getProviderWithSettingsByID: any;
    listKnowledgeDocuments: any;
    searchKnowledge: any;
    readKnowledgeDocument: any;
    mcpConnections: any;
    modelsSettings: any;
    pluginOAuthTokens: any;
    userPluginSettings: any;
    activeModelParameters: ModelParameters;
    getScopedMemories: (...args: any[]) => any;
    saveChatAttachments: (...args: any[]) => any;
    useClientSideModel: any;
  },
  {
    generatorID,
    metadata = {},
    customSystemPrompt,
  }: { generatorID?: any; metadata?: Record<string, any>; customSystemPrompt?: any } = {},
) {
  const resolvedGeneratorID = generatorID || uuidv4();
  const { getAttachmentRegistry } = chatController;
  const modelResponseGenerator = useClientSideModel
    ? new ModelResponseGenerator({
        id: resolvedGeneratorID,
        metadata,
        getModelByID: (modelID: string) => {
          const modelInfo = getModelInfo(modelID);
          if (!modelInfo) return null;
          const savedModelSettings = modelsSettings[modelID];
          return savedModelSettings?.useTypingMindProxy
            ? {
                ...modelInfo,
                useTypingMindProxy: true,
                expireTypingMindProxyAt: savedModelSettings.expireTypingMindProxyAt,
              }
            : modelInfo;
        },
        getProviderWithSettingsByID: (modelID: string) =>
          getProviderWithSettingsByID(modelID, {
            chatID,
          }),
        getAgentByID: (agentID: string) => findCharacterByID(agentID),
        getAgentByName: (agentName: any) => findCharacterByTitle(agentName),
        getPluginByUUID: (allPluginUUID: any) =>
          allPlugins.find((plugin: Plugin) => plugin.uuid === allPluginUUID),
        getPluginByFunctionName: (allPluginID: any) =>
          allPlugins.find((plugin: Plugin) => plugin.id === allPluginID),
        getPluginSettingValuesByUUID: (allPluginUUID: any) => {
          const matchingPlugin = allPlugins.find((plugin: Plugin) => plugin.uuid === allPluginUUID);
          return (matchingPlugin && userPluginSettings[matchingPlugin.id]) || {};
        },
        getPluginUserCredentialsByUUID: (pluginUUID: string) => pluginOAuthTokens?.[pluginUUID],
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
        getMCPClientWithLock: async (mcpConnectionID: any, task: any) => {
          const matchingMcpConnection = mcpConnections.find(
            (mcpConnection: any) => mcpConnection.id === mcpConnectionID,
          );
          return await getClientSideMCPClient({
            mcpConnection: matchingMcpConnection,
            key: `chat:${chatID}`,
            fn: task,
          });
        },
        createPresignedBlobURLs: async ({ syncedAttachments }: { syncedAttachments: any }) =>
          await getBlobPresignTokens(
            syncedAttachments.map((syncedAttachment: any) => syncedAttachment.sync),
          ),
        getChatAttachmentRegistry: getAttachmentRegistry,
      })
    : new RemoteModelResponseGenerator({
        id: resolvedGeneratorID,
        metadata,
        getChatAttachmentRegistry: getAttachmentRegistry,
        saveChatAttachments,
        getClientPluginSettings: () => {
          const result: Record<string, any> = {};
          Object.entries(userPluginSettings).forEach(([key, userPluginSetting]) => {
            const matchingPlugin = allPlugins.find((plugin: Plugin) => plugin.id === key);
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
