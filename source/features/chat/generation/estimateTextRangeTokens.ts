import {
  CHAR_SYMBOL,
  CHAR_DIGIT,
  CHAR_LETTER,
  CHAR_SPACE,
  CHAR_NEWLINE,
  TOKEN_PER_CHARACTER,
  classifyCharCode,
} from "./contextWindowTruncationHelpers.ts";

function estimateSegmentTokens({ segmentClass, length }: { segmentClass: any; length: number }) {
  switch (segmentClass) {
    case CHAR_DIGIT:
      return Math.ceil(length / 3);
    case CHAR_LETTER:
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

export const estimateTextRangeTokens = ({
  text,
  start,
  end,
}: {
  text: string;
  start: number;
  end: number;
}) => {
  let tokenCount = 0;
  let segmentClass: any = null;
  let count = 0;
  let isSameSymbolRun = true;
  const textStart = () => {
    if (segmentClass) {
      tokenCount +=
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
    const charClass = classifyCharCode(charCode);
    if (charClass === segmentClass) {
      count++;
      isSameSymbolRun = isSameSymbolRun && charCode === text.charCodeAt(index - 1);
      continue;
    }
    textStart();
    segmentClass = charClass;
    count = 1;
    isSameSymbolRun = true;
  }
  textStart();
  return tokenCount;
};
