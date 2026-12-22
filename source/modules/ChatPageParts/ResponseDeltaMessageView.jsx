import * as React from "react";
import "../ChatPage.jsx";
import { hasTextContent, getToolCalls } from "../MessageContent.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { ChatAvatarContainerView } from "./ChatAvatarContainerView.jsx";
import { LoadingIsAssistantTypingView } from "./LoadingIsAssistantTypingView.jsx";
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
  let messages = React.useMemo(
      () => (response.messages || []).filter(Boolean),
      [response.messages],
    ),
    options = {
      role: "assistant",
      model: response.model,
      ...deltaMessage,
    },
    hasTextContentResult =
      loading &&
      hasTextContent(deltaMessage) &&
      getToolCalls(deltaMessage).length === 0;
  return (
    <ReactJsxRuntime.Fragment>
      <ChatAvatarContainerView
        messages={messages}
        loading={loading}
        deltaMessage={deltaMessage}
        renderAvatar={(value) => renderAvatar(value || options)}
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
          <LoadingIsAssistantTypingView
            loading={true}
            isAssistantTyping={true}
          />
        </Stack>
      ) : null}
    </ReactJsxRuntime.Fragment>
  );
}
