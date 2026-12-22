import { v4 as uuidv4 } from "uuid";
export function addModelResponse(
  {
    persistMessages,
    callback23,
    callback24,
    getErrorMessage,
    chatController,
    chatID,
    currentFolder,
    enhancedRendering,
    fallbackCharacter,
    items5,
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
  const callback24Result = callback24({
    modelID: result.model,
  });
  const callback23Result = callback23({
    metadata: {
      type: "GEN_MULTI_RESPONSE",
      responseID: result.id,
      messageUUID,
    },
    customSystemPrompt: callback24Result.systemMessage,
  });
  chatController.setMultiResponseGenerator({
    generator: callback23Result,
    responseID: result.id,
    messageUUID,
    getErrorMessage,
  });
  const historyMessages = [];
  for (const message of messages) {
    if (message.uuid === messageUUID) break;
    historyMessages.push(message);
  }
  callback23Result.run({
    model: result.model,
    agentID: fallbackCharacter?.id,
    pluginUUIDs: items5.map((item) => item.uuid),
    generationParams: callback24Result,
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
