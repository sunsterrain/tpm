import { applyOperation } from "./applyOperation.jsx";
import { completesStream } from "../ModelResponse.jsx";
export function createModelResponseStreamDecoder() {
  let o = null;
  return (s) => {
    if (Array.isArray(s)) {
      if (
        2 !== s.length ||
        ("d" !== s[0] && "f" !== s[0]) ||
        !Array.isArray(s[1])
      )
        throw Error("Invalid model response stream delta");
      s = {
        event: s[0],
        data: s[1],
      };
    }
    if ("f" === s.event) {
      if (null === o) throw Error("Missing model response stream delta base");
      let l = s.data.reduce(applyOperation, o);
      if (l?.role !== "assistant")
        throw Error("Invalid model response stream delta");
      o = null;
      return {
        event: "messagesAdded",
        data: [
          {
            ...l,
          },
        ],
      };
    }
    return (completesStream(s) && (o = null),
    "streamTextChunk" === s.event && (o = s.data),
    "d" !== s.event)
      ? s
      : {
          event: "streamTextChunk",
          data: {
            ...(o = s.data.reduce(applyOperation, o)),
          },
        };
  };
}
