import { applyOperation } from "./applyOperation.js";
import { completesStream } from "./ModelResponse.js";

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
      const updatedValue = streamEvent.data.reduce(applyOperation, lastValue);
      if (updatedValue?.role !== "assistant")
        throw Error("Invalid model response stream delta");
      lastValue = null;
      return {
        event: "messagesAdded",
        data: [
          {
            ...updatedValue,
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
    if (streamEvent.event !== "d") return streamEvent;
    lastValue = streamEvent.data.reduce(applyOperation, lastValue);
    return {
      event: "streamTextChunk",
      data: { ...lastValue },
    };
  };
}
