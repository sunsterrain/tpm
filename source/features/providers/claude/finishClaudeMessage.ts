import type { Message } from "../../../shared/types";
import {
  buildAnthropicWebSearchCalls,
  mergeTextContentsWithCitations,
  transformAnthropicCodeExecution,
} from "./ClaudeRequestAdapter.ts";
import { downloadClaudeOutputFiles } from "./downloadClaudeOutputFiles.ts";

/** OpenRouter lists the tools it ran itself; those must not be run again here. */
export function removeOpenRouterTools(message: Message) {
  if (Array.isArray(message.content)) {
    message.content = message.content.filter(
      (item) =>
        !(
          (item.type === "tool_use" || item.type === "server_tool_use") &&
          item.name?.startsWith("openrouter:")
        ),
    );
  }
}

/** The message to show when Claude declined to answer. */
export function getRefusalMessage(message: Message) {
  const trimmed = message.stop_details?.explanation?.trim();
  return [
    "Claude declined this request because it triggered a safety classifier. Please try again or switch to another model.",
    trimmed ? `Details: ${trimmed}` : null,
  ]
    .filter(Boolean)
    .join(" ");
}

/** Turns Claude's content blocks into the text, tool calls, searches and files the chat stores. */
export async function finishClaudeMessage({
  message,
  providerTools,
  endpoint,
  headers,
}: {
  message: any;
  providerTools: any[] | undefined;
  endpoint: string | URL | undefined;
  headers: Record<string, any>;
}) {
  const toolUseBlocks =
    Array.isArray(message.content) &&
    message.content.filter((item: any) => item.type === "tool_use");
  if (toolUseBlocks?.length) {
    const remainingContent = message.content!.filter((item: any) => item.type !== "tool_use");
    message.content = remainingContent.length ? remainingContent : "";
    const filteredToolUseBlocks = toolUseBlocks.filter(
      (toolUseBlock: any) => typeof toolUseBlock.input_json_string != "string",
    );
    if (filteredToolUseBlocks.length) {
      message.tool_calls = filteredToolUseBlocks.map((toolUseBlock: any, index: number) => ({
        index,
        id: toolUseBlock.id,
        type: "function",
        function: {
          name: toolUseBlock.name,
          arguments: JSON.stringify(toolUseBlock.input),
        },
      }));
    }
  }
  const anthropicWebSearchCalls = buildAnthropicWebSearchCalls(message.content);
  if (anthropicWebSearchCalls) {
    message.webSearch = anthropicWebSearchCalls;
  }
  message.content = transformAnthropicCodeExecution(message.content);
  if (providerTools?.includes("PROVIDER_CODE_EXECUTION")) {
    const endpointContent = await downloadClaudeOutputFiles({
      content: message.content,
      endpoint: headers["x-target-endpoint"] || endpoint,
      headers,
    });
    if (endpointContent?.length) {
      message.content = [...message.content, ...endpointContent];
    }
  }
  const mergedTextContents = mergeTextContentsWithCitations(message.content);
  if (mergedTextContents) {
    message.content = mergedTextContents;
  }
}
