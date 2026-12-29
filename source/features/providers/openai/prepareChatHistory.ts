import type { ContentPart, Message, Model, ToolCall } from "../../../shared/types";
import { SYNCABLE_BLOCK_TYPES } from "../../../shared/constants/ApplicationConstants.ts";
import lodash from "lodash";
import { removeUnsupportedParts } from "./removeUnsupportedParts.ts";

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
export function prepareChatHistory(messages: Message[], modelInfo: Model) {
  return messages
    .filter((message: Message) => SUPPORTED_ROLES.includes(message.role))
    .map((message: Message) =>
      message.tool_calls
        ? {
            ...message,
            tool_calls: message.tool_calls.map((tool_call: ToolCall) =>
              lodash.omit(tool_call, [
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
    .map((message: Message) => removeUnsupportedParts(message, SUPPORTED_PART_TYPES))
    .map((message: Message) => {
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
    .map((message: Message) =>
      message.role === "system" && modelInfo.systemMessageSupported === false
        ? {
            ...message,
            role: "user",
          }
        : message,
    );
}
