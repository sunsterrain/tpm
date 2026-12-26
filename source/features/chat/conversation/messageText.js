// @ts-check
/** @typedef {import("../../../shared/types").Message} Message */
/** @typedef {import("../../../shared/types").MessageContent} MessageContent */

/** Joins the text blocks of a message. @param {MessageContent} [text] @returns {string} */
export const getMessageText = (text) =>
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

/** @param {string} [text] */
export const capitalize = (text) => (text ? text.charAt(0).toUpperCase() + text.slice(1) : "");

/** @param {Message[]} [messages] */
export const formatMessagesAsTranscript = (messages) =>
  messages && Array.isArray(messages)
    ? messages
        .filter((message) => message.type !== "clear-context")
        .map(
          (message) => `${capitalize(message.role)}: ${getMessageText(message.content) || ""}
`,
        )
        .join("\n")
    : "";

/** Turns a message with one branch per model into a single reply. @param {Message} message */
export function combineParallelResponses(message) {
  return {
    uuid: message.uuid,
    createdAt: message.createdAt,
    role: "assistant",
    content: (message.responses || [])
      .map((response) =>
        [
          `[System: the conversation continued in parallel with ${message.responses?.length} models]`,
          "",
          `<response from="${response.model}">`,
          response.messages
            .map((message) =>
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

/** @param {Message} message @param {string} [text] @returns {Message} */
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

/** @param {string} [text] */
export const stripFileAttachmentTags = (text) =>
  text?.replace(/<(FILE_ATTACHMENT|FILE_CONTENT)\b[^>]*>.*?<\/\1>/gs, "");

/** Keeps only what was said, with attachments listed by name. @param {Message[]} items */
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
        const attachmentsText = item.content
          .filter((part) => part.type !== "text")
          .map((attachmentPart) => {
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
          .map((attachmentLabel) => ` - [${attachmentLabel}]`)
          .join("\n");
        return {
          ...item,
          content:
            item.content
              .filter((part) => part.type === "text" && part.text)
              .map((textPart) => textPart.text)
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
