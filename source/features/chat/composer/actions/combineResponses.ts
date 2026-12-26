import type { Agent, Message, Plugin } from "../../../../shared/types";
import { v4 as uuidv4 } from "uuid";
import { buildFinalizeMessages } from "../../generation/buildFinalizeMessages.ts";

export function combineResponses(
  {
    persistMessages,
    createResponseGenerator,
    getActiveModelParameters,
    getErrorMessage,
    applyPrimaryResponse,
    chatController,
    chatID,
    currentFolder,
    enhancedRendering,
    fallbackCharacter,
    pluginsInUse,
    messages,
    finalizeResponsePrompt,
    currentUserProfile,
    activeMemorySettings,
  }: {
    persistMessages: (...args: any[]) => any;
    createResponseGenerator: (...args: any[]) => any;
    getActiveModelParameters: (...args: any[]) => any;
    getErrorMessage: (...args: any[]) => any;
    applyPrimaryResponse: any;
    chatController: any;
    chatID: string;
    currentFolder: any;
    enhancedRendering: boolean;
    fallbackCharacter: Agent;
    pluginsInUse: Plugin[];
    messages: Message[];
    finalizeResponsePrompt: any;
    currentUserProfile: any;
    activeMemorySettings: any;
  },
  {
    messageUUID,
    modelID,
    finalizePrompt,
  }: { messageUUID: string; modelID: string; finalizePrompt: any },
) {
  const combinePrompt = finalizePrompt?.trim() || finalizeResponsePrompt;
  const result = {
    id: uuidv4(),
    model: modelID,
    messages: [],
    combined: true,
    finalizePrompt: combinePrompt,
  };
  chatController.setLoading(true);
  persistMessages((items: any) =>
    items.map((item: any) =>
      item.uuid === messageUUID
        ? applyPrimaryResponse(
            {
              ...item,
              responses: [result, ...(item.responses || [])],
              primaryResponseID: result.id,
            },
            result,
          )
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
  const historyMessages = buildFinalizeMessages({
    messages,
    messageUUID,
    finalizePrompt: combinePrompt,
  });
  responseGenerator.run({
    model: result.model,
    agentID: fallbackCharacter?.id,
    pluginUUIDs: pluginsInUse.map((item: any) => item.uuid),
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
