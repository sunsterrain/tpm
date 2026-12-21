import { diffValues } from "./diffValues.jsx";
import {
  encodeFinalMessage,
  completesStream,
  normalizeJSONValue,
} from "../ModelResponse.jsx";
import { applyOperation } from "./applyOperation.jsx";
export function createModelResponseStreamEmitter({ onEvent, delayMs = 40 }) {
  let l = null,
    u = null,
    c = null,
    d = () => {
      if (null !== c) {
        clearTimeout(c);
        c = null;
      }
      if (null === u) return;
      let s = diffValues({
        previous: l,
        next: u,
      });
      l = u;
      u = null;
      onEvent({
        event: "d",
        data: s,
      });
    };
  return (p) => {
    if ("streamTextChunk" !== p.event || null === p.data) {
      d();
      let s = encodeFinalMessage(p, l);
      (completesStream(p) || "streamTextChunk" === p.event) && (l = null);
      onEvent(s);
      return;
    }
    let m = u ?? l;
    u = diffValues({
      previous: m,
      next: normalizeJSONValue(p.data, ""),
    }).reduce(applyOperation, m);
    null === l ? d() : null === c && (c = setTimeout(d, delayMs));
  };
}
