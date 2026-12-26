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
    autoSpeech: any;
    scrollChatThrottled: (...args: any[]) => any;
    removeUnansweredMessages: (...args: any[]) => any;
    getErrorMessage: (...args: any[]) => any;
    playLatestSpeech: any;
    chatID: string;
    generatorCleanupsRef: { current: any };
    onMessagesCountChanged: (...args: any[]) => any;
    onNotification: (...args: any[]) => any;
    onUnauthorizedRef: any;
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
  },
  args: any,
  { currentMessageCount }: { currentMessageCount?: any } = {},
) {
  let knownMessageCount = currentMessageCount;
  let hasPlayedAudio = false;
  const unsubscribers: any[] = [];
  const listen = (eventName: string, handler: any) => {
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
  listen("messagesAdded", (newMessages: Message[]) => {
    knownMessageCount += newMessages.length;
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
  listen("pluginAuthRequired", (plugin: Plugin) => {
    setPluginNeedingSignIn(plugin);
  });
  listen(
    "pluginOAuthTokenRefreshed",
    ({ pluginUUID, refreshedTokenPayload }: { pluginUUID: string; refreshedTokenPayload: any }) => {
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
    },
  );
  listen("streamTextChunk", (delta: any) => {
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
  listen("contextSkipped", (skippedMessagesCount: any) => {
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
  listen("clientFetchFailed", (agentError: any) => {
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
  listen("queuedMessagesChanged", (inputQueue: any) => {
    setInputQueue(inputQueue);
  });
  listen("dynamicContextEndpointsUpdated", (results: any) => {
    setContextResults(results);
  });
}
