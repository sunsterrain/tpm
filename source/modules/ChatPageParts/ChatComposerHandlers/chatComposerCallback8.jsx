import { uuidv4 } from "../../state/UuidUtilities.jsx";
import { handleMessagesMessageUUID } from "../../ChatPage.jsx";
export function chatComposerCallback8(
  {
    callback,
    callback23,
    callback24,
    callback26,
    callback49,
    chatController,
    chatID,
    currentFolder,
    enhancedRendering,
    fallbackCharacter,
    items5,
    messages,
    trimmed,
    value10,
    value20,
  },
  { messageUUID, modelID, finalizePrompt },
) {
  let trimmed2 = finalizePrompt?.trim() || trimmed,
    result = {
      id: uuidv4(),
      model: modelID,
      messages: [],
      combined: true,
      finalizePrompt: trimmed2,
    };
  chatController.setLoading(true);
  callback((items) =>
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
  let callback24Result = callback24({
      modelID: result.model,
    }),
    callback23Result = callback23({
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
    getErrorMessage: callback26,
  });
  let handleMessagesMessageUUIDResult = handleMessagesMessageUUID({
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
    userProfile: value10,
    memorySettings: value20,
    enableEnhancedRendering: enhancedRendering,
  });
  return result;
}
