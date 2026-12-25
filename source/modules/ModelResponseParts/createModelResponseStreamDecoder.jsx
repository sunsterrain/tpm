import { applyOperation } from "./applyOperation.jsx";
import { completesStream } from "../ModelResponse.jsx";
export function createModelResponseStreamDecoder() {
  let lastValue = null;
  return (streamEvent) => {
    if (Array.isArray(streamEvent)) {
      if (
        streamEvent.length !== 2 ||
        (streamEvent[0] !== "d" && streamEvent[0] !== "f") ||
        !Array.isArray(streamEvent[1])
      )
        throw Error("Invalid model response stream delta");
      streamEvent = {
        event: streamEvent[0],
        data: streamEvent[1],
      };
    }
    if (streamEvent.event === "f") {
      if (lastValue === null)
        throw Error("Missing model response stream delta base");
      const total = streamEvent.data.reduce(applyOperation, lastValue);
      if (total?.role !== "assistant")
        throw Error("Invalid model response stream delta");
      lastValue = null;
      return {
        event: "messagesAdded",
        data: [
          {
            ...total,
          },
        ],
      };
    }
    if (completesStream(streamEvent)) {
      lastValue = null;
    }
    if (streamEvent.event === "streamTextChunk") {
      lastValue = streamEvent.data;
    }
    return streamEvent.event !== "d"
      ? streamEvent
      : {
          event: "streamTextChunk",
          data: {
            ...(lastValue = streamEvent.data.reduce(applyOperation, lastValue)),
          },
        };
  };
}
