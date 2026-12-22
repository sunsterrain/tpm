export let getMessageText = (text) =>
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
export let capitalize = (text) =>
  text ? text.charAt(0).toUpperCase() + text.slice(1) : "";
export let formatMessagesAsTranscript = (value2) =>
  value2 && Array.isArray(value2)
    ? value2
        .filter((item) => item.type !== "clear-context")
        .map(
          (
            item,
          ) => `${capitalize(item.role)}: ${getMessageText(item.content) || ""}
`,
        )
        .join("\n")
    : "";
export function ChatUtilitiesView3(props) {
  return {
    uuid: props.uuid,
    createdAt: props.createdAt,
    role: "assistant",
    content: (props.responses || [])
      .map((item) =>
        [
          `[System: the conversation continued in parallel with ${props.responses.length} models]`,
          "",
          `<response from="${item.model}">`,
          item.messages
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
