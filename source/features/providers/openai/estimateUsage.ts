import type { Message } from "../../../shared/types";
import { getMessageText } from "../../chat/conversation/messageText.ts";
import { estimateTokenCountMemoized } from "../../attachments/TextRangeExtractor.ts";

/** Our own count, for providers that do not report usage while streaming. */
export function estimateUsage(content: string, contextMessages: Message[]) {
  const estimatedTokenCount = estimateTokenCountMemoized(content);
  const promptTokens = estimateTokenCountMemoized(
    contextMessages
      .map((contextMessage: Message) => getMessageText(contextMessage.content))
      .join("\n"),
  );
  return {
    completion_tokens: estimatedTokenCount,
    prompt_tokens: promptTokens,
    total_tokens: estimatedTokenCount + promptTokens,
  };
}
