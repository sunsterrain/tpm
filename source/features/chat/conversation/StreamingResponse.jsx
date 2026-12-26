import { useMemo } from "react";
import { hasTextContent, getToolCalls } from "./MessageContent.jsx";
import { ChatAvatarContainer } from "./ChatAvatarContainer.jsx";
import { AssistantTypingIndicator } from "./AssistantTypingIndicator.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";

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
}) {
  const messages = useMemo(
    () => (activeResponse.messages || []).filter(Boolean),
    [activeResponse.messages],
  );
  const streamingMessage = {
    role: "assistant",
    model: activeResponse.model,
    ...deltaMessage,
  };
  const hasTextContentResult =
    loading &&
    hasTextContent(deltaMessage) &&
    getToolCalls(deltaMessage).length === 0;
  return (
    <>
      <ChatAvatarContainer
        messages={messages}
        loading={loading}
        deltaMessage={deltaMessage}
        renderAvatar={(avatarCharacter) =>
          renderAvatar(avatarCharacter || streamingMessage)
        }
        showAvatar={showAvatar}
        showThinkingBlock={showThinkingBlock}
        contentWidth={contentWidth}
        lookupPluginByCallParam={lookupPluginByCallParam}
        renderMessage={({
          message,
          index,
          renderOnly,
          streaming,
          suppressAvatar,
        }) =>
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
