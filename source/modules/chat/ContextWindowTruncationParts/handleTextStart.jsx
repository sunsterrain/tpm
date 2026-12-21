import {
  CHAR_SYMBOL,
  CHAR_DIGIT,
  _,
  CHAR_SPACE,
  CHAR_NEWLINE,
  TOKEN_PER_CHARACTER,
  classifyCharCode,
} from "../ContextWindowTruncation.jsx";
export const handleTextStart = ({ text, start, end }) => {
  let number = 0,
    value = null,
    count = 0,
    isMissing = !0,
    callback = () => {
      value &&
        (number +=
          value === CHAR_SYMBOL && isMissing
            ? Math.ceil(count / 8)
            : (({ segmentClass, length }) => {
                switch (segmentClass) {
                  case CHAR_DIGIT:
                    return Math.ceil(length / 3);
                  case _:
                    return Math.max(1, length / 4);
                  case CHAR_SYMBOL:
                    return Math.ceil(length / 2);
                  case CHAR_SPACE:
                    return +(1 !== length);
                  case CHAR_NEWLINE:
                    return 1;
                  case TOKEN_PER_CHARACTER:
                    return length;
                  default:
                    return length / 2;
                }
              })({
                segmentClass: value,
                length: count,
              }));
    };
  for (let index = start; index < end; index++) {
    let value2 = text.charCodeAt(index),
      classifyCharCodeResult = classifyCharCode(value2);
    if (classifyCharCodeResult === value) {
      count++;
      isMissing = isMissing && value2 === text.charCodeAt(index - 1);
      continue;
    }
    callback();
    value = classifyCharCodeResult;
    count = 1;
    isMissing = !0;
  }
  callback();
  return number;
};
