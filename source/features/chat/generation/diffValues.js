import { normalizeJSONValue } from "./modelResponseHelpers.js";

export function diffValues({ previous, next, path = [], operations = [] }) {
  if (previous === next) return operations;
  if (
    typeof previous == "string" &&
    typeof next == "string" &&
    next.startsWith(previous)
  ) {
    operations.push(["a", path, next.slice(previous.length)]);
    return operations;
  }
  if (
    previous === null ||
    next === null ||
    typeof previous != "object" ||
    typeof next != "object" ||
    Array.isArray(previous) !== Array.isArray(next)
  ) {
    const parsedNextJSON =
      next !== null && typeof next == "object"
        ? JSON.parse(JSON.stringify(next))
        : next;
    operations.push(["s", path, parsedNextJSON]);
    return operations;
  }
  const isNextArray = Array.isArray(next);
  const items = isNextArray
    ? Array.from(
        {
          length: next.length,
        },
        (item, index) => String(index),
      )
    : Object.keys(next);
  const set = new Set();
  for (const item of items) {
    let jSONValue = normalizeJSONValue(next[item], item);
    if (jSONValue === undefined) {
      if (!isNextArray) continue;
      jSONValue = null;
    }
    set.add(item);
    diffValues({
      previous: Object.hasOwn(previous, item) ? previous[item] : undefined,
      next: jSONValue,
      path: [...path, item],
      operations,
    });
  }
  if (isNextArray) {
    if (previous.length > next.length) {
      operations.push(["s", [...path, "length"], next.length]);
    }
  } else {
    for (const previouKey of Object.keys(previous)) {
      if (!set.has(previouKey)) {
        operations.push(["r", [...path, previouKey]]);
      }
    }
  }
  return operations;
}
