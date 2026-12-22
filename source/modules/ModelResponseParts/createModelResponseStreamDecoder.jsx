import { applyOperation } from "./applyOperation.jsx";
import { completesStream } from "../ModelResponse.jsx";
export function createModelResponseStreamDecoder() {
  let value = null;
  return (value2) => {
    if (Array.isArray(value2)) {
      if (
        value2.length !== 2 ||
        (value2[0] !== "d" && value2[0] !== "f") ||
        !Array.isArray(value2[1])
      )
        throw Error("Invalid model response stream delta");
      value2 = {
        event: value2[0],
        data: value2[1],
      };
    }
    if (value2.event === "f") {
      if (value === null)
        throw Error("Missing model response stream delta base");
      const total = value2.data.reduce(applyOperation, value);
      if (total?.role !== "assistant")
        throw Error("Invalid model response stream delta");
      value = null;
      return {
        event: "messagesAdded",
        data: [
          {
            ...total,
          },
        ],
      };
    }
    if (completesStream(value2)) {
      value = null;
    }
    if (value2.event === "streamTextChunk") {
      value = value2.data;
    }
    return value2.event !== "d"
      ? value2
      : {
          event: "streamTextChunk",
          data: {
            ...(value = value2.data.reduce(applyOperation, value)),
          },
        };
  };
}
