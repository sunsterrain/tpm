import { v4 as uuidv4 } from "uuid";
import { handleMessagesMessageUUID } from "../../ChatPage.jsx";
export function combineResponses(
  {
    persistMessages,
    createResponseGenerator,
    readActiveModelParameters,
    getErrorMessage,
    applyPrimaryResponse,
    chatController,
    chatID,
    currentFolder,
    enhancedRendering,
    fallbackCharacter,
    pluginsInUse,
    messages,
    trimmed,
    currentUserProfile,
    activeMemorySettings,
  },
  { messageUUID, modelID, finalizePrompt },
) {
  const trimmed2 = finalizePrompt?.trim() || trimmed;
  const result = {
    id: uuidv4(),
    model: modelID,
    messages: [],
    combined: true,
    finalizePrompt: trimmed2,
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
  const handleMessagesMessageUUIDResult = handleMessagesMessageUUID({
    messages,
    messageUUID,
    finalizePrompt: trimmed2,
  });
  responseGenerator.run({
    model: result.model,
    agentID: fallbackCharacter?.id,
    pluginUUIDs: pluginsInUse.map((item) => item.uuid),
    generationParams: activeModelParameters,
    historyMessages: handleMessagesMessageUUIDResult,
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
