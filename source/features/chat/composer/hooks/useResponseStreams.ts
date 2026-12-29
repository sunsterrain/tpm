import type { ChatController } from "../../generation/ChatController.ts";
import type { Dispatch, SetStateAction } from "react";
import type { Agent, Plugin } from "../../../../shared/types";
import { useCallback } from "react";
import { generateMultiResponse as runMultiResponse } from "../actions/generateMultiResponse.ts";
import { subscribeToGenerator as listenToGenerator } from "../actions/subscribeToGenerator.ts";
import type { Folder, MemorySettings } from "../../../../shared/types";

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
  getErrorMessage: (error: any) => string;
  chatController: ChatController;
  chatID: string;
  currentFolder: Folder;
  enableBackgroundMode: boolean;
  enableKB: boolean;
  enhancedRendering: boolean;
  fallbackCharacter: Agent;
  canUseOwnKeys: boolean;
  pluginsInUse: (Plugin | undefined)[];
  queueDelaySeconds: number;
  activeThinkingOptions: Record<string, any>;
  currentUserProfile: Record<string, any> | undefined;
  activeMemorySettings: MemorySettings | null;
  autoSpeech: boolean;
  scrollChatThrottled: () => any;
  removeUnansweredMessages: () => void;
  playLatestSpeech: () => void;
  generatorCleanupsRef: { current: any };
  onMessagesCountChanged: (value: string) => void;
  onNotification: Dispatch<SetStateAction<boolean>>;
  onUnauthorizedRef: () => void;
  setDeltaMessage: Dispatch<SetStateAction<Record<string, any>>>;
  setInputQueue: Dispatch<SetStateAction<any[]>>;
  setPluginNeedingSignIn: Dispatch<any>;
  setPluginOAuthTokens: (
    nextStateOrUpdater:
      | Record<string, any>
      | ((previousState: Record<string, any>) => Record<string, any>),
  ) => void;
  setContextResults: Dispatch<SetStateAction<any[]>>;
  setSkippedMessagesCount: Dispatch<SetStateAction<number>>;
  setAgentError: Dispatch<any>;
  setAgentErrorText: Dispatch<SetStateAction<string>>;
  setAgentErrorType: Dispatch<SetStateAction<string>>;
  showNextLatestArtifact: () => void;
  soundMode: boolean;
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
