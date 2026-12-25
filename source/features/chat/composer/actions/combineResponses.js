import { v4 as uuidv4 } from "uuid";
import { buildFinalizeMessages } from "../../generation/buildFinalizeMessages.js";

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
  },
  { messageUUID, modelID, finalizePrompt },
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
  persistMessages((items) =>
    items.map((item) =>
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
