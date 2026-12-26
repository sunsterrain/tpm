import * as Lodash from "lodash";
import { SYNCABLE_BLOCK_TYPES } from "../../../shared/constants/ApplicationConstants.js";

/** Leaves out what the Responses API does not know: other roles, our own tool call fields and unsupported content. */
export function prepareResponsesHistory(messages, modelInfo) {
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
    .filter((message) => allowedRoles.includes(message.role))
    .map((message) => ({
      ...message,
      type: undefined,
    }))
    .map((item) =>
      item.tool_calls
        ? {
            ...item,
            tool_calls: item.tool_calls.map((tool_call) =>
              Lodash.default.omit(tool_call, [
                "index",
                "pluginUUID",
                "pluginFunctionID",
                "thoughtSignature",
              ]),
            ),
          }
        : item,
    )
    .map((item) => {
      if (Array.isArray(item.content)) {
        const supportedParts = item.content.filter((part) =>
          supportedContentTypes.includes(part.type),
        );
        if (supportedParts.length !== item.content.length) {
          console.warn(
            `Some content in the message is not supported: ${item.content
              .filter((part) => !supportedContentTypes.includes(part.type))
              .map((part) => part.type)
              .join(", ")}`,
          );
        }
        return {
          ...item,
          content: supportedParts,
        };
      }
      return item;
    })
    .map((item) =>
      item.role === "system" && modelInfo.systemMessageSupported === false
        ? {
            ...item,
            role: "user",
          }
        : item,
    );
}
