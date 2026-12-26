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
  const streamedMessage = {
    content: "",
  };
  onStreamStarted();
  try {
    let pendingText = "";
    let isDone = false;
    for (;;) {
      const { value: chunk, done } = await reader.read();
      if (done || isDone) break;
      for (const item of chunk) {
        pendingText += item;
        if (item === ":" && pendingText === "data:") {
          pendingText = "";
        }
        if (item === "\n") {
          if (pendingText.trim() === "[DONE]") {
            isDone = true;
            pendingText = "";
            break;
          }
          const truncationFinishReason = ContextWindowTruncation(
            streamedMessage,
            pendingText,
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
          pendingText = "";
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
    ...streamedMessage,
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
    usage: streamedMessage.usage || estimateUsage(streamedMessage.content, contextMessages),
    citations: streamedMessage.citations || null,
  };
}
