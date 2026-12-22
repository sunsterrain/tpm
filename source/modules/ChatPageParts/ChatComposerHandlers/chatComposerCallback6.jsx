import { messageX2knav } from "../../ChatPage.jsx";
import { i18n as CoreI18n } from "@lingui/core";
import { captureException } from "@sentry/browser";
export async function chatComposerCallback6(
  {
    callback10,
    callback23,
    callback28,
    callback34,
    chatController,
    chatID,
    currentFolder,
    enableBackgroundMode,
    enableKB,
    enhancedRendering,
    fallbackCharacter,
    i18n,
    inputQueue,
    isMissing6,
    items5,
    modelInfo,
    queueDelaySeconds,
    setPlugin,
    setText,
    state9,
    value10,
    value20,
    value26,
  },
  list,
  { queuedMessages = [] } = {},
) {
  try {
    callback34();
    chatController.setLoading(true);
    setPlugin(null);
    let callback23Result = callback23({
      metadata: {
        type: "GEN_MAIN_CHAT",
      },
    });
    chatController.setMainChatGenerator(callback23Result);
    callback28(callback23Result, {
      currentMessageCount: list.length,
    });
    callback23Result.run({
      model: modelInfo.id,
      agentID: fallbackCharacter?.id,
      pluginUUIDs: items5.map((item) => item.uuid),
      generationParams: value26,
      historyMessages: list,
      contextVariables: {
        chatID,
      },
      project: currentFolder,
      userProfile: value10,
      thinkingOptions: state9,
      runInBackground: enableBackgroundMode,
      queuedMessages: [...(inputQueue || []), ...(queuedMessages || [])],
      queueDelaySeconds,
      enableKnowledgeBase: isMissing6 && enableKB,
      memorySettings: value20,
      enableEnhancedRendering: enhancedRendering,
    });
  } catch (error) {
    if (!(error.message === "The user aborted a request.")) {
      if (window.navigator.onLine) {
        console.error(error);
        setText(
          i18n._(messageX2knav) +
            CoreI18n._({
              id: "bTghXz",
            }) +
            error.message,
        );
        captureException(error, {
          extra: {
            source: "model-response-generator-error",
          },
        });
      } else
        setText(
          CoreI18n._({
            id: "-Obvhr",
          }),
        );
      setTimeout(() => {
        callback10(undefined, true, "last_message_failed");
      }, 300);
    }
    chatController.setLoading(false);
  }
}
