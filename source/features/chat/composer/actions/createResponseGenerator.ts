import type { ChatController } from "../../generation/ChatController.ts";
import type { ModelParameters, Plugin, Agent, Model } from "../../../../shared/types";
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
    findCharacterByTitle: (title: string) => Agent | undefined;
    chatController: ChatController;
    chatID: string;
    contextSummarySettings: { enabled: boolean; prompt: string };
    findCharacterByID: (agentID: string) => void;
    getClientSideMCPClient: (...args: any[]) => any;
    getModelInfo: (defaultModel: string) => Model | undefined;
    getProviderWithSettingsByID: (modelID: string, value: { chatID: string }) => void;
    listKnowledgeDocuments: ({ tags }?: { tags?: any }) => Promise<string>;
    searchKnowledge: ({
      query,
      tags,
    }?: {
      query?: string | undefined;
      tags?: string[] | undefined;
    }) => Promise<string>;
    readKnowledgeDocument: ({
      documentID,
      chunkIndex,
      chunkCount,
    }?: {
      documentID?: string | undefined;
      chunkIndex?: number | undefined;
      chunkCount?: number | undefined;
    }) => Promise<string>;
    mcpConnections: any[];
    modelsSettings: Record<string, any>;
    pluginOAuthTokens: Record<string, any>;
    userPluginSettings: Record<string, any>;
    activeModelParameters: ModelParameters;
    getScopedMemories: (...args: any[]) => any;
    saveChatAttachments: (items: string[]) => Promise<any[]>;
    useClientSideModel: boolean;
  },
  {
    generatorID,
    metadata = {},
    customSystemPrompt,
  }: { generatorID?: boolean; metadata?: Record<string, any>; customSystemPrompt?: any } = {},
) {
  const resolvedGeneratorID = generatorID || uuidv4();
  const { getAttachmentRegistry } = chatController;
  const modelResponseGenerator = useClientSideModel
    ? new ModelResponseGenerator({
        id: resolvedGeneratorID as string,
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
        getAgentByName: (agentName: string) => findCharacterByTitle(agentName),
        getPluginByUUID: (allPluginUUID: string) =>
          allPlugins.find((plugin: Plugin) => plugin.uuid === allPluginUUID),
        getPluginByFunctionName: (allPluginID: string) =>
          allPlugins.find((plugin: Plugin) => plugin.id === allPluginID),
        getPluginSettingValuesByUUID: (allPluginUUID: string) => {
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
        getMCPClientWithLock: async (mcpConnectionID: string, task: any) => {
          const matchingMcpConnection = mcpConnections.find(
            (mcpConnection) => mcpConnection.id === mcpConnectionID,
          );
          return await getClientSideMCPClient({
            mcpConnection: matchingMcpConnection,
            key: `chat:${chatID}`,
            fn: task,
          });
        },
        createPresignedBlobURLs: async ({ syncedAttachments }: { syncedAttachments: any[] }) =>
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
