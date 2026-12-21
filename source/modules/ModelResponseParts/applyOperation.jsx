export function applyOperation(text, [value, list, value2]) {
  if (0 === list.length) {
    if ("s" === value) return value2;
    if ("a" === value && "string" == typeof text) return text + value2;
    throw Error("Invalid model response stream delta");
  }
  if (null === text || "object" != typeof text)
    throw Error("Missing model response stream delta base");
  let [value3, ...list2] = list,
    value4 = Array.isArray(text)
      ? [...text]
      : {
          ...text,
        };
  if ("r" === value && 0 === list2.length) delete value4[value3];
  else {
    let applyOperationResult = applyOperation(
      Object.hasOwn(text, value3) ? text[value3] : void 0,
      [value, list2, value2],
    );
    Array.isArray(value4) && "length" === value3
      ? (value4.length = applyOperationResult)
      : Object.defineProperty(value4, value3, {
          value: applyOperationResult,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        });
  }
  return value4;
}
