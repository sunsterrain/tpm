import { normalizeJSONValue } from "./modelResponseHelpers.ts";

export function diffValues({
  previous,
  next,
  path = [],
  operations = [],
}: {
  previous: any;
  next: any;
  path?: any[];
  operations?: any[];
}) {
  if (previous === next) return operations;
  if (typeof previous == "string" && typeof next == "string" && next.startsWith(previous)) {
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
      next !== null && typeof next == "object" ? JSON.parse(JSON.stringify(next)) : next;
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
  const seenKeys = new Set<any>();
  for (const item of items) {
    let jsonValue = normalizeJSONValue(next[item], item);
    if (jsonValue === undefined) {
      if (!isNextArray) continue;
      jsonValue = null;
    }
    seenKeys.add(item);
    diffValues({
      previous: Object.hasOwn(previous, item) ? previous[item] : undefined,
      next: jsonValue,
      path: [...path, item],
      operations,
    });
  }
  if (isNextArray) {
    if (previous.length > next.length) {
      operations.push(["s", [...path, "length"], next.length]);
    }
  } else {
    for (const previousKey of Object.keys(previous)) {
      if (!seenKeys.has(previousKey)) {
        operations.push(["r", [...path, previousKey]]);
      }
    }
  }
  return operations;
}
