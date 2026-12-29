import * as Lodash from "lodash";
import type { DateValue, Message, ModelBranch } from "../../../shared/types";

/** Reads tool calls in any of the formats the providers use. */
export const getToolCallsFromMessage = (message: Message) => {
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

export const isHtmlOrMarkdownToolMessage = (message: Message) =>
  typeof message == "object" &&
  message.role === "tool" &&
  (message.format === "markdown" ||
    message.pluginResponse?.type === "markdown" ||
    message.format === "html" ||
    message.pluginResponse?.type === "html" ||
    message.pluginResponse?.type === "render_markdown" ||
    message.pluginResponse?.type === "render_html");

export const latestDate = (items: (string | number | Date | undefined)[]) =>
  Lodash.default.maxBy(items.filter(Boolean) as DateValue[], (date) => new Date(date).getTime());

export const getLastMessageDate = (message: Message) => {
  if (message?.type !== "tm_multi_responses") return message?.createdAt;
  const responseDates = (message.responses || []).map(
    (response: ModelBranch) => response.messages?.[response.messages.length - 1]?.createdAt,
  );
  return latestDate([message.createdAt, ...responseDates]);
};

export function setPrimaryResponse({
  historyMessages,
  responseID,
}: {
  historyMessages: Message[];
  responseID: string;
}) {
  return historyMessages.map((historyMessage: Message) =>
    historyMessage.type !== "tm_multi_responses" || historyMessage.primaryResponseID
      ? historyMessage
      : {
          ...historyMessage,
          primaryResponseID: responseID,
        },
  );
}
