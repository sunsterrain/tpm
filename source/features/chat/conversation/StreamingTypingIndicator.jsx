import { hasTextContent } from "./MessageContent.jsx";
import { AssistantTypingIndicator } from "./AssistantTypingIndicator.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";

/** Whether the answer coming in is plain text and not a plugin call. */
export const isWritingText = (streamingDelta) =>
  hasTextContent(streamingDelta) &&
  !(streamingDelta?.tool_calls?.length || streamingDelta?.function_call);

/** The typing dots under an answer that is still coming in. */
export function StreamingTypingIndicator({ loading, assistantTitle, contentWidth }) {
  return (
    <Stack
      mx="auto"
      mt="4"
      style={{
        maxWidth: contentWidth,
      }}
    >
      <AssistantTypingIndicator
        loading={loading}
        isAssistantTyping={true}
        assistantTitle={assistantTitle}
      />
    </Stack>
  );
}
