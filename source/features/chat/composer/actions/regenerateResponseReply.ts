import type { ChatController } from "../../generation/ChatController.ts";
import type { ModelBranch } from "../../../../shared/types";
import type { Message } from "../../../../shared/types";
import { buildFinalizeMessages } from "../../generation/buildFinalizeMessages.ts";

export function regenerateResponseReply(
  {
    persistMessages,
    generateMultiResponse,
    chatController,
    messages,
    finalizeResponsePrompt,
  }: {
    persistMessages: (nextMessages: Message[]) => void;
    generateMultiResponse: (value: Record<string, any>) => void;
    chatController: ChatController;
    messages: Message[];
    finalizeResponsePrompt: any;
  },
  {
    messageUUID,
    responseID,
    responseMessageUUID,
  }: { messageUUID: string; responseID: string; responseMessageUUID: string },
) {
  const matchingResponse = messages
    .find((message: Message) => message.uuid === messageUUID)
    ?.responses!.find((response: ModelBranch) => response.id === responseID);
  if (!matchingResponse) return;
  const messageIndex = (matchingResponse.messages || []).findIndex(
    (message: Message) => message.uuid === responseMessageUUID,
  );
  if (messageIndex === -1) return;
  chatController.setLoading(true);
  const updatedMessages = messages.map((message: Message) =>
    message.uuid === messageUUID
      ? {
          ...message,
          responses: message.responses?.map((response: ModelBranch) => {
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
      ?.responses!.find((response: ModelBranch) => response.id === responseID)?.messages || [];
  const historyMessages =
    matchingResponse.combined && !responseThread.some((message: Message) => message.role === "user")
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
          ...(item.responses?.find((response: ModelBranch) => response.id === responseID)
            ?.messages || []),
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
