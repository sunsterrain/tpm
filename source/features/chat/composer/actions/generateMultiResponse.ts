import type { ChatController } from "../../generation/ChatController.ts";
import type { MemorySettings } from "../../../../shared/types";
import type { Agent, Message, Plugin } from "../../../../shared/types";
import type { Folder } from "../../../../shared/types";
export function generateMultiResponse(
  {
    createResponseGenerator,
    getActiveModelParameters,
    getErrorMessage,
    chatController,
    chatID,
    currentFolder,
    enableBackgroundMode,
    enableKB,
    enhancedRendering,
    fallbackCharacter,
    canUseOwnKeys,
    pluginsInUse,
    queueDelaySeconds,
    activeThinkingOptions,
    currentUserProfile,
    activeMemorySettings,
  }: {
    createResponseGenerator: (...args: any[]) => any;
    getActiveModelParameters: (...args: any[]) => any;
    getErrorMessage: (error: any) => string;
    chatController: ChatController;
    chatID: string;
    currentFolder: Folder;
    enableBackgroundMode: boolean;
    enableKB: boolean;
    enhancedRendering: boolean;
    fallbackCharacter: Agent;
    canUseOwnKeys: boolean;
    pluginsInUse: (Plugin | undefined)[];
    queueDelaySeconds: number;
    activeThinkingOptions: Record<string, any>;
    currentUserProfile: Record<string, any> | undefined;
    activeMemorySettings: MemorySettings | null;
  },
  {
    response,
    messageUUID,
    historyMessages,
    queuedMessages,
  }: {
    response?: any;
    messageUUID?: string;
    historyMessages?: Message[];
    queuedMessages?: Message[];
  } = {},
) {
  const activeModelParameters = getActiveModelParameters({
    modelID: response.model,
  });
  const responseGenerator = createResponseGenerator({
    metadata: {
      type: "GEN_MULTI_RESPONSE",
      responseID: response.id,
      messageUUID,
    },
    customSystemPrompt: activeModelParameters.systemMessage,
  });
  chatController.setMultiResponseGenerator({
    generator: responseGenerator,
    responseID: response.id,
    messageUUID: messageUUID!,
    getErrorMessage,
  });
  responseGenerator.run({
    model: response.model,
    agentID: fallbackCharacter?.id,
    pluginUUIDs: pluginsInUse.map((composerSettingsItem: any) => composerSettingsItem.uuid),
    generationParams: activeModelParameters,
    historyMessages,
    contextVariables: {
      chatID,
    },
    project: currentFolder,
    userProfile: currentUserProfile,
    thinkingOptions: activeThinkingOptions,
    runInBackground: enableBackgroundMode,
    queuedMessages: queuedMessages || [],
    queueDelaySeconds,
    enableKnowledgeBase: canUseOwnKeys && enableKB,
    memorySettings: activeMemorySettings,
    enableEnhancedRendering: enhancedRendering,
  });
}
