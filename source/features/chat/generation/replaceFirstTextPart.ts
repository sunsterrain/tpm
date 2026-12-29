import type { Message } from "../../../shared/types";
export function replaceFirstTextPart(messageContent: Message["content"], content: any) {
  if (!Array.isArray(messageContent)) return content;
  const index = messageContent.findIndex((item) => item.type === "text");
  return index === -1
    ? [
        {
          type: "text",
          text: content,
        },
        ...messageContent,
      ]
    : messageContent.map((item, partIndex) =>
        partIndex === index
          ? {
              ...item,
              text: content,
            }
          : item,
      );
}
