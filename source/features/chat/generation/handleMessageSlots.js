import {
  getTextParts,
  isToolMessage,
} from "./contextWindowTruncationHelpers.js";

function getTruncationNotice({
  cutCharacters,
  totalCharacters,
  cutSubject,
  isBlockContent,
}) {
  if (cutCharacters >= totalCharacters) {
    const text = isBlockContent ? `${cutSubject} text` : cutSubject;
    const amount = text.charAt(0).toUpperCase() + text.slice(1);
    return `[${amount} removed (${totalCharacters.toLocaleString("en-US")} characters) to fit the context window.]`;
  }
  const cutDescription = isBlockContent
    ? `of text from this ${cutSubject}`
    : `from the end of this ${cutSubject}`;
  return `[TypingMind cut ${cutCharacters.toLocaleString("en-US")} of ${totalCharacters.toLocaleString("en-US")} characters ${cutDescription} to fit the model's context window.]`;
}

export const handleMessageSlots = ({ message, slots, keptLengths }) => {
  const total = slots.reduce(
    (accumulator, slot, index) =>
      accumulator + slot.text.length - keptLengths[index],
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
    const sliced = message.content.slice(0, keptLengths[0]);
    return {
      ...message,
      content: sliced
        ? `${sliced}

${truncationNotice}`
        : truncationNotice,
    };
  }
  const slotByID = new Map(
    slots.map((slot, index) => [slot.blockIndex, keptLengths[index]]),
  );
  const filtered = message.content
    .map((item, index) => {
      if (!slotByID.has(index)) return item;
      const StringResult = String(item.text ?? "");
      const keptLength = slotByID.get(index);
      if (keptLength === StringResult.length) {
        return item;
      }
      if (keptLength > 0) {
        return {
          ...item,
          text: StringResult.slice(0, keptLength),
        };
      }
      return null;
    })
    .filter(Boolean);
  return {
    ...message,
    content: [
      ...filtered,
      {
        type: "text",
        text: truncationNotice,
      },
    ],
  };
};
