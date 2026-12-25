import { v4 as uuidv4 } from "uuid";

export function addModelResponse(
  {
    persistMessages,
    createResponseGenerator,
    readActiveModelParameters,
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
  },
  { messageUUID, modelID },
) {
  const result = {
    id: uuidv4(),
    model: modelID,
    messages: [],
  };
  chatController.setLoading(true);
  persistMessages((items) =>
    items.map((item) =>
      item.uuid === messageUUID
        ? {
            ...item,
            responses: [...(item.responses || []), result],
          }
        : item,
    ),
  );
  const activeModelParameters = readActiveModelParameters({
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
