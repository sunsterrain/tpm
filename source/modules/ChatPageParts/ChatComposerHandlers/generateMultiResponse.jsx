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
    canUseOwnKeys,
    composerSettingsItems,
    queueDelaySeconds,
    activeThinkingOptions,
    currentUserProfile,
    activeMemorySettings,
  },
  { response, messageUUID, historyMessages, queuedMessages } = {},
) {
  const activeModelParameters = getActiveModelParameters({
    modelID: response.model,
  });
  const responseGenerator = getResponseGenerator({
    metadata: {
      type: "GEN_MULTI_RESPONSE",
      responseID: response.id,
      messageUUID,
    },
    customSystemPrompt: activeModelParameters.systemMessage,
  });
  chatController.setMultiResponseGenerator({
    generator: responseGenerator,
    responseID: response.id,
    messageUUID,
    getErrorMessage,
  });
  responseGenerator.run({
    model: response.model,
    agentID: fallbackCharacter?.id,
    pluginUUIDs: composerSettingsItems.map(
      (composerSettingsItem) => composerSettingsItem.uuid,
    ),
    generationParams: activeModelParameters,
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
    enableKnowledgeBase: canUseOwnKeys && enableKB,
    memorySettings: activeMemorySettings,
    enableEnhancedRendering: enhancedRendering,
  });
}
