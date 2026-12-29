import { useMemo } from "react";
import { hasTextContent, getToolCalls } from "./MessageContent.tsx";
import { ChatAvatarContainer } from "./ChatAvatarContainer.tsx";
import { AssistantTypingIndicator } from "./AssistantTypingIndicator.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import type { Message, ModelBranch } from "../../../shared/types";

interface StreamingResponseProps {
  activeResponse: ModelBranch;
  deltaMessage: Message;
  loading: boolean;
  renderMessage: any;
  renderAvatar: any;
  lookupPluginByCallParam: (call: { function: { name: string; arguments: string } }) => void;
  showAvatar?: boolean;
  showThinkingBlock: boolean;
  contentWidth?: string | number;
}

interface LocalInput {
  message: Message;
  index: number;
  renderOnly: boolean | null | undefined;
  streaming: any;
  suppressAvatar: boolean | null | undefined;
}

export function StreamingResponse({
  activeResponse,
  deltaMessage,
  loading,
  renderMessage,
  renderAvatar,
  lookupPluginByCallParam,
  showAvatar = false,
  showThinkingBlock,
  contentWidth,
}: StreamingResponseProps) {
  const messages = useMemo(
    () => (activeResponse.messages || []).filter(Boolean),
    [activeResponse.messages],
  );
  const streamingMessage: Record<string, any> = {
    role: "assistant",
    model: activeResponse.model,
    ...(deltaMessage as any),
  };
  const hasTextContentResult =
    loading && hasTextContent(deltaMessage) && getToolCalls(deltaMessage).length === 0;
  return (
    <>
      <ChatAvatarContainer
        messages={messages}
        loading={loading}
        deltaMessage={deltaMessage}
        renderAvatar={(avatarCharacter) => renderAvatar(avatarCharacter || streamingMessage)}
        showAvatar={showAvatar}
        showThinkingBlock={showThinkingBlock}
        contentWidth={contentWidth}
        lookupPluginByCallParam={lookupPluginByCallParam}
        renderMessage={({ message, index, renderOnly, streaming, suppressAvatar }: LocalInput) =>
          renderMessage({
            message: streaming ? streamingMessage : message,
            renderOnly,
            indexInGroup: index,
            responseID: activeResponse.id,
            showAvatar,
            isStreaming: streaming,
            suppressAvatar,
          })
        }
      />
      {hasTextContentResult ? (
        <Stack
          mx="auto"
          mt="4"
          style={{
            maxWidth: contentWidth,
          }}
        >
          <AssistantTypingIndicator loading={true} isAssistantTyping={true} />
        </Stack>
      ) : null}
    </>
  );
}
