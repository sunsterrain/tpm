import type { Message, ContentPart } from "../../../shared/types";
export const isToolMessage = (message: Message) =>
  message?.role === "tool" || message?.role === "function";

export const getTextParts = (message: Message) =>
  typeof message.content == "string"
    ? [
        {
          text: message.content,
        },
      ]
    : Array.isArray(message.content)
      ? message.content
          .map((block, index: number) => ({
            block,
            blockIndex: index,
          }))
          .filter(({ block }: { block: ContentPart }) => block?.type === "text")
          .map(({ block, blockIndex }: { block: ContentPart; blockIndex: number }) => ({
            text: String(block.text ?? ""),
            blockIndex,
          }))
      : [];

export const isDigitCode = (charCode: number) => charCode >= 48 && charCode <= 57;
export const isLetterCode = (charCode: number) =>
  (charCode >= 65 && charCode <= 90) || (charCode >= 97 && charCode <= 122);

export const CHAR_DIGIT = "digit";
export const CHAR_LETTER = "letter";
export const CHAR_SYMBOL = "symbol";
export const CHAR_SPACE = "space";
export const CHAR_NEWLINE = "newline";
export const TOKEN_PER_CHARACTER = "tokenPerCharacter";
export const classifyCharCode = (charCode: number) => {
  if (isDigitCode(charCode)) return CHAR_DIGIT;
  if (isLetterCode(charCode)) return CHAR_LETTER;
  if (charCode === 10 || charCode === 13) return CHAR_NEWLINE;
  if (charCode <= 32) return CHAR_SPACE;
  if (charCode < 128) return CHAR_SYMBOL;
  if (
    (charCode >= 3584 && charCode <= 3711) ||
    (charCode >= 4352 && charCode <= 4607) ||
    (charCode >= 11904 && charCode <= 40959) ||
    (charCode >= 43360 && charCode <= 43391) ||
    (charCode >= 44032 && charCode <= 55215) ||
    (charCode >= 55296 && charCode <= 57343) ||
    (charCode >= 63744 && charCode <= 64255) ||
    (charCode >= 65072 && charCode <= 65103) ||
    (charCode >= 65280 && charCode <= 65519)
  )
    return TOKEN_PER_CHARACTER;
  return "otherScript";
};
