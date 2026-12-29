import type { ContentPart, Message } from "../../../shared/types";
import { getTextParts, isToolMessage } from "./contextWindowTruncationHelpers.ts";

function getTruncationNotice({
  cutCharacters,
  totalCharacters,
  cutSubject,
  isBlockContent,
}: {
  cutCharacters: number;
  totalCharacters: number;
  cutSubject: string;
  isBlockContent: boolean;
}) {
  if (cutCharacters >= totalCharacters) {
    const subject = isBlockContent ? `${cutSubject} text` : cutSubject;
    const capitalizedText = subject.charAt(0).toUpperCase() + subject.slice(1);
    return `[${capitalizedText} removed (${totalCharacters.toLocaleString("en-US")} characters) to fit the context window.]`;
  }
  const cutDescription = isBlockContent
    ? `of text from this ${cutSubject}`
    : `from the end of this ${cutSubject}`;
  return `[TypingMind cut ${cutCharacters.toLocaleString("en-US")} of ${totalCharacters.toLocaleString("en-US")} characters ${cutDescription} to fit the model's context window.]`;
}

export const cutMessageText = ({
  message,
  slots,
  keptLengths,
}: {
  message: Message;
  slots: { text: string }[];
  keptLengths: number[];
}) => {
  const total = slots.reduce(
    (accumulator, slot, index: number) => accumulator + slot.text.length - keptLengths[index],
    0,
  );
  if (total === 0) return message;
  const truncationNotice = getTruncationNotice({
    cutCharacters: total,
    totalCharacters: getTextParts(message).reduce(
      (accumulator, textPart) => accumulator + textPart.text.length,
      0,
    ),
    cutSubject: isToolMessage(message) ? "tool output" : "message",
    isBlockContent: Array.isArray(message.content),
  });
  if (typeof message.content == "string") {
    const keptContent = message.content.slice(0, keptLengths[0]);
    return {
      ...message,
      content: keptContent
        ? `${keptContent}

${truncationNotice}`
        : truncationNotice,
    };
  }
  const slotByID: any = new Map(
    slots.map((slot: any, index: number) => [slot.blockIndex, keptLengths[index]]),
  );
  const remainingContent = message
    .content!.map((item: any, index: number) => {
      if (!slotByID.has(index)) return item;
      const slotText = String(item.text ?? "");
      const keptLength = slotByID.get(index);
      if (keptLength === slotText.length) {
        return item;
      }
      if (keptLength > 0) {
        return {
          ...item,
          text: slotText.slice(0, keptLength),
        };
      }
      return null;
    })
    .filter(Boolean);
  return {
    ...message,
    content: [
      ...remainingContent,
      {
        type: "text",
        text: truncationNotice,
      },
    ],
  };
};
