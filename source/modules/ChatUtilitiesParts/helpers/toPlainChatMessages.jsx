export function toPlainChatMessages(items) {
  return items
    .filter((item) => ["user", "assistant"].includes(item.role))
    .filter((item) => item.content)
    .map((item) => ({
      role: item.role,
      content: item.content,
    }))
    .map((item) => {
      if (Array.isArray(item.content)) {
        const joined = item.content
          .filter((item2) => item2.type !== "text")
          .map((item2) => {
            let text = "";
            if (item2.metadata?.name) {
              text += "File " + item2.metadata.name;
            } else {
              text += "Type: " + item2.type;
            }
            if (item2.metadata?.type) {
              text += ` (${item2.metadata.type})`;
            }
            return text;
          })
          .map((item2) => ` - [${item2}]`)
          .join("\n");
        return {
          ...item,
          content:
            item.content
              .filter((item2) => item2.type === "text" && item2.text)
              .map((item2) => item2.text)
              .join("\n") +
            (joined
              ? `

Attached:
${joined}`
              : ""),
        };
      }
      return item;
    });
}
