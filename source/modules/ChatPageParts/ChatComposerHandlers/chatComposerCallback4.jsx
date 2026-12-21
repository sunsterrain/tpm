export function chatComposerCallback4(
  {
    callback23,
    callback24,
    callback26,
    chatController,
    chatID,
    currentFolder,
    enableBackgroundMode,
    enableKB,
    enhancedRendering,
    fallbackCharacter,
    isMissing6,
    items5,
    queueDelaySeconds,
    state9,
    value10,
    value20,
  },
  { response: response2, messageUUID, historyMessages, queuedMessages } = {},
) {
  let callback24Result = callback24({
      modelID: response2.model,
    }),
    callback23Result = callback23({
      metadata: {
        type: "GEN_MULTI_RESPONSE",
        responseID: response2.id,
        messageUUID,
      },
      customSystemPrompt: callback24Result.systemMessage,
    });
  chatController.setMultiResponseGenerator({
    generator: callback23Result,
    responseID: response2.id,
    messageUUID,
    getErrorMessage: callback26,
  });
  callback23Result.run({
    model: response2.model,
    agentID: fallbackCharacter?.id,
    pluginUUIDs: items5.map((item) => item.uuid),
    generationParams: callback24Result,
    historyMessages,
    contextVariables: {
      chatID,
    },
    project: currentFolder,
    userProfile: value10,
    thinkingOptions: state9,
    runInBackground: enableBackgroundMode,
    queuedMessages: queuedMessages || [],
    queueDelaySeconds,
    enableKnowledgeBase: isMissing6 && enableKB,
    memorySettings: value20,
    enableEnhancedRendering: enhancedRendering,
  });
}
