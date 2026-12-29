import { readClaudeStream } from "./readClaudeStream.ts";
import { getStreamedUsage, getUsage } from "./claudeUsage.ts";
import type { Message } from "../../../shared/types";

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
  shouldStream: any;
  stream: boolean | undefined;
  conversation: Message[];
  onStreamStarted: (payload: Record<string, any>) => void;
  onStreamTextChunk: (payload: Record<string, any>) => void;
  onStreamError: (payload: Record<string, any>) => void;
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
