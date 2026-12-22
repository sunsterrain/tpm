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
export const capitalize = (text) =>
  text ? text.charAt(0).toUpperCase() + text.slice(1) : "";
export const formatMessagesAsTranscript = (messages) =>
  messages && Array.isArray(messages)
    ? messages
        .filter((message) => message.type !== "clear-context")
        .map(
          (
            message,
          ) => `${capitalize(message.role)}: ${getMessageText(message.content) || ""}
`,
        )
        .join("\n")
    : "";
export function ChatUtilitiesView3(message) {
  return {
    uuid: message.uuid,
    createdAt: message.createdAt,
    role: "assistant",
    content: (message.responses || [])
      .map((response) =>
        [
          `[System: the conversation continued in parallel with ${message.responses.length} models]`,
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
