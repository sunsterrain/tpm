import type { ContentPart, Message, Model, ToolCall } from "../../../shared/types";
import * as Lodash from "lodash";
import { SYNCABLE_BLOCK_TYPES } from "../../../shared/constants/ApplicationConstants.ts";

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
    .map((item: any) =>
      item.tool_calls
        ? {
            ...item,
            tool_calls: item.tool_calls.map((tool_call: ToolCall) =>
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
    .map((item: any) => {
      if (Array.isArray(item.content)) {
        const supportedParts = item.content.filter((part: ContentPart) =>
          supportedContentTypes.includes(part.type),
        );
        if (supportedParts.length !== item.content.length) {
          console.warn(
            `Some content in the message is not supported: ${item.content
              .filter((part: ContentPart) => !supportedContentTypes.includes(part.type))
              .map((part: ContentPart) => part.type)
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
    .map((item: any) =>
      item.role === "system" && modelInfo.systemMessageSupported === false
        ? {
            ...item,
            role: "user",
          }
        : item,
    );
}
