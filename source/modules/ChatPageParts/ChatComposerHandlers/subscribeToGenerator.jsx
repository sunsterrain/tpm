import {
  isHtmlOrMarkdownToolMessage,
  isSafariBrowser,
} from "../../ChatUtilities.jsx";
import { captureMessage } from "@sentry/browser";
export function subscribeToGenerator(
  {
    autoSpeech,
    scrollChatThrottled,
    handlePersistMessages,
    getErrorMessage,
    playLatestSpeech,
    chatID,
    id,
    onMessagesCountChanged,
    onNotification,
    ref,
    setDeltaMessage,
    setInputQueue,
    setPlugin,
    setPluginOAuthTokens,
    setResults,
    setSkippedMessagesCount,
    setState11: setState,
    setText,
    setText2,
    showNextLatestArtifact,
    soundMode,
  },
  args,
  { currentMessageCount } = {},
) {
  let currentMessageCount2 = currentMessageCount;
  let flag13 = false;
  const items = [];
  const callback6 = (value15, value16) => {
    args.on(value15, value16);
    items.push(() => {
      args.off(value15, value16);
    });
  };
  const handleForEach = () => {
    items.forEach((item) => item());
  };
  id.current.add(handleForEach);
  callback6("closed", () => {
    handleForEach();
    id.current.delete(handleForEach);
  });
  callback6("finished", () => {
    if (window.document.hidden) {
      if (soundMode) {
        import("../../NotificationSound.jsx")
          .then((result) => result.NotificationSoundApi)
          .then(({ playDing }) => playDing());
      }
      onNotification?.(true);
    }
    if (!flag13 && autoSpeech) {
      playLatestSpeech();
    }
  });
  callback6("messagesAdded", (items2) => {
    currentMessageCount2 += items2.length;
    if (onMessagesCountChanged) {
      onMessagesCountChanged(currentMessageCount2);
    }
    if (items2.some((item) => isHtmlOrMarkdownToolMessage(item))) {
      showNextLatestArtifact();
    }
  });
  callback6("playAudioRequested", () => {
    flag13 = true;
    playLatestSpeech();
  });
  callback6("pluginAuthRequired", (plugin) => {
    setPlugin(plugin);
  });
  callback6(
    "pluginOAuthTokenRefreshed",
    ({ pluginUUID, refreshedTokenPayload }) => {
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
    },
  );
  callback6("streamTextChunk", (value15) => {
    if (isSafariBrowser() && !value15) {
      setTimeout(() => {
        setDeltaMessage({});
      }, 100);
    } else {
      setDeltaMessage({
        ...value15,
      });
    }
  });
  callback6("contextSkipped", (skippedMessagesCount) => {
    setSkippedMessagesCount(skippedMessagesCount);
  });
  callback6("toolAborted", () => {
    handlePersistMessages();
  });
  callback6("aborted", () => {
    handlePersistMessages();
  });
  callback6("error", (error) => {
    if (
      error.message?.match(
        "type 'reasoning' was provided without its required following item",
      )
    ) {
      captureMessage("OpenAI reasoning response error", {
        extra: {
          message: error.message,
          chatID,
        },
      });
    }
    if (error.message) {
      setText(getErrorMessage(error));
    }
    if (error.code) {
      setText2(error.code);
    }
    if (error.code === "free_messages_exhausted") {
      ref.current?.();
    }
    scrollChatThrottled();
  });
  callback6("clientFetchFailed", (state112) => {
    setState(state112);
    scrollChatThrottled();
  });
  callback6("streamError", (error) => {
    if (error.message) {
      setText(error.message);
    }
    if (error.code) {
      setText2(error.code);
    }
    scrollChatThrottled();
  });
  callback6("maxTokensReached", () => {
    scrollChatThrottled();
  });
  callback6("queuedMessagesChanged", (inputQueue) => {
    setInputQueue(inputQueue);
  });
  callback6("dynamicContextEndpointsUpdated", (results) => {
    setResults(results);
  });
}
