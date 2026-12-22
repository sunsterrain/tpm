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
  showAvatar = !1,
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
      0 === getToolCalls(deltaMessage).length;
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
          <LoadingIsAssistantTypingView loading={!0} isAssistantTyping={!0} />
        </Stack>
      ) : null}
    </ReactJsxRuntime.Fragment>
  );
}
