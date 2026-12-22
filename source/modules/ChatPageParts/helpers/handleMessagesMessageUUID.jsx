import { ChatUtilitiesView3 } from "../../ChatUtilities.jsx";
import { FINALIZE_RESPONSES_PROMPT } from "../../state/ApplicationConstants.jsx";
export function handleMessagesMessageUUID({
  messages,
  messageUUID,
  finalizePrompt,
}) {
  return [
    ...messages.map((message) =>
      message.type === "tm_multi_responses" && message.uuid === messageUUID
        ? ChatUtilitiesView3(message)
        : message,
    ),
    {
      role: "user",
      content: finalizePrompt?.trim() || FINALIZE_RESPONSES_PROMPT,
    },
  ];
}
