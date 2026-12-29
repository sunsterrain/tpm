import { hasTextContent } from "./MessageContent.tsx";
import { AssistantTypingIndicator } from "./AssistantTypingIndicator.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import type { Message } from "../../../shared/types";

/** Whether the answer coming in is plain text and not a plugin call. */
export const isWritingText = (streamingDelta: Message) =>
  hasTextContent(streamingDelta) &&
  !(streamingDelta?.tool_calls?.length || streamingDelta?.function_call);

interface StreamingTypingIndicatorProps {
  loading: boolean;
  assistantTitle: boolean;
  contentWidth: string | number;
}

/** The typing dots under an answer that is still coming in. */
export function StreamingTypingIndicator({
  loading,
  assistantTitle,
  contentWidth,
}: StreamingTypingIndicatorProps) {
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
