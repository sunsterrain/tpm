let map,
  MAX_TEXT_RANGE_LINES = 2e4,
  MAX_TEXT_RANGE_CHARACTERS = 5e5,
  splitLines = (text) => {
    let items = text ? text.split(/\r\n|\r|\n/) : [];
    "" === items.at(-1) && items.pop();
    return items;
  };
const extractTextRange = ({
  text,
  startLine = 1,
  endLine = 1 / 0,
  startColumn = 1,
  maxLines = MAX_TEXT_RANGE_LINES,
  maxCharacters = MAX_TEXT_RANGE_CHARACTERS,
  pattern,
  numbered = false,
}) => {
  let list = splitLines(text),
    items = [],
    value = maxCharacters,
    value2 = null,
    value3 = null;
  for (
    let index = startLine;
    index <= Math.min(endLine, list.length);
    index++
  ) {
    let listEntry = list[index - 1],
      value4 = void 0 === pattern ? null : listEntry.indexOf(pattern);
    if (-1 === value4) continue;
    let amount =
      void 0 !== pattern
        ? Math.max(0, value4 - 100)
        : index === startLine
          ? startColumn - 1
          : 0;
    if (amount > listEntry.length)
      throw Error("startColumn is past the end of the line.");
    let length = numbered ? `${index}:${listEntry.length + 1}: `.length : 0,
      number = value - length;
    if (items.length >= maxLines || number <= 1) {
      value2 = index;
      value3 = void 0 !== pattern ? 1 : amount + 1;
      break;
    }
    let value5 =
      void 0 !== pattern
        ? Math.min(number, Math.max(500, pattern.length + 100))
        : number;
    if (void 0 !== pattern && value5 < pattern.length) {
      value2 = index;
      value3 = 1;
      break;
    }
    void 0 !== pattern &&
      value4 + pattern.length > amount + value5 &&
      (amount = value4);
    amount > 0 && /[\uDC00-\uDFFF]/.test(listEntry[amount]) && amount--;
    let value6 = Math.min(listEntry.length, amount + value5);
    value6 < listEntry.length &&
      /[\uD800-\uDBFF]/.test(listEntry[value6 - 1]) &&
      value6--;
    items.push({
      lineNumber: index,
      text: listEntry.slice(amount, value6),
      ...(amount
        ? {
            startColumn: amount + 1,
          }
        : {}),
      ...(amount || value6 < listEntry.length
        ? {
            truncated: true,
          }
        : {}),
    });
    value -= value6 - amount + length + 1;
    if (void 0 === pattern && value6 < listEntry.length) {
      value2 = index;
      value3 = value6 + 1;
      break;
    }
  }
  return {
    totalLines: list.length,
    lines: items,
    truncated: null !== value2 || items.some((item) => item.truncated),
    nextStartLine: value2,
    nextStartColumn: value3,
  };
};
let estimateTokenCount = (text) =>
    text && "string" == typeof text
      ? Math.max(
          Math.round(1.33 * text.split(" ").length),
          Math.round(text.length / 4),
        )
      : 0,
  estimateTokenCountMemoized =
    ((map = new Map()),
    (...args) => {
      let json = JSON.stringify(args);
      if (map.has(json)) return map.get(json);
      let estimateTokenCountResult = estimateTokenCount(...args);
      map.set(json, estimateTokenCountResult);
      return estimateTokenCountResult;
    });
export {
  splitLines,
  MAX_TEXT_RANGE_LINES,
  MAX_TEXT_RANGE_CHARACTERS,
  extractTextRange,
};
export { estimateTokenCountMemoized, estimateTokenCount };
