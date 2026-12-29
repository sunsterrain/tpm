import type { Message } from "../../../shared/types";
import {
  buildAnthropicWebSearchCalls,
  mergeTextContentsWithCitations,
  transformAnthropicCodeExecution,
} from "./ClaudeRequestAdapter.ts";
import { applyClaudeStreamEvent } from "./ClaudeMessageConversion.ts";

/** What the chat shows while the answer comes in: text with citations, web searches and unfinished tool calls. */
function getDisplayedChunk(message: Message) {
  const anthropicWebSearchCalls = buildAnthropicWebSearchCalls(message?.content);
  const mergedTextContents = mergeTextContentsWithCitations(
    transformAnthropicCodeExecution(message?.content),
  );
  const filteredContent = Array.isArray(message?.content)
    ? message.content.filter((item) => item.type === "tool_use")
    : [];
  return {
    ...message,
    ...(mergedTextContents
      ? {
          content: mergedTextContents,
        }
      : {}),
    ...(anthropicWebSearchCalls
      ? {
          webSearch: anthropicWebSearchCalls,
        }
      : {}),
    ...(filteredContent.length
      ? {
          tool_calls: filteredContent.map((item, index: number) => ({
            index,
            id: item.id,
            type: "function",
            function: {
              name: item.name,
              arguments:
                typeof item.input_json_string == "string"
                  ? item.input_json_string
                  : JSON.stringify(item.input ?? {}),
            },
            ...(typeof item.input_json_string == "string"
              ? {
                  incomplete: true,
                }
              : {}),
          })),
        }
      : {}),
  };
}

/**
 * Reads Claude's streamed answer into one message. `quiet` is for answers that
 * are only streamed because they are long: nothing is reported while reading,
 * and an error is returned instead of passed on.
 */
export async function readClaudeStream({
  response,
  quiet,
  onStreamStarted,
  onStreamTextChunk,
  onStreamError,
}: {
  response: Response;
  quiet: boolean;
  onStreamStarted: (...args: any[]) => any;
  onStreamTextChunk: (payload: Record<string, any>) => void;
  onStreamError: (payload: Record<string, any>) => void;
}) {
  let isAborted = false;
  const reader = response.body!.pipeThrough(new TextDecoderStream()).getReader();
  const streamedMessage = {
    content: "",
  };
  if (!quiet) {
    onStreamStarted();
  }
  let error = null;
  const handleStreamError = (streamError: any[]) => {
    if (quiet) {
      error ||= streamError;
      return;
    }
    onStreamError(streamError);
  };
  const handleStreamTextChunk = (message: Message) => {
    if (quiet) return;
    onStreamTextChunk(getDisplayedChunk(message));
  };
  try {
    let eventType = "";
    let json = "";
    let isDone = false;
    for (;;) {
      const { value: chunk, done } = await reader.read();
      if (done || isDone) break;
      for (const item of chunk) {
        json += item;
        if (item === ":" && json === "data:") {
          json = "";
        }
        if (item === "\n" && json) {
          if (json.trim() === "[DONE]") {
            isDone = true;
            break;
          }
          if (json.startsWith("event:")) {
            eventType = json.replace("event:", "").trim();
            json = "";
            continue;
          }
          applyClaudeStreamEvent(
            eventType,
            streamedMessage,
            json,
            handleStreamTextChunk,
            handleStreamError,
          );
          eventType = "";
          json = "";
        }
      }
    }
  } catch (error: any) {
    if (error.name === "AbortError") {
      reader.releaseLock();
      isAborted = true;
    } else handleStreamError(error);
  }
  return { streamedMessage, isAborted, error };
}
