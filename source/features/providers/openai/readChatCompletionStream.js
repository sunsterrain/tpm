import { estimateUsage } from "./estimateUsage.js";
import { mergeImagesIntoContent } from "./OpenAIChatCompletionsAdapter.js";
import { ContextWindowTruncation } from "../../chat/generation/ContextWindowTruncation.js";

/** Reads a streamed answer to its end. When the user stops it, what arrived so far is kept and marked incomplete. */
export async function readChatCompletionStream({
  response,
  contextMessages,
  onStreamStarted,
  onStreamTextChunk,
  onStreamError,
}) {
  let finishReason = null;
  let isAborted = false;
  const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
  const options = {
    content: "",
  };
  onStreamStarted();
  try {
    let text = "";
    let isDone = false;
    for (;;) {
      const { value: chunk, done } = await reader.read();
      if (done || isDone) break;
      for (const item of chunk) {
        text += item;
        if (item === ":" && text === "data:") {
          text = "";
        }
        if (item === "\n") {
          if (text.trim() === "[DONE]") {
            isDone = true;
            text = "";
            break;
          }
          const truncationFinishReason = ContextWindowTruncation(
            options,
            text,
            (completionResult) => {
              onStreamTextChunk(
                mergeImagesIntoContent({
                  ...completionResult,
                }),
              );
            },
            onStreamError,
          );
          finishReason = finishReason || truncationFinishReason;
          text = "";
        }
      }
    }
  } catch (error) {
    if (error.name === "AbortError") {
      reader.releaseLock();
      isAborted = true;
    } else onStreamError(error);
  }
  const message = mergeImagesIntoContent({
    ...options,
    ...(isAborted
      ? {
          tmMetadata: {
            incomplete: true,
          },
        }
      : {}),
  });
  return {
    message,
    finishReason,
    usage: options.usage || estimateUsage(options.content, contextMessages),
    citations: options.citations || null,
  };
}
