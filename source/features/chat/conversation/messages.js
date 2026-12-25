// @ts-check
/** @typedef {import("../../../shared/types").Message} Message */
/** @typedef {import("../../../shared/types").ToolCall} ToolCall */
/** @typedef {import("../../../shared/types").DateValue} DateValue */

import * as Lodash from "lodash";

/** Reads tool calls in any of the formats the providers use. @param {Message | null} [message] @returns {ToolCall[]} */
export const getToolCallsFromMessage = (message) => {
  if (!message) return [];
  const function_call = message.function_call || message.tool_calls;
  const toolUseBlock = Array.isArray(message.content)
    ? message.content.find((item) => item.type === "tool_use")
    : undefined;
  if (!function_call && !toolUseBlock) return [];
  if (function_call)
    return message.function_call
      ? [
          {
            id: "",
            type: "function",
            function: message.function_call,
          },
        ]
      : message.tool_calls || [];
  // The provider is still sending the arguments.
  if (!toolUseBlock || typeof toolUseBlock.input_json_string == "string") return [];
  return [
    {
      id: toolUseBlock.id || "",
      index: 0,
      type: "function",
      function: {
        name: toolUseBlock.name || "",
        arguments: JSON.stringify(toolUseBlock.input),
      },
    },
  ];
};

/** @param {Message} message */
export const isHtmlOrMarkdownToolMessage = (message) =>
  typeof message == "object" &&
  message.role === "tool" &&
  (message.format === "markdown" ||
    message.pluginResponse?.type === "markdown" ||
    message.format === "html" ||
    message.pluginResponse?.type === "html" ||
    message.pluginResponse?.type === "render_markdown" ||
    message.pluginResponse?.type === "render_html");

/** @param {Array<DateValue | null | undefined>} items */
export const latestDate = (items) =>
  Lodash.default.maxBy(items.filter(Boolean), (date) => new Date(date).getTime());

/** @param {Message} [message] @returns {DateValue | undefined} */
export const getLastMessageDate = (message) => {
  if (message?.type !== "tm_multi_responses") return message?.createdAt;
  const responseDates = (message.responses || []).map(
    (response) => response.messages?.[response.messages.length - 1]?.createdAt,
  );
  return latestDate([message.createdAt, ...responseDates]);
};

export function setPrimaryResponse({ historyMessages, responseID }) {
  return historyMessages.map((historyMessage) =>
    historyMessage.type !== "tm_multi_responses" || historyMessage.primaryResponseID
      ? historyMessage
      : {
          ...historyMessage,
          primaryResponseID: responseID,
        },
  );
}
