import { buildFinalizeMessages } from "../../generation/buildFinalizeMessages.js";

export function regenerateResponseReply(
  { persistMessages, generateMultiResponse, chatController, messages, trimmed },
  { messageUUID, responseID, responseMessageUUID },
) {
  const found = messages
    .find((message) => message.uuid === messageUUID)
    ?.responses.find((response) => response.id === responseID);
  if (!found) return;
  const index = (found.messages || []).findIndex(
    (message) => message.uuid === responseMessageUUID,
  );
  if (index === -1) return;
  chatController.setLoading(true);
  const mapped = messages.map((message) =>
    message.uuid === messageUUID
      ? {
          ...message,
          responses: message.responses?.map((response) => {
            if (response.id === responseID) {
              const sliced = (response.messages || []).slice(0, index + 1);
              for (
                ;
                sliced.length > 0 && sliced[sliced.length - 1].role !== "user";

              )
                sliced.pop();
              return {
                ...response,
                messages: sliced,
                error: null,
              };
            }
            return response;
          }),
        }
      : message,
  );
  persistMessages(mapped);
  const messages2 =
    mapped
      .find((item) => item.uuid === messageUUID)
      ?.responses.find((response) => response.id === responseID)?.messages ||
    [];
  const historyMessages =
    found.combined && !messages2.some((message) => message.role === "user")
      ? buildFinalizeMessages({
          messages: mapped,
          messageUUID,
          finalizePrompt: found.finalizePrompt?.trim() || trimmed,
        })
      : [];
  if (!historyMessages.length) {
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
  }
  generateMultiResponse({
    response: found,
    messageUUID,
    historyMessages,
  });
  return found;
}
