import { readClaudeStream } from "./readClaudeStream.ts";
import { getStreamedUsage, getUsage } from "./claudeUsage.ts";

/** Reads the answer, streamed or whole. Returns `{ message, usage }`, `{ error }` or `{ isAborted }`. */
export async function readClaudeAnswer({
  response,
  shouldStream,
  stream,
  conversation,
  onStreamStarted,
  onStreamTextChunk,
  onStreamError,
}: {
  response: Response;
  shouldStream: boolean;
  stream: any;
  conversation: any;
  onStreamStarted: (...args: any[]) => any;
  onStreamTextChunk: (...args: any[]) => any;
  onStreamError: (...args: any[]) => any;
}) {
  // Long answers are streamed even when the caller did not ask for it.
  const streamsOnlyForLength = shouldStream && !stream;
  const isJSONResponse = (response.headers.get("content-type") || "").includes("application/json");
  if (!shouldStream || (streamsOnlyForLength && isJSONResponse)) {
    const message = await response.json();
    return { message, usage: getUsage(message) };
  }
  if (typeof TextDecoderStream === "undefined")
    return {
      error:
        "Your browser doesn't support streaming response. Please upgrade your browser to the latest version or turn off streaming.",
    };
  const { streamedMessage, isAborted, error }: any = await readClaudeStream({
    response,
    quiet: streamsOnlyForLength,
    onStreamStarted,
    onStreamTextChunk,
    onStreamError,
  });
  if (streamsOnlyForLength && isAborted) return { isAborted: true };
  if (error)
    return {
      error: error.message,
    };
  if (streamsOnlyForLength && !streamedMessage.stop_reason)
    return {
      error: "The response from Claude ended before it was complete. Please try again.",
    };
  const message = {
    ...streamedMessage,
    ...(isAborted
      ? {
          tmMetadata: {
            incomplete: true,
          },
        }
      : {}),
  };
  return { message, usage: getStreamedUsage(streamedMessage, conversation) };
}
