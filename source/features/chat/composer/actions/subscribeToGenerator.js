import { isHtmlOrMarkdownToolMessage } from "../../conversation/messages.js";
import { isSafariBrowser } from "../../../../shared/utils/browser.js";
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
  },
  args,
  { currentMessageCount } = {},
) {
  let knownMessageCount = currentMessageCount;
  let hasPlayedAudio = false;
  const unsubscribers = [];
  const listen = (eventName, handler) => {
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
        import("../../../speech/NotificationSound.js")
          .then((module) => module.NotificationSoundApi)
          .then(({ playDing }) => playDing());
      }
      onNotification?.(true);
    }
    if (!hasPlayedAudio && autoSpeech) {
      playLatestSpeech();
    }
  });
  listen("messagesAdded", (newMessages) => {
    knownMessageCount += newMessages.length;
    if (onMessagesCountChanged) {
      onMessagesCountChanged(knownMessageCount);
    }
    if (newMessages.some((newMessage) => isHtmlOrMarkdownToolMessage(newMessage))) {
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
  listen("pluginOAuthTokenRefreshed", ({ pluginUUID, refreshedTokenPayload }) => {
    setPluginOAuthTokens((previousPluginOAuthTokens) => ({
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
  listen("error", (error) => {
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
  listen("streamError", (error) => {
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
