import { diffValues } from "./diffValues.ts";
import { normalizeJSONValue } from "./modelResponseHelpers.ts";
import { encodeFinalMessage, completesStream } from "./ModelResponse.ts";
import { applyOperation } from "./applyOperation.ts";

export function createModelResponseStreamEmitter({
  onEvent,
  delayMs = 40,
}: {
  onEvent: (...args: any[]) => any;
  delayMs?: number;
}) {
  let previous: any = null;
  let next: any = null;
  let timer: any = null;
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
  return (streamEvent: { event: string; data: any[] }) => {
    if (streamEvent.event !== "streamTextChunk" || streamEvent.data === null) {
      timeout();
      const encodedFinalMessage = encodeFinalMessage(streamEvent, previous);
      if (completesStream(streamEvent) || streamEvent.event === "streamTextChunk") {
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
