import { buildFinalizeMessages } from "../../generation/buildFinalizeMessages.js";

export function regenerateResponseReply(
  { persistMessages, generateMultiResponse, chatController, messages, finalizeResponsePrompt },
  { messageUUID, responseID, responseMessageUUID },
) {
  const matchingResponse = messages
    .find((message) => message.uuid === messageUUID)
    ?.responses.find((response) => response.id === responseID);
  if (!matchingResponse) return;
  const messageIndex = (matchingResponse.messages || []).findIndex(
    (message) => message.uuid === responseMessageUUID,
  );
  if (messageIndex === -1) return;
  chatController.setLoading(true);
  const updatedMessages = messages.map((message) =>
    message.uuid === messageUUID
      ? {
          ...message,
          responses: message.responses?.map((response) => {
            if (response.id === responseID) {
              const keptMessages = (response.messages || []).slice(0, messageIndex + 1);
              while (
                keptMessages.length > 0 &&
                keptMessages[keptMessages.length - 1].role !== "user"
              )
                keptMessages.pop();
              return {
                ...response,
                messages: keptMessages,
                error: null,
              };
            }
            return response;
          }),
        }
      : message,
  );
  persistMessages(updatedMessages);
  const responseThread =
    updatedMessages
      .find((item) => item.uuid === messageUUID)
      ?.responses.find((response) => response.id === responseID)?.messages || [];
  const historyMessages =
    matchingResponse.combined && !responseThread.some((message) => message.role === "user")
      ? buildFinalizeMessages({
          messages: updatedMessages,
          messageUUID,
          finalizePrompt: matchingResponse.finalizePrompt?.trim() || finalizeResponsePrompt,
        })
      : [];
  if (!historyMessages.length) {
    for (const item of updatedMessages) {
      if (item.uuid === messageUUID) {
        historyMessages.push(
          ...(item.responses?.find((response) => response.id === responseID)?.messages || []),
        );
        break;
      }
      historyMessages.push(item);
    }
  }
  generateMultiResponse({
    response: matchingResponse,
    messageUUID,
    historyMessages,
  });
  return matchingResponse;
}
