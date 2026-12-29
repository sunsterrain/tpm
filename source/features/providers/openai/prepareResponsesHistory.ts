import type { ContentPart, Message, Model, ToolCall } from "../../../shared/types";
import lodash from "lodash";
import { SYNCABLE_BLOCK_TYPES } from "../../../shared/constants/ApplicationConstants.ts";
import { removeUnsupportedParts } from "./removeUnsupportedParts.ts";

/** Leaves out what the Responses API does not know: other roles, our own tool call fields and unsupported content. */
export function prepareResponsesHistory(messages: Message[], modelInfo: Model) {
  const supportedContentTypes = [
    "text",
    "image_url",
    "input_audio",
    "refusal",
    "audio",
    "file",
    ...SYNCABLE_BLOCK_TYPES,
  ];
  const allowedRoles = ["system", "user", "assistant", "function", "tool"];
  return messages
    .filter((message: Message) => allowedRoles.includes(message.role))
    .map((message: Message) => ({
      ...message,
      type: undefined,
    }))
    .map((item) =>
      item.tool_calls
        ? {
            ...item,
            tool_calls: item.tool_calls.map((tool_call: ToolCall) =>
              lodash.omit(tool_call, [
                "index",
                "pluginUUID",
                "pluginFunctionID",
                "thoughtSignature",
              ]),
            ),
          }
        : item,
    )
    .map((item) => removeUnsupportedParts(item, supportedContentTypes))
    .map((item: any) =>
      item.role === "system" && modelInfo.systemMessageSupported === false
        ? {
            ...item,
            role: "user",
          }
        : item,
    );
}
