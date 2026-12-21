export function applyOperation(o, [s, l, u]) {
  if (0 === l.length) {
    if ("s" === s) return u;
    if ("a" === s && "string" == typeof o) return o + u;
    throw Error("Invalid model response stream delta");
  }
  if (null === o || "object" != typeof o)
    throw Error("Missing model response stream delta base");
  let [c, ...d] = l,
    p = Array.isArray(o)
      ? [...o]
      : {
          ...o,
        };
  if ("r" === s && 0 === d.length) delete p[c];
  else {
    let l = applyOperation(Object.hasOwn(o, c) ? o[c] : void 0, [s, d, u]);
    Array.isArray(p) && "length" === c
      ? (p.length = l)
      : Object.defineProperty(p, c, {
          value: l,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        });
  }
  return p;
}
