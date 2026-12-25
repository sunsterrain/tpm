import { ThinkingBlockView } from "./ThinkingBlockView.jsx";
import { WebsearchCallsBlockView } from "./WebsearchCallsBlockView.jsx";
import { ResponseCitationsToggleButton } from "./ResponseCitationsToggleButton.jsx";
import { WebsearchSourcesButton } from "./WebsearchSourcesButton.jsx";
import { Stack } from "../../../../shared/ui/Stack.jsx";
import { GrayItalicNote } from "../../ui/GrayItalicNote.jsx";
import { joinClassNames } from "../../../../shared/utils/joinClassNames.js";
import { AdditionalActionsOfResponseContainerColumn } from "./ResponseBlockElements.jsx";

/** The formatted reply: thinking, provider tools, text, tools used, citations and sources. */
export function AssistantMessageContent({
  message,
  containerRef,
  fontSize,
  rawContent,
  visibleContent,
  rendersContent,
  rendersThinking,
  rendersProviderTools,
  showThinkingBlock,
  showActions,
  renderTextContent,
  renderBlock,
  toolResponse,
  toolUse,
  speechPlayer,
  webSearchSources,
  onWebSearchSourcesClick,
}) {
  return (
    <div
      ref={containerRef}
      data-element-id="ai-response"
      data-message-uuid={message.uuid}
      dir="auto"
      className={joinClassNames(
        "prose max-w-full dark:prose-invert break-words unicode-plaintext",
        {
          small: "prose-sm",
          medium: "prose-base leading-6",
          large: "prose-lg",
          extra: "prose-xl",
          "2extra": "prose-2xl",
        }[fontSize] || "",
      )}
    >
      {rendersThinking && message.reasoning_content && showThinkingBlock ? (
        <ThinkingBlockView
          durationSeconds={Math.round((message._reasoning_finish - message._reasoning_start) / 1e3)}
          renderTextContent={renderTextContent}
          content={message.reasoning_content}
        />
      ) : null}
      {message.type === "tool-response" ? (
        toolResponse
      ) : (
        <>
          {rendersProviderTools && message.webSearch?.calls?.length ? (
            <WebsearchCallsBlockView calls={message.webSearch.calls} />
          ) : null}
          {message.content && (rendersContent || rendersThinking || rendersProviderTools) ? (
            Array.isArray(message.content) ? (
              visibleContent.map(renderBlock)
            ) : rendersContent ? (
              renderTextContent(rawContent)
            ) : null
          ) : message.function_call || message.tool_calls ? null : (
            <GrayItalicNote> </GrayItalicNote>
          )}
          <AdditionalActionsOfResponseContainerColumn data-element-id="additional-actions-of-response-container">
            {toolUse}
            {speechPlayer}
          </AdditionalActionsOfResponseContainerColumn>
        </>
      )}
      {rendersContent && message.citations?.length ? (
        <Stack data-element-id="citations-block" mt="2">
          <ResponseCitationsToggleButton citations={message.citations} />
        </Stack>
      ) : null}
      {rendersContent && webSearchSources.length && showActions ? (
        <WebsearchSourcesButton
          sources={webSearchSources}
          onClick={() =>
            onWebSearchSourcesClick
              ? onWebSearchSourcesClick({
                  sources: webSearchSources,
                })
              : null
          }
        />
      ) : null}
    </div>
  );
}
