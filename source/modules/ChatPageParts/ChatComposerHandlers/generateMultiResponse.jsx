export function generateMultiResponse(
  {
    getResponseGenerator,
    getActiveModelParameters,
    getErrorMessage,
    chatController,
    chatID,
    currentFolder,
    enableBackgroundMode,
    enableKB,
    enhancedRendering,
    fallbackCharacter,
    canUseOwnKeys: isMissing,
    composerSettingsItems,
    queueDelaySeconds,
    activeThinkingOptions,
    currentUserProfile,
    activeMemorySettings,
  },
  { response, messageUUID, historyMessages, queuedMessages } = {},
) {
  const callback24Result = getActiveModelParameters({
    modelID: response.model,
  });
  const callback23Result = getResponseGenerator({
    metadata: {
      type: "GEN_MULTI_RESPONSE",
      responseID: response.id,
      messageUUID,
    },
    customSystemPrompt: callback24Result.systemMessage,
  });
  chatController.setMultiResponseGenerator({
    generator: callback23Result,
    responseID: response.id,
    messageUUID,
    getErrorMessage,
  });
  callback23Result.run({
    model: response.model,
    agentID: fallbackCharacter?.id,
    pluginUUIDs: composerSettingsItems.map(
      (composerSettingsItem) => composerSettingsItem.uuid,
    ),
    generationParams: callback24Result,
    historyMessages,
    contextVariables: {
      chatID,
    },
    project: currentFolder,
    userProfile: currentUserProfile,
    thinkingOptions: activeThinkingOptions,
    runInBackground: enableBackgroundMode,
    queuedMessages: queuedMessages || [],
    queueDelaySeconds,
    enableKnowledgeBase: isMissing && enableKB,
    memorySettings: activeMemorySettings,
    enableEnhancedRendering: enhancedRendering,
  });
}
