import type { ContentPart, Message, MessageContent, ModelBranch } from "../../../shared/types";
/** Joins the text blocks of a message. */
export const getMessageText = (text?: MessageContent | null): string =>
  text
    ? typeof text == "string"
      ? text
      : (Array.isArray(text) &&
          text
            .filter((item) => item.type === "text")
            .map((item) => item.text)
            .join("\n\n")) ||
        ""
    : "";

export const capitalize = (text?: string) =>
  text ? text.charAt(0).toUpperCase() + text.slice(1) : "";

export const formatMessagesAsTranscript = (messages?: Message[]) =>
  messages && Array.isArray(messages)
    ? messages
        .filter((message) => message.type !== "clear-context")
        .map(
          (message) => `${capitalize(message.role)}: ${getMessageText(message.content) || ""}
`,
        )
        .join("\n")
    : "";

/** Turns a message with one branch per model into a single reply. */
export function combineParallelResponses(message: Message) {
  return {
    uuid: message.uuid,
    createdAt: message.createdAt,
    role: "assistant",
    content: (message.responses || [])
      .map((response: ModelBranch) =>
        [
          `[System: the conversation continued in parallel with ${message.responses?.length} models]`,
          "",
          `<response from="${response.model}">`,
          response.messages
            .map((message: Message) =>
              [
                `${message.role}:`,
                ["user", "assistant"].includes(message.role)
                  ? getMessageText(message?.content)
                  : `[Unsupported content from ${message.role}]`,
              ].join("\n"),
            )
            .join("\n\n---\n\n"),
          "</response>",
        ].join("\n"),
      )
      .join("\n\n"),
  };
}

export function appendTextToMessage(message: Message, text?: string): Message {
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

export const stripFileAttachmentTags = (text?: string) =>
  text?.replace(/<(FILE_ATTACHMENT|FILE_CONTENT)\b[^>]*>.*?<\/\1>/gs, "");

/** Keeps only what was said, with attachments listed by name. */
export function toPlainChatMessages(items: Message[]) {
  return items
    .filter((item: any) => ["user", "assistant"].includes(item.role))
    .filter((item: any) => item.content)
    .map((item: any) => ({
      role: item.role,
      content: item.content,
    }))
    .map((item: any) => {
      if (Array.isArray(item.content)) {
        const attachmentsText = item.content
          .filter((part: ContentPart) => part.type !== "text")
          .map((attachmentPart: any) => {
            let attachmentText = "";
            if (attachmentPart.metadata?.name) {
              attachmentText += "File " + attachmentPart.metadata.name;
            } else {
              attachmentText += "Type: " + attachmentPart.type;
            }
            if (attachmentPart.metadata?.type) {
              attachmentText += ` (${attachmentPart.metadata.type})`;
            }
            return attachmentText;
          })
          .map((attachmentLabel: any) => ` - [${attachmentLabel}]`)
          .join("\n");
        return {
          ...item,
          content:
            item.content
              .filter((part: ContentPart) => part.type === "text" && part.text)
              .map((textPart: ContentPart) => textPart.text)
              .join("\n") +
            (attachmentsText
              ? `

Attached:
${attachmentsText}`
              : ""),
        };
      }
      return item;
    });
}
