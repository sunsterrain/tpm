import { useMemo } from "react";
import "../ChatPage.jsx";
import { hasTextContent, getToolCalls } from "../MessageContent.jsx";
import { ChatAvatarContainer } from "./ChatAvatarContainer.jsx";
import { AssistantTypingIndicator } from "./AssistantTypingIndicator.jsx";
import { Stack } from "../components/ui/Stack.jsx";
export function ResponseDeltaMessageView({
  response,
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
    () => (response.messages || []).filter(Boolean),
    [response.messages],
  );
  const options = {
    role: "assistant",
    model: response.model,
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
          renderAvatar(avatarCharacter || options)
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
            message: streaming ? options : message,
            renderOnly,
            indexInGroup: index,
            responseID: response.id,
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
