export function applyOperation(text, [value, list, value2]) {
  if (list.length === 0) {
    if (value === "s") return value2;
    if (value === "a" && typeof text == "string") return text + value2;
    throw Error("Invalid model response stream delta");
  }
  if (text === null || typeof text != "object")
    throw Error("Missing model response stream delta base");
  const [value3, ...list2] = list;
  const value4 = Array.isArray(text)
    ? [...text]
    : {
        ...text,
      };
  if (value === "r" && list2.length === 0) delete value4[value3];
  else {
    const applyOperationResult = applyOperation(
      Object.hasOwn(text, value3) ? text[value3] : undefined,
      [value, list2, value2],
    );
    if (Array.isArray(value4) && value3 === "length") {
      value4.length = applyOperationResult;
    } else {
      Object.defineProperty(value4, value3, {
        value: applyOperationResult,
        enumerable: true,
        configurable: true,
        writable: true,
      });
    }
  }
  return value4;
}
