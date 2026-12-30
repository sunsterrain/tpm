import { MessageBlock } from "./MessageBlock.tsx";
import { MessageText, type MessageTextFormat } from "./MessageText.tsx";
import { getMessageText } from "../messageText.ts";
import { ThinkingBlockView } from "./ThinkingBlockView.tsx";
import { WebsearchCallsBlockView } from "./WebsearchCallsBlockView.tsx";
import { ResponseCitations } from "./ResponseCitations.tsx";
import { WebSearchSources } from "./WebSearchSources.tsx";

import { GrayItalicNote } from "../../ui/GrayItalicNote.tsx";
import { joinClassNames } from "../../../../shared/utils/joinClassNames.ts";

import type { Attachment, Message } from "../../../../shared/types";
import type { ReactNode, RefObject } from "react";

interface AssistantMessageContentProps {
  message: Message;
  containerRef: RefObject<HTMLDivElement | null>;
  fontSize: string;
  rawContent: string;
  visibleContent: any[];
  rendersContent: boolean;
  rendersThinking: boolean;
  rendersProviderTools: boolean;
  showThinkingBlock?: boolean;
  showActions: boolean;
  textFormat: MessageTextFormat;
  fileAttachments: Attachment[];
  toolResponse: ReactNode;
  toolUse: ReactNode;
  speechPlayer: ReactNode;
  webSearchSources: any[];
  onWebSearchSourcesClick?: (value: { sources: any[] }) => void;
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
  textFormat,
  fileAttachments,
  toolResponse,
  toolUse,
  speechPlayer,
  webSearchSources,
  onWebSearchSourcesClick,
}: AssistantMessageContentProps) {
  return (
    <div
      ref={containerRef}
      data-element-id="ai-response"
      data-message-uuid={message.uuid}
      dir="auto"
      className={`prose dark:prose-invert break-words max-w-full ${joinClassNames(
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
      )}`}
    >
      {rendersThinking && message.reasoning_content && showThinkingBlock ? (
        <ThinkingBlockView
          durationSeconds={Math.round(
            (message._reasoning_finish - message._reasoning_start) / 1000,
          )}
        >
          <MessageText text={getMessageText(message.reasoning_content)} {...textFormat} />
        </ThinkingBlockView>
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
              visibleContent.map((block, index) => (
                <MessageBlock
                  key={index}
                  block={block}
                  message={message}
                  textFormat={textFormat}
                  webSearchSources={webSearchSources}
                  fileAttachments={fileAttachments}
                  showThinkingBlock={showThinkingBlock}
                />
              ))
            ) : rendersContent ? (
              <MessageText text={rawContent} {...textFormat} />
            ) : null
          ) : message.function_call || message.tool_calls ? null : (
            <GrayItalicNote> </GrayItalicNote>
          )}
          <div
            className="flex flex-col items-start justify-center gap-4 empty:min-h-0 min-h-8"
            data-element-id="additional-actions-of-response-container"
          >
            {toolUse}
            {speechPlayer}
          </div>
        </>
      )}
      {rendersContent && message.citations?.length ? (
        <div data-element-id="citations-block" className="mt-2">
          <ResponseCitations citations={message.citations} />
        </div>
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
    </div>
  );
}
