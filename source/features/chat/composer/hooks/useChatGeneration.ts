import type { Message } from "../../../../shared/types";
import type { ComposerPage, ComposerSettings } from "../composerTypes.ts";
import { type Dispatch, type SetStateAction, useCallback } from "react";
import { i18n } from "@lingui/core";
import { replaceFirstTextPart } from "../../generation/replaceFirstTextPart.ts";
import { defaultSystemPrompt } from "../../generation/prompts.ts";
import { defaultModelParameters } from "../../../models/modelDefaults.ts";
import { getEnforcedModelParameters } from "../../../providers/openai/OpenAIChatCompletionsAdapter.ts";
import { createResponseGenerator as buildResponseGenerator } from "../actions/createResponseGenerator.ts";
import { saveChatAttachments } from "../actions/saveChatAttachments.ts";
import { useResponseStreams } from "./useResponseStreams.ts";
import type { useChatComposerState } from "./useChatComposerState.ts";
import type { useMessageTextGetters } from "./useMessageTextGetters.ts";

/** Starts replies, listens to them while they stream, and stops them. */
export function useChatGeneration({
  composer,
  page,
  settings,
  textGetters,
  clientSideModel,
  setAgentErrorText,
  setAgentErrorType,
}: {
  composer: ReturnType<typeof useChatComposerState>;
  page: ComposerPage;
  settings: ComposerSettings;
  textGetters: ReturnType<typeof useMessageTextGetters>;
  clientSideModel: boolean;
  setAgentErrorText: Dispatch<SetStateAction<string>>;
  setAgentErrorType: Dispatch<SetStateAction<string>>;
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
    (items: string[]) =>
      saveChatAttachments(
        {
          chatController,
        },
        items,
      ),
    [chatController],
  );
  const createResponseGenerator = useCallback(
    (...args: any[]) =>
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
    ({ modelID }: { modelID: string }) => {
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
      const elements: any = document.querySelectorAll(".tts-play-button");
      if (!elements.length) return;
      const lastElement = elements[elements.length - 1];
      if (lastElement) {
        lastElement.click();
      }
    }, 200);
  };
  const getErrorMessage = useCallback(
    (error: any) =>
      error.code === "model_not_found"
        ? usesManagedKeysOnly
          ? i18n._(
              "This model is no longer available for your workspace. It may have been disabled by the admin. Please choose another model or contact your admin.",
            )
          : i18n._(
              "This model is no longer available. It may have been disabled or removed from your model settings. Please choose another model or re-enable it in Models.",
            )
        : error.message,
    [usesManagedKeysOnly],
  );
  const { generateMultiResponse, subscribeToGenerator } = useResponseStreams({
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
    autoSpeech,
    scrollChatThrottled,
    removeUnansweredMessages,
    playLatestSpeech,
    generatorCleanupsRef,
    onMessagesCountChanged,
    onNotification,
    onUnauthorizedRef: onUnauthorizedRef as any,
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
  });
  const getCanvasResponse = async ({ prompt, content }: { prompt: string; content: any }) => {
    let historyMessages;
    if (editingIndex === -1) {
      historyMessages = messages.concat({ role: "user", content } as Message);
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
      historyMessages: historyMessages.concat({ role: "user", content: prompt } as Message),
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
