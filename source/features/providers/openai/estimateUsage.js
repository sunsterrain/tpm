import { getMessageText } from "../../chat/conversation/messageText.js";
import { estimateTokenCountMemoized } from "../../attachments/TextRangeExtractor.js";

/** Our own count, for providers that do not report usage while streaming. */
export function estimateUsage(content, contextMessages) {
  const estimatedTokenCount = estimateTokenCountMemoized(content);
  const promptTokens = estimateTokenCountMemoized(
    contextMessages.map((contextMessage) => getMessageText(contextMessage.content)).join("\n"),
  );
  return {
    completion_tokens: estimatedTokenCount,
    prompt_tokens: promptTokens,
    total_tokens: estimatedTokenCount + promptTokens,
  };
}
