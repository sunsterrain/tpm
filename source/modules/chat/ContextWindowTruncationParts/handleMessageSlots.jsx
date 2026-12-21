import { getTextParts, isToolMessage } from "../ContextWindowTruncation.jsx";
export const handleMessageSlots = ({ message, slots, keptLengths }) => {
  let d = slots.reduce((o, s, l) => o + s.text.length - keptLengths[l], 0);
  if (0 === d) return message;
  let p = (({ cutCharacters, totalCharacters, cutSubject, isBlockContent }) => {
    if (cutCharacters >= totalCharacters) {
      let o = isBlockContent ? `${cutSubject} text` : cutSubject,
        c = o.charAt(0).toUpperCase() + o.slice(1);
      return `[${c} removed (${totalCharacters.toLocaleString("en-US")} characters) to fit the context window.]`;
    }
    let c = isBlockContent
      ? `of text from this ${cutSubject}`
      : `from the end of this ${cutSubject}`;
    return `[TypingMind cut ${cutCharacters.toLocaleString("en-US")} of ${totalCharacters.toLocaleString("en-US")} characters ${c} to fit the model's context window.]`;
  })({
    cutCharacters: d,
    totalCharacters: getTextParts(message).reduce(
      (o, s) => o + s.text.length,
      0,
    ),
    cutSubject: isToolMessage(message) ? "tool output" : "message",
    isBlockContent: Array.isArray(message.content),
  });
  if ("string" == typeof message.content) {
    let s = message.content.slice(0, keptLengths[0]);
    return {
      ...message,
      content: s
        ? `${s}

${p}`
        : p,
    };
  }
  let m = new Map(slots.map((o, s) => [o.blockIndex, keptLengths[s]])),
    h = message.content
      .map((o, s) => {
        if (!m.has(s)) return o;
        let l = String(o.text ?? ""),
          u = m.get(s);
        return u === l.length
          ? o
          : u > 0
            ? {
                ...o,
                text: l.slice(0, u),
              }
            : null;
      })
      .filter(Boolean);
  return {
    ...message,
    content: [
      ...h,
      {
        type: "text",
        text: p,
      },
    ],
  };
};
