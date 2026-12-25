import { v4 as uuidv4 } from "uuid";
import { pickOutputSettings } from "../../generation/prompts.js";

export function replyToResponse(
  {
    persistMessages,
    createResponseGenerator,
    readActiveModelParameters,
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
  },
  { messageUUID, responseID, replyContent },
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
  const found = messages
    .find((message) => message.uuid === messageUUID)
    ?.responses.find((response) => response.id === responseID);
  if (!found) return;
  chatController.setLoading(true);
  const mapped = messages.map((message) =>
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
                      outputSettings:
                        pickOutputSettings(activeModelParameters) || {},
                    },
                  ],
                }
              : response,
          ),
        }
      : message,
  );
  persistMessages(mapped);
  const callback24Result = readActiveModelParameters({
    modelID: found.model,
  });
  const responseGenerator = createResponseGenerator({
    metadata: {
      type: "GEN_MULTI_RESPONSE",
      responseID,
      messageUUID,
    },
    customSystemPrompt: callback24Result.systemMessage,
  });
  chatController.setMultiResponseGenerator({
    generator: responseGenerator,
    responseID,
    messageUUID,
    getErrorMessage,
  });
  const historyMessages = [];
  for (const item of mapped) {
    if (item.uuid === messageUUID) {
      historyMessages.push(
        ...(item.responses?.find((response) => response.id === responseID)
          ?.messages || []),
      );
      break;
    }
    historyMessages.push(item);
  }
  responseGenerator.run({
    model: found.model,
    agentID: fallbackCharacter?.id,
    pluginUUIDs: pluginsInUse.map((item) => item.uuid),
    generationParams: callback24Result,
    historyMessages,
    contextVariables: {
      chatID,
    },
    project: currentFolder,
    userProfile: currentUserProfile,
    memorySettings: activeMemorySettings,
    enableEnhancedRendering: enhancedRendering,
  });
  return found;
}
