export const MAX_TEXT_RANGE_LINES = 20_000;
export const MAX_TEXT_RANGE_CHARACTERS = 500_000;
export const splitLines = (text: string) => {
  const allLines = text ? text.split(/\r\n|\r|\n/) : [];
  if (allLines.at(-1) === "") {
    allLines.pop();
  }
  return allLines;
};

export const extractTextRange = ({
  text,
  startLine = 1,
  endLine = Infinity,
  startColumn = 1,
  maxLines = MAX_TEXT_RANGE_LINES,
  maxCharacters = MAX_TEXT_RANGE_CHARACTERS,
  pattern,
  numbered = false,
}: {
  text: string;
  startLine?: number;
  endLine?: any;
  startColumn?: number;
  maxLines?: any;
  maxCharacters?: any;
  pattern: any;
  numbered?: boolean;
}) => {
  const sourceLines = splitLines(text);
  const lines: any[] = [];
  let remainingCharacters = maxCharacters;
  let nextStartLine = null;
  let nextStartColumn = null;
  for (let index = startLine; index <= Math.min(endLine, sourceLines.length); index++) {
    const listEntry = sourceLines[index - 1];
    const listEntryIndex = pattern === undefined ? null : listEntry.indexOf(pattern);
    if (listEntryIndex === -1) continue;
    let lineOffset: any =
      pattern !== undefined
        ? Math.max(0, listEntryIndex! - 100)
        : index === startLine
          ? startColumn - 1
          : 0;
    if (lineOffset > listEntry.length) throw Error("startColumn is past the end of the line.");
    const length = numbered ? `${index}:${listEntry.length + 1}: `.length : 0;
    const availableCharacters = remainingCharacters - length;
    if (lines.length >= maxLines || availableCharacters <= 1) {
      nextStartLine = index;
      nextStartColumn = pattern !== undefined ? 1 : lineOffset + 1;
      break;
    }
    const columnBudget =
      pattern !== undefined
        ? Math.min(availableCharacters, Math.max(500, pattern.length + 100))
        : availableCharacters;
    if (pattern !== undefined && columnBudget < pattern.length) {
      nextStartLine = index;
      nextStartColumn = 1;
      break;
    }
    if (pattern !== undefined && listEntryIndex + pattern.length > lineOffset + columnBudget) {
      lineOffset = listEntryIndex;
    }
    if (lineOffset > 0 && /[\uDC00-\uDFFF]/.test(listEntry[lineOffset])) {
      lineOffset--;
    }
    let sliceEnd = Math.min(listEntry.length, lineOffset + columnBudget);
    if (sliceEnd < listEntry.length && /[\uD800-\uDBFF]/.test(listEntry[sliceEnd - 1])) {
      sliceEnd--;
    }
    lines.push({
      lineNumber: index,
      text: listEntry.slice(lineOffset, sliceEnd),
      ...(lineOffset
        ? {
            startColumn: lineOffset + 1,
          }
        : {}),
      ...(lineOffset || sliceEnd < listEntry.length
        ? {
            truncated: true,
          }
        : {}),
    });
    remainingCharacters -= sliceEnd - lineOffset + length + 1;
    if (pattern === undefined && sliceEnd < listEntry.length) {
      nextStartLine = index;
      nextStartColumn = sliceEnd + 1;
      break;
    }
  }
  return {
    totalLines: sourceLines.length,
    lines,
    truncated: nextStartLine !== null || lines.some((line) => line.truncated),
    nextStartLine,
    nextStartColumn,
  };
};

export const estimateTokenCount = (text: string) =>
  text && typeof text == "string"
    ? Math.max(Math.round(1.33 * text.split(" ").length), Math.round(text.length / 4))
    : 0;

const tokenCountCache = new Map<any, any>();
export const estimateTokenCountMemoized = (...args: [text: string]) => {
  const json = JSON.stringify(args);
  if (tokenCountCache.has(json)) return tokenCountCache.get(json);
  const estimatedTokenCount = estimateTokenCount(...args);
  tokenCountCache.set(json, estimatedTokenCount);
  return estimatedTokenCount;
};
