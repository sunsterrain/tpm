import * as Lodash from "lodash";

export const getToolCallsFromMessage = (message) => {
  if (!message) return [];
  const function_call = message.function_call || message.tool_calls;
  const toolUseBlock =
    Array.isArray(message.content) &&
    message.content.find((item) => item.type === "tool_use");
  if (!function_call && !toolUseBlock) return [];
  let items = [];
  if (function_call)
    items = message.function_call
      ? [
          {
            id: "",
            type: "function",
            function: message.function_call,
          },
        ]
      : message.tool_calls;
  else if (toolUseBlock) {
    const found = message.content.find((item) => item.type === "tool_use");
    if (typeof found.input_json_string == "string") return [];
    items = [found].map((item) => ({
      id: item.id,
      index: 0,
      type: "function",
      function: {
        name: item.name,
        arguments: JSON.stringify(item.input),
      },
    }));
  }
  return items;
};

export const isHtmlOrMarkdownToolMessage = (message) =>
  typeof message == "object" &&
  message.role === "tool" &&
  (message.format === "markdown" ||
    message.pluginResponse?.type === "markdown" ||
    message.format === "html" ||
    message.pluginResponse?.type === "html" ||
    message.pluginResponse?.type === "render_markdown" ||
    message.pluginResponse?.type === "render_html");

export const latestDate = (items) =>
  Lodash.default.maxBy(items.filter(Boolean), (date) =>
    new Date(date).getTime(),
  );

export const getLastMessageDate = (message) => {
  if (message?.type !== "tm_multi_responses") return message?.createdAt;
  const mapped = (message.responses || []).map(
    (response) => response.messages?.[response.messages.length - 1]?.createdAt,
  );
  return latestDate([message.createdAt, ...mapped]);
};

export function setPrimaryResponse({ historyMessages, responseID }) {
  return historyMessages.map((historyMessage) =>
    historyMessage.type !== "tm_multi_responses" ||
    historyMessage.primaryResponseID
      ? historyMessage
      : {
          ...historyMessage,
          primaryResponseID: responseID,
        },
  );
}
