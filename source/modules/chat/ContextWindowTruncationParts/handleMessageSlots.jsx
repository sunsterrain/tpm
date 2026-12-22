import { getTextParts, isToolMessage } from "../ContextWindowTruncation.jsx";
export const handleMessageSlots = ({ message, slots, keptLengths }) => {
  let total = slots.reduce(
    (accumulator, item, index) =>
      accumulator + item.text.length - keptLengths[index],
    0,
  );
  if (total === 0) return message;
  let value = (({
    cutCharacters,
    totalCharacters,
    cutSubject,
    isBlockContent,
  }) => {
    if (cutCharacters >= totalCharacters) {
      let text = isBlockContent ? `${cutSubject} text` : cutSubject,
        amount = text.charAt(0).toUpperCase() + text.slice(1);
      return `[${amount} removed (${totalCharacters.toLocaleString("en-US")} characters) to fit the context window.]`;
    }
    let text2 = isBlockContent
      ? `of text from this ${cutSubject}`
      : `from the end of this ${cutSubject}`;
    return `[TypingMind cut ${cutCharacters.toLocaleString("en-US")} of ${totalCharacters.toLocaleString("en-US")} characters ${text2} to fit the model's context window.]`;
  })({
    cutCharacters: total,
    totalCharacters: getTextParts(message).reduce(
      (accumulator, item) => accumulator + item.text.length,
      0,
    ),
    cutSubject: isToolMessage(message) ? "tool output" : "message",
    isBlockContent: Array.isArray(message.content),
  });
  if (typeof message.content == "string") {
    let sliced = message.content.slice(0, keptLengths[0]);
    return {
      ...message,
      content: sliced
        ? `${sliced}

${value}`
        : value,
    };
  }
  let map = new Map(
      slots.map((slot, index) => [slot.blockIndex, keptLengths[index]]),
    ),
    filtered = message.content
      .map((item, index) => {
        if (!map.has(index)) return item;
        let StringResult = String(item.text ?? ""),
          value2 = map.get(index);
        return value2 === StringResult.length
          ? item
          : value2 > 0
            ? {
                ...item,
                text: StringResult.slice(0, value2),
              }
            : null;
      })
      .filter(Boolean);
  return {
    ...message,
    content: [
      ...filtered,
      {
        type: "text",
        text: value,
      },
    ],
  };
};
