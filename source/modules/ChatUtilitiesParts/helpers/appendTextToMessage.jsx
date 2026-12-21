export function appendTextToMessage(value2, text) {
  if (!text?.trim()) return value2;
  let content = value2.content;
  if ("string" == typeof content)
    return {
      ...value2,
      content: content + "\n\n" + text,
    };
  if (!Array.isArray(content)) return value2;
  let value3 = content.findLastIndex((item) => "text" === item.type);
  return -1 === value3
    ? {
        ...value2,
        content: [
          ...content,
          {
            type: "text",
            text: text.trim(),
          },
        ],
      }
    : {
        ...value2,
        content: content.map((item, index) =>
          index === value3
            ? {
                ...item,
                text: item.text + "\n\n" + text,
              }
            : item,
        ),
      };
}
