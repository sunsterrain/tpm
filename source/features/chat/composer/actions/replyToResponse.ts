import type { ChatController } from "../../generation/ChatController.ts";
import type { ModelBranch } from "../../../../shared/types";
import type { Agent, Message, ModelParameters, Plugin } from "../../../../shared/types";
import { v4 as uuidv4 } from "uuid";
import { pickOutputSettings } from "../../generation/prompts.ts";
import type { Folder } from "../../../../shared/types";

export function replyToResponse(
  {
    persistMessages,
    createResponseGenerator,
    getActiveModelParameters,
    getErrorMessage,
    chatController,
    chatID,
    currentFolder,
    enhancedRendering,
    fallbackCharacter,
    pluginsInUse,
    messages,
    currentUserProfile,
    activeMemorySettings,
    activeModelParameters,
  }: {
    persistMessages: (...args: any[]) => any;
    createResponseGenerator: (...args: any[]) => any;
    getActiveModelParameters: (...args: any[]) => any;
    getErrorMessage: (error: any) => string;
    chatController: ChatController;
    chatID: string;
    currentFolder: Folder;
    enhancedRendering: boolean;
    fallbackCharacter: Agent;
    pluginsInUse: Plugin[];
    messages: Message[];
    currentUserProfile: any;
    activeMemorySettings: any;
    activeModelParameters: ModelParameters;
  },
  {
    messageUUID,
    responseID,
    replyContent,
  }: { messageUUID: string; responseID: string; replyContent: any },
) {
  const items =
    typeof replyContent == "string"
      ? [
          {
            type: "text",
            text: replyContent,
          },
        ]
      : Array.isArray(replyContent)
        ? replyContent
        : null;
  if (!items) return;
  const matchingResponse = messages
    .find((message: Message) => message.uuid === messageUUID)
    ?.responses!.find((response) => response.id === responseID);
  if (!matchingResponse) return;
  chatController.setLoading(true);
  const updatedMessages = messages.map((message: Message) =>
    message.uuid === messageUUID
      ? {
          ...message,
          responses: message.responses?.map((response) =>
            response.id === responseID
              ? {
                  ...response,
                  messages: [
                    ...(response.messages || []),
                    {
                      role: "user",
                      content: items,
                      uuid: uuidv4(),
                      createdAt: new Date(),
                      outputSettings: pickOutputSettings(activeModelParameters) || {},
                    },
                  ],
                }
              : response,
          ),
        }
      : message,
  );
  persistMessages(updatedMessages);
  const replyModelParameters = getActiveModelParameters({
    modelID: matchingResponse.model,
  });
  const responseGenerator = createResponseGenerator({
    metadata: {
      type: "GEN_MULTI_RESPONSE",
      responseID,
      messageUUID,
    },
    customSystemPrompt: replyModelParameters.systemMessage,
  });
  chatController.setMultiResponseGenerator({
    generator: responseGenerator,
    responseID,
    messageUUID,
    getErrorMessage,
  });
  const historyMessages = [];
  for (const item of updatedMessages) {
    if (item.uuid === messageUUID) {
      historyMessages.push(
        ...(item.responses?.find((response) => response.id === responseID)?.messages || []),
      );
      break;
    }
    historyMessages.push(item);
  }
  responseGenerator.run({
    model: matchingResponse.model,
    agentID: fallbackCharacter?.id,
    pluginUUIDs: pluginsInUse.map((item) => item.uuid),
    generationParams: replyModelParameters,
    historyMessages,
    contextVariables: {
      chatID,
    },
    project: currentFolder,
    userProfile: currentUserProfile,
    memorySettings: activeMemorySettings,
    enableEnhancedRendering: enhancedRendering,
  });
  return matchingResponse;
}
