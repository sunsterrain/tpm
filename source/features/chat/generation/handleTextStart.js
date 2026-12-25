import {
  CHAR_SYMBOL,
  CHAR_DIGIT,
  _,
  CHAR_SPACE,
  CHAR_NEWLINE,
  TOKEN_PER_CHARACTER,
  classifyCharCode,
} from "./contextWindowTruncationHelpers.js";

function estimateSegmentTokens({ segmentClass, length }) {
  switch (segmentClass) {
    case CHAR_DIGIT:
      return Math.ceil(length / 3);
    case _:
      return Math.max(1, length / 4);
    case CHAR_SYMBOL:
      return Math.ceil(length / 2);
    case CHAR_SPACE:
      return +(length !== 1);
    case CHAR_NEWLINE:
      return 1;
    case TOKEN_PER_CHARACTER:
      return length;
    default:
      return length / 2;
  }
}

export const handleTextStart = ({ text, start, end }) => {
  let number = 0;
  let segmentClass = null;
  let count = 0;
  let isSameSymbolRun = true;
  const textStart = () => {
    if (segmentClass) {
      number +=
        segmentClass === CHAR_SYMBOL && isSameSymbolRun
          ? Math.ceil(count / 8)
          : estimateSegmentTokens({
              segmentClass,
              length: count,
            });
    }
  };
  for (let index = start; index < end; index++) {
    const charCode = text.charCodeAt(index);
    const classifyCharCodeResult = classifyCharCode(charCode);
    if (classifyCharCodeResult === segmentClass) {
      count++;
      isSameSymbolRun =
        isSameSymbolRun && charCode === text.charCodeAt(index - 1);
      continue;
    }
    textStart();
    segmentClass = classifyCharCodeResult;
    count = 1;
    isSameSymbolRun = true;
  }
  textStart();
  return number;
};
