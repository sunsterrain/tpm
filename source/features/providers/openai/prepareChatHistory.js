import { SYNCABLE_BLOCK_TYPES } from "../../../shared/constants/ApplicationConstants.js";
import * as Lodash from "lodash";

const SUPPORTED_ROLES = ["system", "user", "assistant", "function", "tool"];
const SUPPORTED_PART_TYPES = [
  "text",
  "image_url",
  "input_audio",
  "refusal",
  "audio",
  "file",
  ...SYNCABLE_BLOCK_TYPES,
];

/** Leaves out what a chat completions endpoint does not know: other roles, our own tool call fields and unsupported content. */
export function prepareChatHistory(messages, modelInfo) {
  return messages
    .filter((message) => SUPPORTED_ROLES.includes(message.role))
    .map((message) =>
      message.tool_calls
        ? {
            ...message,
            tool_calls: message.tool_calls.map((tool_call) =>
              Lodash.default.omit(tool_call, [
                "index",
                "pluginUUID",
                "pluginFunctionID",
                "thoughtSignature",
                "output_item_id",
                "call_id",
                "annotations",
              ]),
            ),
          }
        : message,
    )
    .map((message) => {
      if (Array.isArray(message.content)) {
        const supportedParts = message.content.filter((part) =>
          SUPPORTED_PART_TYPES.includes(part.type),
        );
        if (supportedParts.length !== message.content.length) {
          console.warn(
            `Some content in the message is not supported: ${message.content
              .filter((part) => !SUPPORTED_PART_TYPES.includes(part.type))
              .map((part) => part.type)
              .join(", ")}`,
          );
        }
        return {
          ...message,
          content: supportedParts,
        };
      }
      return message;
    })
    .map((message) => {
      if (Array.isArray(message.content) && message.content.length === 1) {
        const onlyPart = message.content[0];
        if (onlyPart.type === "text")
          return {
            ...message,
            content: onlyPart.text || "",
          };
      }
      return message;
    })
    .map((message) =>
      message.role === "system" && modelInfo.systemMessageSupported === false
        ? {
            ...message,
            role: "user",
          }
        : message,
    );
}
