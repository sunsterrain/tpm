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
          .filter((part) => part.type !== "text")
          .map((attachmentPart) => {
            let text = "";
            if (attachmentPart.metadata?.name) {
              text += "File " + attachmentPart.metadata.name;
            } else {
              text += "Type: " + attachmentPart.type;
            }
            if (attachmentPart.metadata?.type) {
              text += ` (${attachmentPart.metadata.type})`;
            }
            return text;
          })
          .map((attachmentLabel) => ` - [${attachmentLabel}]`)
          .join("\n");
        return {
          ...item,
          content:
            item.content
              .filter((part) => part.type === "text" && part.text)
              .map((textPart) => textPart.text)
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
