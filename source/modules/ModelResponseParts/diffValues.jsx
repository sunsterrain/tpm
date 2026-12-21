import { normalizeJSONValue } from "../ModelResponse.jsx";
export function diffValues({ previous, next, path = [], operations = [] }) {
  if (previous === next) return operations;
  if (
    "string" == typeof previous &&
    "string" == typeof next &&
    next.startsWith(previous)
  ) {
    operations.push(["a", path, next.slice(previous.length)]);
    return operations;
  }
  if (
    null === previous ||
    null === next ||
    "object" != typeof previous ||
    "object" != typeof next ||
    Array.isArray(previous) !== Array.isArray(next)
  ) {
    let value =
      null !== next && "object" == typeof next
        ? JSON.parse(JSON.stringify(next))
        : next;
    operations.push(["s", path, value]);
    return operations;
  }
  let value2 = Array.isArray(next),
    items = value2
      ? Array.from(
          {
            length: next.length,
          },
          (item, index) => String(index),
        )
      : Object.keys(next),
    set = new Set();
  for (let item of items) {
    let jSONValue = normalizeJSONValue(next[item], item);
    if (void 0 === jSONValue) {
      if (!value2) continue;
      jSONValue = null;
    }
    set.add(item);
    diffValues({
      previous: Object.hasOwn(previous, item) ? previous[item] : void 0,
      next: jSONValue,
      path: [...path, item],
      operations,
    });
  }
  if (value2)
    previous.length > next.length &&
      operations.push(["s", [...path, "length"], next.length]);
  else
    for (let item of Object.keys(previous))
      set.has(item) || operations.push(["r", [...path, item]]);
  return operations;
}
