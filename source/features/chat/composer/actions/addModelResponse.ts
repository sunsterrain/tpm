import type { ChatController } from "../../generation/ChatController.ts";
import type { Agent, Message, Plugin } from "../../../../shared/types";
import { v4 as uuidv4 } from "uuid";
import type { Folder } from "../../../../shared/types";

export function addModelResponse(
  {
    persistMessages,
    createResponseGenerator,
    getActiveModelParameters,
    getErrorMessage,
    chatController,
    chatID,
    currentFolder,
    enhancedRendering,
    fallbackCharacter,
    pluginsInUse,
    messages,
    currentUserProfile,
    activeMemorySettings,
  }: {
    persistMessages: (...args: any[]) => any;
    createResponseGenerator: (...args: any[]) => any;
    getActiveModelParameters: (...args: any[]) => any;
    getErrorMessage: (error: any) => string;
    chatController: ChatController;
    chatID: string;
    currentFolder: Folder;
    enhancedRendering: boolean;
    fallbackCharacter: Agent;
    pluginsInUse: Plugin[];
    messages: Message[];
    currentUserProfile: any;
    activeMemorySettings: any;
  },
  { messageUUID, modelID }: { messageUUID: string; modelID: string },
) {
  const result = {
    id: uuidv4(),
    model: modelID,
    messages: [],
  };
  chatController.setLoading(true);
  persistMessages((items: any[]) =>
    items.map((item) =>
      item.uuid === messageUUID
        ? {
            ...item,
            responses: [...(item.responses || []), result],
          }
        : item,
    ),
  );
  const activeModelParameters = getActiveModelParameters({
    modelID: result.model,
  });
  const responseGenerator = createResponseGenerator({
    metadata: {
      type: "GEN_MULTI_RESPONSE",
      responseID: result.id,
      messageUUID,
    },
    customSystemPrompt: activeModelParameters.systemMessage,
  });
  chatController.setMultiResponseGenerator({
    generator: responseGenerator,
    responseID: result.id,
    messageUUID,
    getErrorMessage,
  });
  const historyMessages = [];
  for (const message of messages) {
    if (message.uuid === messageUUID) break;
    historyMessages.push(message);
  }
  responseGenerator.run({
    model: result.model,
    agentID: fallbackCharacter?.id,
    pluginUUIDs: pluginsInUse.map((item) => item.uuid),
    generationParams: activeModelParameters,
    historyMessages,
    contextVariables: {
      chatID,
    },
    project: currentFolder,
    userProfile: currentUserProfile,
    memorySettings: activeMemorySettings,
    enableEnhancedRendering: enhancedRendering,
  });
  return result;
}
