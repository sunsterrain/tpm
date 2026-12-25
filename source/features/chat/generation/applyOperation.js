export function applyOperation(text, [operation, list, newValue]) {
  if (list.length === 0) {
    if (operation === "s") return newValue;
    if (operation === "a" && typeof text == "string") return text + newValue;
    throw Error("Invalid model response stream delta");
  }
  if (text === null || typeof text != "object")
    throw Error("Missing model response stream delta base");
  const [pathKey, ...remainingPath] = list;
  const updatedValue = Array.isArray(text)
    ? [...text]
    : {
        ...text,
      };
  if (operation === "r" && remainingPath.length === 0)
    delete updatedValue[pathKey];
  else {
    const applyOperationResult = applyOperation(
      Object.hasOwn(text, pathKey) ? text[pathKey] : undefined,
      [operation, remainingPath, newValue],
    );
    if (Array.isArray(updatedValue) && pathKey === "length") {
      updatedValue.length = applyOperationResult;
    } else {
      Object.defineProperty(updatedValue, pathKey, {
        value: applyOperationResult,
        enumerable: true,
        configurable: true,
        writable: true,
      });
    }
  }
  return updatedValue;
}
