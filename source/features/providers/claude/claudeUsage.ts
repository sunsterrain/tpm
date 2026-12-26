import type { Message } from "../../../shared/types";
import { getMessageText } from "../../chat/conversation/messageText.ts";
import { estimateTokenCountMemoized } from "../../attachments/TextRangeExtractor.ts";

/** Token counts of a streamed answer, estimated where Claude did not send them. */
export function getStreamedUsage(streamedMessage: any, contextMessages: Message[]) {
  const output_tokens =
    streamedMessage.usage?.output_tokens || estimateTokenCountMemoized(streamedMessage.content);
  const input_tokens =
    streamedMessage.usage?.input_tokens ||
    estimateTokenCountMemoized(
      contextMessages.map((item: any) => getMessageText(item.content)).join("\n"),
    );
  const ephemeral_1h_input_tokens =
    streamedMessage.usage?.cache_creation?.ephemeral_1h_input_tokens || 0;
  const cacheCreationInputTokens =
    (streamedMessage.usage?.cache_creation_input_tokens || 0) - ephemeral_1h_input_tokens;
  const cachedInputTokens = streamedMessage.usage?.cache_read_input_tokens || 0;
  return {
    completion_tokens: output_tokens,
    prompt_tokens: input_tokens,
    cache_creation_input_tokens: cacheCreationInputTokens,
    extended_cache_creation_input_tokens: ephemeral_1h_input_tokens,
    cache_read_input_tokens: cachedInputTokens,
    total_tokens:
      output_tokens +
      input_tokens +
      cacheCreationInputTokens +
      ephemeral_1h_input_tokens +
      cachedInputTokens,
  };
}

/** Token counts of an answer that came in one piece. */
export function getUsage(json: Record<string, any>) {
  const ephemeral_1h_input_tokens = json.usage?.cache_creation?.ephemeral_1h_input_tokens || 0;
  const cacheCreationInputTokens =
    (json.usage?.cache_creation_input_tokens || 0) - ephemeral_1h_input_tokens;
  const cache_read_input_tokens = json.usage?.cache_read_input_tokens || 0;
  return {
    completion_tokens: json.usage?.output_tokens,
    prompt_tokens: json.usage?.input_tokens,
    cache_creation_input_tokens: cacheCreationInputTokens,
    cache_read_input_tokens,
    extended_cache_creation_input_tokens: ephemeral_1h_input_tokens,
    total_tokens:
      json.usage?.output_tokens +
      json.usage?.input_tokens +
      cacheCreationInputTokens +
      ephemeral_1h_input_tokens +
      cache_read_input_tokens,
  };
}
