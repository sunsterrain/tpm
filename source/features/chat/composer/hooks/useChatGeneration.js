import { i18n } from "@lingui/core";
import { useCallback } from "react";
import { replaceFirstTextPart } from "../../generation/replaceFirstTextPart.js";
import { defaultSystemPrompt } from "../../generation/prompts.js";
import { defaultModelParameters } from "../../../models/modelDefaults.js";
import { getEnforcedModelParameters } from "../../../providers/openai/OpenAIChatCompletionsAdapter.js";
import { createResponseGenerator as buildResponseGenerator } from "../actions/createResponseGenerator.js";
import { generateMultiResponse as runMultiResponse } from "../actions/generateMultiResponse.js";
import { saveChatAttachments } from "../actions/saveChatAttachments.js";
import { subscribeToGenerator as listenToGenerator } from "../actions/subscribeToGenerator.js";

/** Starts replies, listens to them while they stream, and stops them. */
export function useChatGeneration({
  composer,
  page,
  settings,
  textGetters,
  clientSideModel,
  setAgentErrorText,
  setAgentErrorType,
}) {
  const { chatController, chatID, onMessagesCountChanged, onNotification } = page;
  const {
    activeThinkingOptions,
    allPlugins,
    enableBackgroundMode,
    enableKB,
    generatorCleanupsRef,
    getClientSideMCPClient,
    mcpConnections,
    messages,
    onUnauthorizedRef,
    persistMessages,
    pluginOAuthTokens,
    queueDelaySeconds,
    scrollChatThrottled,
    setAgentError,
    setContextResults,
    setDeltaMessage,
    setInputQueue,
    setPluginNeedingSignIn,
    setPluginOAuthTokens,
    showNextLatestArtifact,
  } = composer;
  const {
    autoSpeech,
    contextSummarySettings,
    currentUserProfile,
    editingIndex,
    enhancedRendering,
    setSkippedMessagesCount,
    soundMode,
    userPluginSettings,
  } = composer.composerState;
  const {
    currentFolder,
    fallbackCharacter,
    findCharacterByID,
    getModelInfo,
    getProviderWithSettingsByID,
    modelInfo,
    modelsSettings,
  } = composer.chatModel;
  const { canUseOwnKeys, usesManagedKeysOnly } = composer.composerInput;
  const { activeMemorySettings } = composer.draftActions;
  const { activeModelParameters, pluginsInUse } = settings;
  const {
    findCharacterByTitle,
    getScopedMemories,
    listKnowledgeDocuments,
    readKnowledgeDocument,
    searchKnowledge,
  } = textGetters;

  const saveAttachments = useCallback(
    (items) =>
      saveChatAttachments(
        {
          chatController,
        },
        items,
      ),
    [chatController],
  );
  const createResponseGenerator = useCallback(
    (...args) =>
      buildResponseGenerator(
        {
          allPlugins,
          findCharacterByTitle,
          chatController,
          chatID,
          contextSummarySettings,
          findCharacterByID,
          getClientSideMCPClient,
          getModelInfo,
          getProviderWithSettingsByID,
          listKnowledgeDocuments,
          searchKnowledge,
          readKnowledgeDocument,
          mcpConnections,
          modelsSettings,
          pluginOAuthTokens,
          userPluginSettings,
          activeModelParameters,
          getScopedMemories,
          saveChatAttachments: saveAttachments,
          useClientSideModel: clientSideModel,
        },
        ...args,
      ),
    [
      getClientSideMCPClient,
      mcpConnections,
      chatID,
      allPlugins,
      findCharacterByID,
      findCharacterByTitle,
      getModelInfo,
      pluginOAuthTokens,
      userPluginSettings,
      saveAttachments,
      chatController,
      activeModelParameters.systemMessage,
      clientSideModel,
      getProviderWithSettingsByID,
      modelsSettings,
      contextSummarySettings,
      getScopedMemories,
    ],
  );
  const getActiveModelParameters = useCallback(
    ({ modelID }) => {
      if (getEnforcedModelParameters(fallbackCharacter)) return activeModelParameters;
      const overrides = modelsSettings[modelID];
      if (overrides?.overrideGlobalParams) {
        const modelParameters = overrides.modelParameters || {};
        return {
          ...defaultModelParameters,
          ...modelParameters,
          outputTone: activeModelParameters.outputTone,
          outputLanguage: activeModelParameters.outputLanguage,
          outputStyle: activeModelParameters.outputStyle,
          outputFormat: activeModelParameters.outputFormat,
          outputCustomInstructions: activeModelParameters.outputCustomInstructions,
          streaming: modelParameters.streaming ?? true,
          systemMessage: modelParameters.systemMessage ?? defaultSystemPrompt,
        };
      }
      return activeModelParameters;
    },
    [fallbackCharacter, activeModelParameters, modelsSettings],
  );
  const removeUnansweredMessages = useCallback(() => {
    persistMessages((items) => {
      const lastPromptIndex = items.findLastIndex(
        (item) => item.role === "user" || item.role === "tool",
      );
      return items.slice(0, lastPromptIndex + 1);
    });
  }, [persistMessages]);
  const playLatestSpeech = () => {
    setTimeout(() => {
      const elements = document.querySelectorAll(".tts-play-button");
      if (!elements.length) return;
      const lastElement = elements[elements.length - 1];
      if (lastElement) {
        lastElement.click();
      }
    }, 200);
  };
  const getErrorMessage = useCallback(
    (error) =>
      error.code === "model_not_found"
        ? usesManagedKeysOnly
          ? i18n._({
              id: "U3Uwvd" /* This model is no longer available for your workspace. It may have been disabled by the adm... */,
            })
          : i18n._({
              id: "wzJYHg" /* This model is no longer available. It may have been disabled or removed from your model se... */,
            })
        : error.message,
    [usesManagedKeysOnly],
  );
  const generateMultiResponse = useCallback(
    (...args) =>
      runMultiResponse(
        {
          createResponseGenerator,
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
          pluginsInUse,
          queueDelaySeconds,
          activeThinkingOptions,
          currentUserProfile,
          activeMemorySettings,
        },
        ...args,
      ),
    [
      canUseOwnKeys,
      fallbackCharacter,
      chatID,
      createResponseGenerator,
      currentFolder,
      currentUserProfile,
      enableKB,
      pluginsInUse,
      getActiveModelParameters,
      getErrorMessage,
      activeThinkingOptions,
      enableBackgroundMode,
      chatController,
      queueDelaySeconds,
      activeMemorySettings,
      enhancedRendering,
    ],
  );
  const subscribeToGenerator = useCallback(
    (...args) =>
      listenToGenerator(
        {
          autoSpeech,
          scrollChatThrottled,
          removeUnansweredMessages,
          getErrorMessage,
          playLatestSpeech,
          chatID,
          generatorCleanupsRef,
          onMessagesCountChanged,
          onNotification,
          onUnauthorizedRef,
          setDeltaMessage,
          setInputQueue,
          setPluginNeedingSignIn,
          setPluginOAuthTokens,
          setContextResults,
          setSkippedMessagesCount,
          setAgentError,
          setAgentErrorText,
          setAgentErrorType,
          showNextLatestArtifact,
          soundMode,
        },
        ...args,
      ),
    [
      autoSpeech,
      removeUnansweredMessages,
      onMessagesCountChanged,
      onNotification,
      setPluginOAuthTokens,
      showNextLatestArtifact,
      soundMode,
      scrollChatThrottled,
      chatID,
      getErrorMessage,
    ],
  );
  const getCanvasResponse = async ({ prompt, content }) => {
    let historyMessages;
    if (editingIndex === -1) {
      historyMessages = messages.concat({ role: "user", content });
    } else {
      const message = messages[editingIndex];
      if (!message) return;
      historyMessages = messages.slice(0, editingIndex).concat({
        ...message,
        content: replaceFirstTextPart(message.content, content),
      });
    }
    return await createResponseGenerator({
      metadata: { type: "GEN_CANVAS_RESPONSE" },
    }).getFirstResponseMessage({
      model: modelInfo.id,
      historyMessages: historyMessages.concat({ role: "user", content: prompt }),
    });
  };
  const stopGenerators = async () => {
    try {
      chatController.stopAllGenerators();
    } catch (error) {}
    chatController.setLoading(false);
  };

  return {
    createResponseGenerator,
    generateMultiResponse,
    getActiveModelParameters,
    getCanvasResponse,
    getErrorMessage,
    stopGenerators,
    subscribeToGenerator,
  };
}
