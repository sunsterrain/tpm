import type { ContentPart, Message, ToolCall } from "../../../shared/types";
import { tryParseJson } from "../../../shared/utils/data.ts";
import * as Lodash from "lodash";

/** The id of the last code execution container that has not expired, so Claude can go on using it. */
export function getContainer({
  messages,
  providerTools,
}: {
  messages: Message[] | undefined;
  providerTools: any[] | undefined;
}) {
  if (!providerTools?.includes("PROVIDER_CODE_EXECUTION") || !Array.isArray(messages)) return null;
  for (const item of [...messages].reverse()) {
    if (item?.role !== "assistant") continue;
    const id = item?.container?.id;
    const expires_at = item?.container?.expires_at;
    if (!id || !expires_at) continue;
    const expiresAtTime = Date.parse(expires_at);
    if (Number.isNaN(expiresAtTime) || expiresAtTime <= Date.now()) break;
    return id;
  }
  return null;
}

/** Claude expects the user to speak first: put a greeting in front when the history starts with the assistant. */
export function ensureFirstMessageIsFromUser(allMessages: Message[]) {
  const matchingMessage = allMessages.find((item) => item.role !== "system");
  if (!matchingMessage) return allMessages;
  const matchingMessages = allMessages.filter((item) => item.role === "system");
  return matchingMessage.role === "assistant"
    ? [
        ...matchingMessages,
        {
          role: "user",
          content: "Hello",
        },
        ...allMessages.filter((item) => item.role !== "system"),
      ]
    : allMessages;
}

/** Rewrites tool results, tool calls and earlier thinking the way Claude's API expects them. */
export function convertToolsAndThinking(
  contextMessages: Message[],
  thinkingSupported: boolean | string | undefined,
) {
  return contextMessages
    .map((contextMessage: Message) => {
      if (contextMessage.role === "tool")
        return {
          role: "user",
          content: [
            {
              type: "tool_result",
              tool_use_id: contextMessage.tool_call_id,
              content: contextMessage.content,
              ...(contextMessage.format === "error"
                ? {
                    is_error: true,
                  }
                : {}),
            },
          ],
        };
      if (contextMessage.tool_calls?.length) {
        const toolUseBlocks = contextMessage.tool_calls.map((tool_call: ToolCall) => ({
          type: "tool_use",
          id: tool_call.id,
          name: tool_call.function.name,
          input: tryParseJson(tool_call.function.arguments),
        }));
        return {
          role: contextMessage.role,
          content: [
            ...(Array.isArray(contextMessage.content)
              ? contextMessage.content
              : [
                  {
                    type: "text",
                    text: contextMessage.content,
                  },
                ]),
            ...toolUseBlocks,
          ].filter((item: any) => item.type !== "text" || (item.text || "").trim()),
        };
      }
      return contextMessage;
    })
    .map((contextMessage: any) =>
      Array.isArray(contextMessage.content)
        ? {
            ...contextMessage,
            content: contextMessage.content
              .map((contentPart: ContentPart) =>
                contentPart.type === "thinking"
                  ? thinkingSupported && contentPart.signature?.trim()
                    ? Lodash.default.pick(contentPart, ["type", "signature", "thinking"])
                    : null
                  : contentPart,
              )
              .filter(Boolean),
          }
        : contextMessage,
    )
    .filter(
      (contextMessage: Message) =>
        !Array.isArray(contextMessage.content) || contextMessage.content.length !== 0,
    );
}

/** Claude rejects tool blocks in the history when the request offers no tools. */
export function removeToolBlocks(claudeMessages: Message[]) {
  return claudeMessages
    .map((message: Message) => {
      if (
        Array.isArray(message.content) &&
        message.content.some(
          (contentPart: ContentPart) =>
            contentPart.type === "tool_use" || contentPart.type === "tool_result",
        )
      ) {
        const remainingContent = message.content.filter(
          (contentPart: ContentPart) =>
            contentPart.type !== "tool_use" && contentPart.type !== "tool_result",
        );
        return remainingContent.length
          ? {
              ...message,
              content: remainingContent,
            }
          : null;
      }
      return message;
    })
    .filter(Boolean);
}
