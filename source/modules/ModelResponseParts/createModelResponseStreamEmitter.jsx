import { diffValues } from "./diffValues.jsx";
import {
  encodeFinalMessage,
  completesStream,
  normalizeJSONValue,
} from "../ModelResponse.jsx";
import { applyOperation } from "./applyOperation.jsx";
export function createModelResponseStreamEmitter({ onEvent, delayMs = 40 }) {
  let previous = null;
  let next = null;
  let timer = null;
  const timeout = () => {
    if (timer !== null) {
      clearTimeout(timer);
      timer = null;
    }
    if (next === null) return;
    const diffValuesResult = diffValues({
      previous,
      next,
    });
    previous = next;
    next = null;
    onEvent({
      event: "d",
      data: diffValuesResult,
    });
  };
  return (value4) => {
    if (value4.event !== "streamTextChunk" || value4.data === null) {
      timeout();
      const encodeFinalMessageResult = encodeFinalMessage(value4, previous);
      if (completesStream(value4) || value4.event === "streamTextChunk") {
        previous = null;
      }
      onEvent(encodeFinalMessageResult);
      return;
    }
    const previous2 = next ?? previous;
    next = diffValues({
      previous: previous2,
      next: normalizeJSONValue(value4.data, ""),
    }).reduce(applyOperation, previous2);
    if (previous === null) {
      timeout();
    } else if (timer === null) {
      timer = setTimeout(timeout, delayMs);
    }
  };
}
