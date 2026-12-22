import {
  isHtmlOrMarkdownToolMessage,
  isSafariBrowser,
} from "../../ChatUtilities.jsx";
import { captureMessage } from "@sentry/browser";
export function chatComposerCallback5(
  {
    autoSpeech,
    callback13,
    callback25,
    callback26,
    callback41,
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
    setState11,
    setText,
    setText2,
    showNextLatestArtifact,
    soundMode,
  },
  value6,
  { currentMessageCount } = {},
) {
  let value14 = currentMessageCount,
    flag13 = false,
    items = [],
    callback6 = (value15, value16) => {
      value6.on(value15, value16);
      items.push(() => {
        value6.off(value15, value16);
      });
    },
    callback29 = () => {
      items.forEach((item) => item());
    };
  id.current.add(callback29);
  callback6("closed", () => {
    callback29();
    id.current.delete(callback29);
  });
  callback6("finished", () => {
    if (window.document.hidden) {
      soundMode &&
        import("../../NotificationSound.jsx")
          .then((result) => result.NotificationSoundApi)
          .then(({ playDing }) => playDing());
      onNotification?.(true);
    }
    !flag13 && autoSpeech && callback41();
  });
  callback6("messagesAdded", (items2) => {
    value14 += items2.length;
    onMessagesCountChanged && onMessagesCountChanged(value14);
    items2.some((item) => isHtmlOrMarkdownToolMessage(item)) &&
      showNextLatestArtifact();
  });
  callback6("playAudioRequested", () => {
    flag13 = true;
    callback41();
  });
  callback6("pluginAuthRequired", (plugin2) => {
    setPlugin(plugin2);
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
    isSafariBrowser() && !value15
      ? setTimeout(() => {
          setDeltaMessage({});
        }, 100)
      : setDeltaMessage({
          ...value15,
        });
  });
  callback6("contextSkipped", (skippedMessagesCount2) => {
    setSkippedMessagesCount(skippedMessagesCount2);
  });
  callback6("toolAborted", () => {
    callback25();
  });
  callback6("aborted", () => {
    callback25();
  });
  callback6("error", (value15) => {
    value15.message?.match(
      "type 'reasoning' was provided without its required following item",
    ) &&
      captureMessage("OpenAI reasoning response error", {
        extra: {
          message: value15.message,
          chatID,
        },
      });
    value15.message && setText(callback26(value15));
    value15.code && setText2(value15.code);
    value15.code === "free_messages_exhausted" && ref.current?.();
    callback13();
  });
  callback6("clientFetchFailed", (state112) => {
    setState11(state112);
    callback13();
  });
  callback6("streamError", (value15) => {
    value15.message && setText(value15.message);
    value15.code && setText2(value15.code);
    callback13();
  });
  callback6("maxTokensReached", () => {
    callback13();
  });
  callback6("queuedMessagesChanged", (inputQueue2) => {
    setInputQueue(inputQueue2);
  });
  callback6("dynamicContextEndpointsUpdated", (results2) => {
    setResults(results2);
  });
}
