export const isToolMessage = (message) =>
  message?.role === "tool" || message?.role === "function";

export const getTextParts = (message) =>
  typeof message.content == "string"
    ? [
        {
          text: message.content,
        },
      ]
    : Array.isArray(message.content)
      ? message.content
          .map((block, index) => ({
            block,
            blockIndex: index,
          }))
          .filter(({ block }) => block?.type === "text")
          .map(({ block, blockIndex }) => ({
            text: String(block.text ?? ""),
            blockIndex,
          }))
      : [];

export const isDigitCode = (charCode) => charCode >= 48 && charCode <= 57;
export const isLetterCode = (charCode) =>
  (charCode >= 65 && charCode <= 90) || (charCode >= 97 && charCode <= 122);

export const CHAR_DIGIT = "digit";
export const _ = "letter";
export const CHAR_SYMBOL = "symbol";
export const CHAR_SPACE = "space";
export const CHAR_NEWLINE = "newline";
export const TOKEN_PER_CHARACTER = "tokenPerCharacter";
export const classifyCharCode = (charCode) =>
  isDigitCode(charCode)
    ? CHAR_DIGIT
    : isLetterCode(charCode)
      ? _
      : charCode === 10 || charCode === 13
        ? CHAR_NEWLINE
        : charCode <= 32
          ? CHAR_SPACE
          : charCode < 128
            ? CHAR_SYMBOL
            : (charCode >= 3584 && charCode <= 3711) ||
                (charCode >= 4352 && charCode <= 4607) ||
                (charCode >= 11904 && charCode <= 40959) ||
                (charCode >= 43360 && charCode <= 43391) ||
                (charCode >= 44032 && charCode <= 55215) ||
                (charCode >= 55296 && charCode <= 57343) ||
                (charCode >= 63744 && charCode <= 64255) ||
                (charCode >= 65072 && charCode <= 65103) ||
                (charCode >= 65280 && charCode <= 65519)
              ? TOKEN_PER_CHARACTER
              : "otherScript";
