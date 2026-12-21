import { applyOperation } from "./applyOperation.jsx";
import { completesStream } from "../ModelResponse.jsx";
export function createModelResponseStreamDecoder() {
  let value = null;
  return (value2) => {
    if (Array.isArray(value2)) {
      if (
        2 !== value2.length ||
        ("d" !== value2[0] && "f" !== value2[0]) ||
        !Array.isArray(value2[1])
      )
        throw Error("Invalid model response stream delta");
      value2 = {
        event: value2[0],
        data: value2[1],
      };
    }
    if ("f" === value2.event) {
      if (null === value)
        throw Error("Missing model response stream delta base");
      let total = value2.data.reduce(applyOperation, value);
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
    return (completesStream(value2) && (value = null),
    "streamTextChunk" === value2.event && (value = value2.data),
    "d" !== value2.event)
      ? value2
      : {
          event: "streamTextChunk",
          data: {
            ...(value = value2.data.reduce(applyOperation, value)),
          },
        };
  };
}
