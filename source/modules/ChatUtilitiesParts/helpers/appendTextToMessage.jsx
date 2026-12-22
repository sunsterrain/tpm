export function appendTextToMessage(message, text) {
  if (!text?.trim()) return message;
  const content = message.content;
  if (typeof content == "string")
    return {
      ...message,
      content: content + "\n\n" + text,
    };
  if (!Array.isArray(content)) return message;
  const contentIndex = content.findLastIndex((item) => item.type === "text");
  return contentIndex === -1
    ? {
        ...message,
        content: [
          ...content,
          {
            type: "text",
            text: text.trim(),
          },
        ],
      }
    : {
        ...message,
        content: content.map((item, index) =>
          index === contentIndex
            ? {
                ...item,
                text: item.text + "\n\n" + text,
              }
            : item,
        ),
      };
}
