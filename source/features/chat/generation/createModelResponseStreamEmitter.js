import { diffValues } from "./diffValues.js";
import { normalizeJSONValue } from "./modelResponseHelpers.js";
import { encodeFinalMessage, completesStream } from "./ModelResponse.js";
import { applyOperation } from "./applyOperation.js";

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
    const changes = diffValues({
      previous,
      next,
    });
    previous = next;
    next = null;
    onEvent({
      event: "d",
      data: changes,
    });
  };
  return (streamEvent) => {
    if (streamEvent.event !== "streamTextChunk" || streamEvent.data === null) {
      timeout();
      const encodedFinalMessage = encodeFinalMessage(streamEvent, previous);
      if (
        completesStream(streamEvent) ||
        streamEvent.event === "streamTextChunk"
      ) {
        previous = null;
      }
      onEvent(encodedFinalMessage);
      return;
    }
    const baseline = next ?? previous;
    next = diffValues({
      previous: baseline,
      next: normalizeJSONValue(streamEvent.data, ""),
    }).reduce(applyOperation, baseline);
    if (previous === null) {
      timeout();
    } else if (timer === null) {
      timer = setTimeout(timeout, delayMs);
    }
  };
}
