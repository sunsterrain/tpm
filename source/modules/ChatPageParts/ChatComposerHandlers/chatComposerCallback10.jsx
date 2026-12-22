import { uuidv4 } from "../../state/UuidUtilities.jsx";
import { pickOutputSettings } from "../../ChatUtilities.jsx";
export function chatComposerCallback10(
  {
    callback,
    callback23,
    callback24,
    callback26,
    chatController,
    chatID,
    currentFolder,
    enhancedRendering,
    fallbackCharacter,
    items5,
    messages,
    value10,
    value20,
    value26,
  },
  { messageUUID, responseID, replyContent },
) {
  let items =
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
  let found = messages
    .find((message) => message.uuid === messageUUID)
    ?.responses.find((item) => item.id === responseID);
  if (!found) return;
  chatController.setLoading(true);
  let mapped = messages.map((message) =>
    message.uuid === messageUUID
      ? {
          ...message,
          responses: message.responses?.map((response2) =>
            response2.id === responseID
              ? {
                  ...response2,
                  messages: [
                    ...(response2.messages || []),
                    {
                      role: "user",
                      content: items,
                      uuid: uuidv4(),
                      createdAt: new Date(),
                      outputSettings: pickOutputSettings(value26) || {},
                    },
                  ],
                }
              : response2,
          ),
        }
      : message,
  );
  callback(mapped);
  let callback24Result = callback24({
      modelID: found.model,
    }),
    callback23Result = callback23({
      metadata: {
        type: "GEN_MULTI_RESPONSE",
        responseID,
        messageUUID,
      },
      customSystemPrompt: callback24Result.systemMessage,
    });
  chatController.setMultiResponseGenerator({
    generator: callback23Result,
    responseID,
    messageUUID,
    getErrorMessage: callback26,
  });
  let items2 = [];
  for (let item of mapped) {
    if (item.uuid === messageUUID) {
      items2.push(
        ...(item.responses?.find((response2) => response2.id === responseID)
          ?.messages || []),
      );
      break;
    }
    items2.push(item);
  }
  callback23Result.run({
    model: found.model,
    agentID: fallbackCharacter?.id,
    pluginUUIDs: items5.map((item) => item.uuid),
    generationParams: callback24Result,
    historyMessages: items2,
    contextVariables: {
      chatID,
    },
    project: currentFolder,
    userProfile: value10,
    memorySettings: value20,
    enableEnhancedRendering: enhancedRendering,
  });
  return found;
}
