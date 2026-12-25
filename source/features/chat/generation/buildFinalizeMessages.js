import { combineParallelResponses } from "../conversation/messageText.js";
import { FINALIZE_RESPONSES_PROMPT } from "../../../shared/constants/ApplicationConstants.js";

export function buildFinalizeMessages({
  messages,
  messageUUID,
  finalizePrompt,
}) {
  return [
    ...messages.map((message) =>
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
