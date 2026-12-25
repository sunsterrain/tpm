const MAX_TEXT_RANGE_LINES = 2e4;
const MAX_TEXT_RANGE_CHARACTERS = 5e5;
const splitLines = (text) => {
  const items = text ? text.split(/\r\n|\r|\n/) : [];
  if (items.at(-1) === "") {
    items.pop();
  }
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
  const list = splitLines(text);
  const lines = [];
  let maxCharacters2 = maxCharacters;
  let nextStartLine = null;
  let nextStartColumn = null;
  for (
    let index = startLine;
    index <= Math.min(endLine, list.length);
    index++
  ) {
    const listEntry = list[index - 1];
    const listEntryIndex =
      pattern === undefined ? null : listEntry.indexOf(pattern);
    if (listEntryIndex === -1) continue;
    let amount =
      pattern !== undefined
        ? Math.max(0, listEntryIndex - 100)
        : index === startLine
          ? startColumn - 1
          : 0;
    if (amount > listEntry.length)
      throw Error("startColumn is past the end of the line.");
    const length = numbered ? `${index}:${listEntry.length + 1}: `.length : 0;
    const number = maxCharacters2 - length;
    if (lines.length >= maxLines || number <= 1) {
      nextStartLine = index;
      nextStartColumn = pattern !== undefined ? 1 : amount + 1;
      break;
    }
    const columnBudget =
      pattern !== undefined
        ? Math.min(number, Math.max(500, pattern.length + 100))
        : number;
    if (pattern !== undefined && columnBudget < pattern.length) {
      nextStartLine = index;
      nextStartColumn = 1;
      break;
    }
    if (
      pattern !== undefined &&
      listEntryIndex + pattern.length > amount + columnBudget
    ) {
      amount = listEntryIndex;
    }
    if (amount > 0 && /[\uDC00-\uDFFF]/.test(listEntry[amount])) {
      amount--;
    }
    let sliceEnd = Math.min(listEntry.length, amount + columnBudget);
    if (
      sliceEnd < listEntry.length &&
      /[\uD800-\uDBFF]/.test(listEntry[sliceEnd - 1])
    ) {
      sliceEnd--;
    }
    lines.push({
      lineNumber: index,
      text: listEntry.slice(amount, sliceEnd),
      ...(amount
        ? {
            startColumn: amount + 1,
          }
        : {}),
      ...(amount || sliceEnd < listEntry.length
        ? {
            truncated: true,
          }
        : {}),
    });
    maxCharacters2 -= sliceEnd - amount + length + 1;
    if (pattern === undefined && sliceEnd < listEntry.length) {
      nextStartLine = index;
      nextStartColumn = sliceEnd + 1;
      break;
    }
  }
  return {
    totalLines: list.length,
    lines,
    truncated: nextStartLine !== null || lines.some((line) => line.truncated),
    nextStartLine,
    nextStartColumn,
  };
};
const estimateTokenCount = (text) =>
  text && typeof text == "string"
    ? Math.max(
        Math.round(1.33 * text.split(" ").length),
        Math.round(text.length / 4),
      )
    : 0;
const map = new Map();
const estimateTokenCountMemoized = (...args) => {
  const json = JSON.stringify(args);
  if (map.has(json)) return map.get(json);
  const estimateTokenCountResult = estimateTokenCount(...args);
  map.set(json, estimateTokenCountResult);
  return estimateTokenCountResult;
};
export {
  splitLines,
  MAX_TEXT_RANGE_LINES,
  MAX_TEXT_RANGE_CHARACTERS,
  extractTextRange,
};
export { estimateTokenCountMemoized, estimateTokenCount };
