import { uuidv4 } from "../../state/UuidUtilities.jsx";
export function chatComposerCallback9(
  {
    callback,
    callback23,
    callback24,
    callback26,
    chatController,
    chatID,
    currentFolder,
    enhancedRendering,
    fallbackCharacter,
    items5,
    messages,
    value10,
    value20,
  },
  { messageUUID, modelID },
) {
  let result = {
    id: uuidv4(),
    model: modelID,
    messages: [],
  };
  chatController.setLoading(true);
  callback((items) =>
    items.map((item) =>
      item.uuid === messageUUID
        ? {
            ...item,
            responses: [...(item.responses || []), result],
          }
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
  let items2 = [];
  for (let message of messages) {
    if (message.uuid === messageUUID) break;
    items2.push(message);
  }
  callback23Result.run({
    model: result.model,
    agentID: fallbackCharacter?.id,
    pluginUUIDs: items5.map((item) => item.uuid),
    generationParams: callback24Result,
    historyMessages: items2,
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
