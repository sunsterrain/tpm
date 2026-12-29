import type { Message } from "../../../shared/types";
import { addGeminiChunk } from "./addGeminiChunk.ts";

const SSE_DATA_REGEX = /^data\: (.*)(?:\n\n|\r\r|\r\n\r\n)/;

/** The saved order may only mention parts that are really in the message. */
function dropUnknownOutputOrder(message: Message) {
  if (message?.geminiOutputOrder?.length) {
    const set = new Set(
      ([] as any[])
        .concat(message.content || [], message.tool_calls || [], message.otherGeminiOutputs || [])
        .map((item) => item?.id)
        .filter(Boolean),
    );
    const orderedItems = message.geminiOutputOrder.filter(
      (item: any) => item?.id && set.has(item.id),
    );
    if (orderedItems.length) {
      message.geminiOutputOrder = orderedItems;
    } else {
      delete message.geminiOutputOrder;
    }
  }
}

/** Reads a streamed answer to its end. When the user stops it, what arrived so far is kept. */
export async function readGeminiStream({
  response,
  onStreamStarted,
  onStreamTextChunk,
  onStreamError,
}: {
  response: Response;
  onStreamStarted: (...args: any[]) => any;
  onStreamTextChunk: (payload: Record<string, any>) => void;
  onStreamError: (payload: Record<string, any>) => void;
}) {
  let message: any = null;
  let isAborted = false;
  const reader = response
    .body!.pipeThrough(
      new TextDecoderStream("utf8", {
        fatal: true,
      }),
    )
    .getReader();
  onStreamStarted();
  try {
    let pendingText = "";
    for (;;) {
      const { value: chunk, done } = await reader.read();
      if (done) break;
      pendingText += chunk;
      let match = pendingText.match(SSE_DATA_REGEX);
      while (match) {
        let parsed;
        try {
          parsed = JSON.parse(match[1]);
        } catch (error: any) {
          console.log(error.message);
          throw error;
        }
        message = addGeminiChunk({ parsed, message });
        onStreamTextChunk(message);
        pendingText = pendingText.substring(match[0].length);
        match = pendingText.match(SSE_DATA_REGEX);
      }
    }
  } catch (error: any) {
    if (error.name === "AbortError") {
      reader.releaseLock();
      isAborted = true;
    } else {
      console.error("Stream processing error", error);
      onStreamError(error);
    }
  } finally {
    dropUnknownOutputOrder(message);
  }
  return { message, isAborted };
}
