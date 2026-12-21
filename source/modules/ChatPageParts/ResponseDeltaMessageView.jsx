import * as React from "react";
import "../ChatPage.jsx";
import { hasTextContent, getToolCalls } from "../MessageContent.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { ChatAvatarContainerView } from "./ChatAvatarContainerView.jsx";
import { LoadingIsAssistantTypingView } from "./LoadingIsAssistantTypingView.jsx";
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
  let d = React.useMemo(
      () => (response.messages || []).filter(Boolean),
      [response.messages],
    ),
    c = {
      role: "assistant",
      model: response.model,
      ...deltaMessage,
    },
    u =
      loading &&
      hasTextContent(deltaMessage) &&
      0 === getToolCalls(deltaMessage).length;
  return (
    <ReactJsxRuntime.Fragment>
      <ChatAvatarContainerView
        messages={d}
        loading={loading}
        deltaMessage={deltaMessage}
        renderAvatar={(e) => renderAvatar(e || c)}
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
            message: streaming ? c : message,
            renderOnly,
            indexInGroup: index,
            responseID: response.id,
            showAvatar,
            isStreaming: streaming,
            suppressAvatar,
          })
        }
      />
      {u ? (
        <div
          className="mx-auto mt-4"
          style={{
            maxWidth: contentWidth,
          }}
        >
          <LoadingIsAssistantTypingView loading={!0} isAssistantTyping={!0} />
        </div>
      ) : null}
    </ReactJsxRuntime.Fragment>
  );
}
