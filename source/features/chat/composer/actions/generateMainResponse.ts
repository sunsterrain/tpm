import type { ChatController } from "../../generation/ChatController.ts";
import type { Dispatch } from "react";
import type { MemorySettings } from "../../../../shared/types";
import type { I18n } from "@lingui/core";
import type { Agent, Message, Model, ModelParameters, Plugin } from "../../../../shared/types";
import { networkTroubleMessage } from "../../../../shared/constants/errorMessages.ts";
import { i18n as CoreI18n } from "@lingui/core";
import { captureException } from "@sentry/browser";
import type { Folder } from "../../../../shared/types";

export async function generateMainResponse(
  {
    scrollChatTo,
    createResponseGenerator,
    subscribeToGenerator,
    clearErrors,
    chatController,
    chatID,
    currentFolder,
    enableBackgroundMode,
    enableKB,
    enhancedRendering,
    fallbackCharacter,
    i18n,
    inputQueue,
    canUseOwnKeys,
    pluginsInUse,
    modelInfo,
    queueDelaySeconds,
    setPluginNeedingSignIn,
    setAgentErrorText,
    activeThinkingOptions,
    currentUserProfile,
    activeMemorySettings,
    activeModelParameters,
  }: {
    scrollChatTo: (...args: any[]) => any;
    createResponseGenerator: (...args: any[]) => any;
    subscribeToGenerator: (responseGenerator: any, value: { currentMessageCount: number }) => void;
    clearErrors: () => void;
    chatController: ChatController;
    chatID: string;
    currentFolder: Folder;
    enableBackgroundMode: boolean;
    enableKB: boolean;
    enhancedRendering: boolean;
    fallbackCharacter: Agent;
    i18n: I18n;
    inputQueue: any[];
    canUseOwnKeys: boolean;
    pluginsInUse: (Plugin | undefined)[];
    modelInfo: Model;
    queueDelaySeconds: number;
    setPluginNeedingSignIn: Dispatch<any>;
    setAgentErrorText: (value: string) => void;
    activeThinkingOptions: Record<string, any>;
    currentUserProfile: any;
    activeMemorySettings: MemorySettings | null;
    activeModelParameters: ModelParameters;
  },
  historyMessages: Message[],
  { queuedMessages = [] }: { queuedMessages?: Message[] } = {},
) {
  try {
    clearErrors();
    chatController.setLoading(true);
    setPluginNeedingSignIn(null);
    const responseGenerator = createResponseGenerator({
      metadata: {
        type: "GEN_MAIN_CHAT",
      },
    });
    chatController.setMainChatGenerator(responseGenerator);
    subscribeToGenerator(responseGenerator, {
      currentMessageCount: historyMessages.length,
    });
    responseGenerator.run({
      model: modelInfo.id,
      agentID: fallbackCharacter?.id,
      pluginUUIDs: pluginsInUse.map((item: any) => item.uuid),
      generationParams: activeModelParameters,
      historyMessages,
      contextVariables: {
        chatID,
      },
      project: currentFolder,
      userProfile: currentUserProfile,
      thinkingOptions: activeThinkingOptions,
      runInBackground: enableBackgroundMode,
      queuedMessages: [...(inputQueue || []), ...(queuedMessages || [])],
      queueDelaySeconds,
      enableKnowledgeBase: canUseOwnKeys && enableKB,
      memorySettings: activeMemorySettings,
      enableEnhancedRendering: enhancedRendering,
    });
  } catch (error: any) {
    if (!(error.message === "The user aborted a request.")) {
      if (window.navigator.onLine) {
        console.error(error);
        setAgentErrorText(
          i18n._(networkTroubleMessage) +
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
        setAgentErrorText(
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
