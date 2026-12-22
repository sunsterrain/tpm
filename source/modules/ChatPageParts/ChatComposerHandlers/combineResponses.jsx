import { v4 as uuidv4 } from "uuid";
import { handleMessagesMessageUUID } from "../../ChatPage.jsx";
export function combineResponses(
  {
    persistMessages,
    callback23,
    callback24,
    getErrorMessage,
    callback49,
    chatController,
    chatID,
    currentFolder,
    enhancedRendering,
    fallbackCharacter,
    items5,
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
        ? callback49(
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
  const handleMessagesMessageUUIDResult = handleMessagesMessageUUID({
    messages,
    messageUUID,
    finalizePrompt: trimmed2,
  });
  callback23Result.run({
    model: result.model,
    agentID: fallbackCharacter?.id,
    pluginUUIDs: items5.map((item) => item.uuid),
    generationParams: callback24Result,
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
