import type { Agent, Plugin } from "../../../../shared/types";
import { useCallback } from "react";
import { generateMultiResponse as runMultiResponse } from "../actions/generateMultiResponse.ts";
import { subscribeToGenerator as listenToGenerator } from "../actions/subscribeToGenerator.ts";

/** Start several answers at once, and follow an answer while it is written. */
export function useResponseStreams({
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
}: {
  createResponseGenerator: (...args: any[]) => any;
  getActiveModelParameters: (...args: any[]) => any;
  getErrorMessage: (...args: any[]) => any;
  chatController: any;
  chatID: string;
  currentFolder: any;
  enableBackgroundMode: boolean;
  enableKB: boolean;
  enhancedRendering: boolean;
  fallbackCharacter: Agent;
  canUseOwnKeys: boolean;
  pluginsInUse: Plugin[];
  queueDelaySeconds: number;
  activeThinkingOptions: Record<string, any>;
  currentUserProfile: any;
  activeMemorySettings: any;
  autoSpeech: any;
  scrollChatThrottled: (...args: any[]) => any;
  removeUnansweredMessages: (...args: any[]) => any;
  playLatestSpeech: any;
  generatorCleanupsRef: { current: any };
  onMessagesCountChanged: (...args: any[]) => any;
  onNotification: (...args: any[]) => any;
  onUnauthorizedRef: (...args: any[]) => any;
  setDeltaMessage: (value: any) => void;
  setInputQueue: (value: any) => void;
  setPluginNeedingSignIn: (value: any) => void;
  setPluginOAuthTokens: (value: any) => void;
  setContextResults: (value: any) => void;
  setSkippedMessagesCount: (value: any) => void;
  setAgentError: (value: any) => void;
  setAgentErrorText: (value: any) => void;
  setAgentErrorType: (value: any) => void;
  showNextLatestArtifact: (...args: any[]) => any;
  soundMode: any;
}) {
  const generateMultiResponse = useCallback(
    (...args: any[]) =>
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
        ...(args as [any]),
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
    (...args: any[]) =>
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
        ...(args as [any]),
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
  return { generateMultiResponse, subscribeToGenerator };
}
