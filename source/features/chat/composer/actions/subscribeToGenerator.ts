import type { Dispatch, SetStateAction } from "react";
import type { Message, Plugin } from "../../../../shared/types";
import { isHtmlOrMarkdownToolMessage } from "../../conversation/messages.ts";
import { isSafariBrowser } from "../../../../shared/utils/browser.ts";
import { captureMessage } from "@sentry/browser";

export function subscribeToGenerator(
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
  }: {
    autoSpeech: boolean;
    scrollChatThrottled: () => any;
    removeUnansweredMessages: () => void;
    getErrorMessage: (error: any) => string;
    playLatestSpeech: () => void;
    chatID: string;
    generatorCleanupsRef: { current: any };
    onMessagesCountChanged: (elapsedSeconds: any) => void;
    onNotification: Dispatch<SetStateAction<boolean>>;
    onUnauthorizedRef: any;
    setDeltaMessage: Dispatch<SetStateAction<Record<string, any>>>;
    setInputQueue: (value: any) => void;
    setPluginNeedingSignIn: Dispatch<any>;
    setPluginOAuthTokens: (nextStateOrUpdater: Record<string, any> | ((previousState: Record<string, any>) => Record<string, any>)) => void;
    setContextResults: (value: any) => void;
    setSkippedMessagesCount: (value: any) => void;
    setAgentError: Dispatch<any>;
    setAgentErrorText: Dispatch<SetStateAction<string>>;
    setAgentErrorType: Dispatch<SetStateAction<string>>;
    showNextLatestArtifact: () => void;
    soundMode: boolean;
  },
  args: any,
  { currentMessageCount }: { currentMessageCount?: number } = {},
) {
  let knownMessageCount = currentMessageCount;
  let hasPlayedAudio = false;
  const unsubscribers: any[] = [];
  const listen = (
    eventName: string,
    handler: (
      newMessages: Message[] | Plugin | { pluginUUID: string; refreshedTokenPayload: any },
    ) => void,
  ) => {
    args.on(eventName, handler);
    unsubscribers.push(() => {
      args.off(eventName, handler);
    });
  };
  const handleForEach = () => {
    unsubscribers.forEach((item) => item());
  };
  generatorCleanupsRef.current.add(handleForEach);
  listen("closed", () => {
    handleForEach();
    generatorCleanupsRef.current.delete(handleForEach);
  });
  listen("finished", () => {
    if (window.document.hidden) {
      if (soundMode) {
        import("../../../speech/NotificationSound.ts")
          .then((module) => module.NotificationSoundApi)
          .then(({ playDing }) => playDing());
      }
      onNotification?.(true);
    }
    if (!hasPlayedAudio && autoSpeech) {
      playLatestSpeech();
    }
  });
  listen("messagesAdded", (newMessages: any) => {
    knownMessageCount! += newMessages.length;
    if (onMessagesCountChanged) {
      onMessagesCountChanged(knownMessageCount);
    }
    if (newMessages.some((newMessage: Message) => isHtmlOrMarkdownToolMessage(newMessage))) {
      showNextLatestArtifact();
    }
  });
  listen("playAudioRequested", () => {
    hasPlayedAudio = true;
    playLatestSpeech();
  });
  listen("pluginAuthRequired", (plugin) => {
    setPluginNeedingSignIn(plugin);
  });
  listen("pluginOAuthTokenRefreshed", ({ pluginUUID, refreshedTokenPayload }: any) => {
    setPluginOAuthTokens((previousPluginOAuthTokens: any) => ({
      ...previousPluginOAuthTokens,
      [pluginUUID]: {
        ...previousPluginOAuthTokens[pluginUUID],
        accessToken: refreshedTokenPayload.access_token,
        expiresIn: refreshedTokenPayload.expires_in,
        refreshTokenExpiresIn: refreshedTokenPayload.refresh_token_expires_in,
        createdAtUnixTime: refreshedTokenPayload.createdAtUnixTime,
      },
    }));
  });
  listen("streamTextChunk", (delta) => {
    if (isSafariBrowser() && !delta) {
      setTimeout(() => {
        setDeltaMessage({});
      }, 100);
    } else {
      setDeltaMessage({
        ...delta,
      });
    }
  });
  listen("contextSkipped", (skippedMessagesCount) => {
    setSkippedMessagesCount(skippedMessagesCount);
  });
  listen("toolAborted", () => {
    removeUnansweredMessages();
  });
  listen("aborted", () => {
    removeUnansweredMessages();
  });
  listen("error", (error: any) => {
    if (error.message?.match("type 'reasoning' was provided without its required following item")) {
      captureMessage("OpenAI reasoning response error", {
        extra: {
          message: error.message,
          chatID,
        },
      });
    }
    if (error.message) {
      setAgentErrorText(getErrorMessage(error));
    }
    if (error.code) {
      setAgentErrorType(error.code);
    }
    if (error.code === "free_messages_exhausted") {
      onUnauthorizedRef.current?.();
    }
    scrollChatThrottled();
  });
  listen("clientFetchFailed", (agentError) => {
    setAgentError(agentError);
    scrollChatThrottled();
  });
  listen("streamError", (error: any) => {
    if (error.message) {
      setAgentErrorText(error.message);
    }
    if (error.code) {
      setAgentErrorType(error.code);
    }
    scrollChatThrottled();
  });
  listen("maxTokensReached", () => {
    scrollChatThrottled();
  });
  listen("queuedMessagesChanged", (inputQueue) => {
    setInputQueue(inputQueue);
  });
  listen("dynamicContextEndpointsUpdated", (results) => {
    setContextResults(results);
  });
}
