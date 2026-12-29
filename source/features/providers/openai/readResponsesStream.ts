import type { Message } from "../../../shared/types";
import { applyResponsesStreamEvent } from "./applyResponsesStreamEvent.ts";

import { estimateUsage } from "./estimateUsage.ts";
import { parseResponsesApiOutput } from "./parseResponsesApiOutput.ts";

const SSE_EVENT_REGEX = /(?:^|\r?\n)data:\s*(.*)(?:\n\n|\r\r|\r\n\r\n)/;

/** Reads a streamed answer to its end. When the user stops it, what arrived so far is kept and marked incomplete. */
export async function readResponsesStream({
  response,
  contextMessages,
  onStreamStarted,
  onStreamTextChunk,
  onStreamError,
}: {
  response: Response;
  contextMessages: Message[];
  onStreamStarted: (...args: any[]) => any;
  onStreamTextChunk: (payload: Record<string, any>) => void;
  onStreamError: (payload: Record<string, any>) => void;
}) {
  let isAborted = false;
  const reader = response
    .body!.pipeThrough(
      new TextDecoderStream("utf8", {
        fatal: true,
      }),
    )
    .getReader();
  onStreamStarted();
  let buffer: Record<string, any> = {};
  try {
    let pendingText = "";
    for (;;) {
      const { value: chunk, done } = await reader.read();
      if (done) break;
      pendingText += chunk;
      let match = pendingText.match(SSE_EVENT_REGEX);
      while (match && match[1].trim() !== "[DONE]") {
        const parsed = JSON.parse(match[1]);
        buffer = applyResponsesStreamEvent({
          data: parsed,
          buffer,
        });
        const {
          content,
          tool_calls,
          reasoning_content,
          _reasoning_start,
          _reasoning_finish,
          webSearch,
        } = parseResponsesApiOutput(buffer);
        if (content.length || tool_calls?.length || webSearch?.calls?.length || reasoning_content) {
          onStreamTextChunk({
            content,
            tool_calls: tool_calls?.length ? tool_calls : undefined,
            reasoning_content,
            _reasoning_start,
            _reasoning_finish,
            ...(webSearch
              ? {
                  webSearch,
                }
              : {}),
          });
        }
        pendingText = pendingText.slice(match.index! + match[0].length);
        match = pendingText.match(SSE_EVENT_REGEX);
      }
    }
  } catch (error: any) {
    console.error("Error while reading streaming response:", error);
    if (error.name === "AbortError") {
      reader.releaseLock();
      isAborted = true;
    } else onStreamError(error);
  }
  const responsesApiOutput = parseResponsesApiOutput(buffer);
  const message = {
    role: "assistant",
    ...responsesApiOutput,
    ...(isAborted
      ? {
          tmMetadata: {
            incomplete: true,
          },
        }
      : {}),
  };
  const usage =
    responsesApiOutput.usage || estimateUsage(responsesApiOutput.content, contextMessages);
  return { message, usage };
}
