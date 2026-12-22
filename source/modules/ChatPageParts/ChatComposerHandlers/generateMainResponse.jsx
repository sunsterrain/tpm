import { messageX2knav } from "../../ChatPage.jsx";
import { i18n as CoreI18n } from "@lingui/core";
import { captureException } from "@sentry/browser";
export async function generateMainResponse(
  {
    scrollChatTo,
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
    canUseOwnKeys: isMissing,
    items5,
    modelInfo,
    queueDelaySeconds,
    setPlugin,
    setText,
    activeThinkingOptions,
    currentUserProfile,
    activeMemorySettings,
    activeModelParameters,
  },
  list,
  { queuedMessages = [] } = {},
) {
  try {
    callback34();
    chatController.setLoading(true);
    setPlugin(null);
    const callback23Result = callback23({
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
      generationParams: activeModelParameters,
      historyMessages: list,
      contextVariables: {
        chatID,
      },
      project: currentFolder,
      userProfile: currentUserProfile,
      thinkingOptions: activeThinkingOptions,
      runInBackground: enableBackgroundMode,
      queuedMessages: [...(inputQueue || []), ...(queuedMessages || [])],
      queueDelaySeconds,
      enableKnowledgeBase: isMissing && enableKB,
      memorySettings: activeMemorySettings,
      enableEnhancedRendering: enhancedRendering,
    });
  } catch (error) {
    if (!(error.message === "The user aborted a request.")) {
      if (window.navigator.onLine) {
        console.error(error);
        setText(
          i18n._(messageX2knav) +
            CoreI18n._({
              id: "bTghXz" /* Technical detail: */,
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
            id: "-Obvhr" /* You appear to be offline. Please check your internet connection and try again. */,
          }),
        );
      setTimeout(() => {
        scrollChatTo(undefined, true, "last_message_failed");
      }, 300);
    }
    chatController.setLoading(false);
  }
}
