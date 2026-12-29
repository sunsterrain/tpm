import { Box } from "../../../../shared/ui/Box.tsx";
import { ThinkingBlockView } from "./ThinkingBlockView.tsx";
import { WebsearchCallsBlockView } from "./WebsearchCallsBlockView.tsx";
import { ResponseCitations } from "./ResponseCitations.tsx";
import { WebSearchSources } from "./WebSearchSources.tsx";
import { Stack } from "../../../../shared/ui/Stack.tsx";
import { GrayItalicNote } from "../../ui/GrayItalicNote.tsx";
import { joinClassNames } from "../../../../shared/utils/joinClassNames.ts";
import { ResponseActionsColumn } from "./ResponseBlockElements.tsx";
import type { Attachment, Message } from "../../../../shared/types";
import type { ReactNode, RefObject } from "react";

interface AssistantMessageContentProps {
  message: Message;
  containerRef: RefObject<HTMLDivElement | null>;
  fontSize: number;
  rawContent: string;
  visibleContent: any[];
  rendersContent: boolean;
  rendersThinking: boolean;
  rendersProviderTools: boolean;
  showThinkingBlock: boolean;
  showActions: boolean;
  renderTextContent: (
    blockText: string,
    blockKey?: string | number | bigint | symbol | undefined,
  ) => ReactNode;
  renderBlock: (block: Attachment, fallbackKey: number, array: any[]) => ReactNode;
  toolResponse: ReactNode;
  toolUse: ReactNode;
  speechPlayer: ReactNode;
  webSearchSources: any[];
  onWebSearchSourcesClick: (value: { sources: any[] }) => void;
}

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
}: AssistantMessageContentProps) {
  return (
    <Box
      ref={containerRef}
      data-element-id="ai-response"
      data-message-uuid={message.uuid}
      dir="auto"
      prose="full"
      breakWords
      maxWidth="full"
      className={joinClassNames(
        "unicode-plaintext",
        (
          {
            small: "prose-sm",
            medium: "prose-base leading-6",
            large: "prose-lg",
            extra: "prose-xl",
            "2extra": "prose-2xl",
          } as Record<string, any>
        )[fontSize] || "",
      )}
    >
      {rendersThinking && message.reasoning_content && showThinkingBlock ? (
        <ThinkingBlockView
          durationSeconds={Math.round(
            (message._reasoning_finish - message._reasoning_start) / 1000,
          )}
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
          <ResponseActionsColumn data-element-id="additional-actions-of-response-container">
            {toolUse}
            {speechPlayer}
          </ResponseActionsColumn>
        </>
      )}
      {rendersContent && message.citations?.length ? (
        <Stack data-element-id="citations-block" mt="2">
          <ResponseCitations citations={message.citations} />
        </Stack>
      ) : null}
      {rendersContent && webSearchSources.length && showActions ? (
        <WebSearchSources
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
    </Box>
  );
}
