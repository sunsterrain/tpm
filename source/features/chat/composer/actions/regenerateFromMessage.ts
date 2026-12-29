import type { ModelBranch } from "../../../../shared/types";
import type { Message, ModelParameters } from "../../../../shared/types";
import { toast } from "react-hot-toast";
import { i18n } from "@lingui/core";
import { pickOutputSettings } from "../../generation/prompts.ts";

export function regenerateFromMessage(
  {
    persistMessages,
    requestMultiResponses,
    getMainResponse,
    loading,
    isMultiModel,
    messages,
    activeModelParameters,
  }: {
    persistMessages: (nextMessages: any) => void;
    requestMultiResponses: (...args: any[]) => any;
    getMainResponse: (...args: any[]) => any;
    loading: boolean;
    isMultiModel: boolean;
    messages: Message[];
    activeModelParameters: ModelParameters;
  },
  { index, updatedContent }: { index: number; updatedContent: any },
) {
  if (loading) {
    toast.error(
      i18n._({
        id: "wNB7kz" /* Please wait for the current message to finish. */,
      }),
    );
    return;
  }
  const precedingMessages = messages.slice(0, index + 1);
  const slicedEntry = precedingMessages[index];
  const isToolEntry = !!(slicedEntry.role === "tool" || slicedEntry.tool_calls?.length);
  const isUser = (message: Message) =>
    !!(
      message.type === "tm_multi_responses" &&
      message.responses!.some((response: ModelBranch) =>
        response.messages.find((message: Message) => message.role === "user"),
      )
    ) ||
    (isToolEntry ? message.role === "user" || message.role === "tool" : message.role === "user");
  while (precedingMessages.length > 0) {
    if (!isUser(precedingMessages[precedingMessages.length - 1])) {
      precedingMessages.pop();
      continue;
    }
    break;
  }
  if (precedingMessages.length === 0) {
    toast.error(
      i18n._({
        id: "b4ICwD" /* Cannot regenerate because there's no previous user message. Please send a new message inst... */,
      }),
    );
    return;
  }
  const lastIndex = precedingMessages.length - 1;
  const clonedData = structuredClone(precedingMessages.pop());
  if (clonedData!.type === "tm_multi_responses") {
    for (const response of clonedData!.responses!) {
      while (response.messages.length > 0) {
        if (!isUser(response.messages[response.messages.length - 1])) {
          response.messages.pop();
          continue;
        }
        break;
      }
    }
  }
  if (
    clonedData!.role !== "user" &&
    clonedData!.role !== "tool" &&
    clonedData!.type !== "tm_multi_responses"
  ) {
    toast.error(
      i18n._({
        id: "pYWUg-" /* Cannot regenerate this message. Please send a new message instead. */,
      }),
    );
    return;
  }
  const followingMessages = messages.slice(lastIndex + 1);
  const nextMessages = [
    ...precedingMessages,
    {
      ...clonedData,
      updatedAt: new Date(),
      ...(updatedContent
        ? {
            content: updatedContent,
          }
        : {}),
      ...(updatedContent && clonedData!.role === "user"
        ? {
            outputSettings: pickOutputSettings(activeModelParameters) || {},
          }
        : {}),
      ...(followingMessages.length
        ? {
            createdAt: new Date(),
            threads: [
              ...(clonedData!.threads || []),
              {
                messages: followingMessages,
                createdAt: clonedData!.createdAt,
                userMessageContent: clonedData!.content,
                userMessageOutputSettings: clonedData!.outputSettings ?? null,
              },
            ].sort(
              (left: any, right: any) =>
                Number(new Date(left.createdAt)) - Number(new Date(right.createdAt)),
            ),
          }
        : {}),
    },
  ];
  persistMessages(nextMessages);
  if (isMultiModel) {
    requestMultiResponses(nextMessages);
  } else {
    getMainResponse(nextMessages);
  }
}
