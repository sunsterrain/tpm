import type { Message } from "../../../shared/types";
import { combineParallelResponses } from "../conversation/messageText.ts";
import { FINALIZE_RESPONSES_PROMPT } from "../../../shared/constants/ApplicationConstants.ts";

export function buildFinalizeMessages({
  messages,
  messageUUID,
  finalizePrompt,
}: {
  messages: Message[];
  messageUUID: string;
  finalizePrompt: any;
}) {
  return [
    ...messages.map((message: Message) =>
      message.type === "tm_multi_responses" && message.uuid === messageUUID
        ? combineParallelResponses(message)
        : message,
    ),
    {
      role: "user",
      content: finalizePrompt?.trim() || FINALIZE_RESPONSES_PROMPT,
    },
  ];
}
