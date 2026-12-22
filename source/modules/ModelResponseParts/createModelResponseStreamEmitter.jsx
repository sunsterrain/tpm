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
      if (value3 !== null) {
        clearTimeout(value3);
        value3 = null;
      }
      if (value2 === null) return;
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
    if (value4.event !== "streamTextChunk" || value4.data === null) {
      timeout();
      let encodeFinalMessageResult = encodeFinalMessage(value4, value);
      (completesStream(value4) || value4.event === "streamTextChunk") &&
        (value = null);
      onEvent(encodeFinalMessageResult);
      return;
    }
    let value5 = value2 ?? value;
    value2 = diffValues({
      previous: value5,
      next: normalizeJSONValue(value4.data, ""),
    }).reduce(applyOperation, value5);
    value === null
      ? timeout()
      : value3 === null && (value3 = setTimeout(timeout, delayMs));
  };
}
