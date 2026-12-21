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
    let o =
      null !== next && "object" == typeof next
        ? JSON.parse(JSON.stringify(next))
        : next;
    operations.push(["s", path, o]);
    return operations;
  }
  let c = Array.isArray(next),
    d = c
      ? Array.from(
          {
            length: next.length,
          },
          (o, s) => String(s),
        )
      : Object.keys(next),
    p = new Set();
  for (let m of d) {
    let d = normalizeJSONValue(next[m], m);
    if (void 0 === d) {
      if (!c) continue;
      d = null;
    }
    p.add(m);
    diffValues({
      previous: Object.hasOwn(previous, m) ? previous[m] : void 0,
      next: d,
      path: [...path, m],
      operations,
    });
  }
  if (c)
    previous.length > next.length &&
      operations.push(["s", [...path, "length"], next.length]);
  else
    for (let s of Object.keys(previous))
      p.has(s) || operations.push(["r", [...path, s]]);
  return operations;
}
