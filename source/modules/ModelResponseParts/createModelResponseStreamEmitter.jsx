import { diffValues } from "./diffValues.jsx";
import {
  encodeFinalMessage,
  completesStream,
  normalizeJSONValue,
} from "../ModelResponse.jsx";
import { applyOperation } from "./applyOperation.jsx";
export function createModelResponseStreamEmitter({ onEvent, delayMs = 40 }) {
  let value = null,
    value2 = null,
    value3 = null,
    timeout = () => {
      if (null !== value3) {
        clearTimeout(value3);
        value3 = null;
      }
      if (null === value2) return;
      let diffValuesResult = diffValues({
        previous: value,
        next: value2,
      });
      value = value2;
      value2 = null;
      onEvent({
        event: "d",
        data: diffValuesResult,
      });
    };
  return (value4) => {
    if ("streamTextChunk" !== value4.event || null === value4.data) {
      timeout();
      let encodeFinalMessageResult = encodeFinalMessage(value4, value);
      (completesStream(value4) || "streamTextChunk" === value4.event) &&
        (value = null);
      onEvent(encodeFinalMessageResult);
      return;
    }
    let value5 = value2 ?? value;
    value2 = diffValues({
      previous: value5,
      next: normalizeJSONValue(value4.data, ""),
    }).reduce(applyOperation, value5);
    null === value
      ? timeout()
      : null === value3 && (value3 = setTimeout(timeout, delayMs));
  };
}
