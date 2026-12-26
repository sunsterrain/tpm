export function applyOperation(text: any, [operation, list, newValue]: any[]) {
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
  if (operation === "r" && remainingPath.length === 0) delete updatedValue[pathKey];
  else {
    const nestedValue = applyOperation(Object.hasOwn(text, pathKey) ? text[pathKey] : undefined, [
      operation,
      remainingPath,
      newValue,
    ]);
    if (Array.isArray(updatedValue) && pathKey === "length") {
      updatedValue.length = nestedValue;
    } else {
      Object.defineProperty(updatedValue, pathKey, {
        value: nestedValue,
        enumerable: true,
        configurable: true,
        writable: true,
      });
    }
  }
  return updatedValue;
}
