import type { UsageRecord } from "../../shared/types";
import { modelPricing } from "./catalog/modelPricingTable.ts";
import { roundTokenUsage } from "../chat/generation/tokenUsageHelpers.ts";

/** Works out what one request cost. */
export const getModelPrice = (usage: UsageRecord) => {
  const prompt = usage.modelInfo?.pricePerMillionTokens?.prompt;
  const completion = usage.modelInfo?.pricePerMillionTokens?.completion;
  const cache_creation = usage.modelInfo?.pricePerMillionTokens?.cache_creation;
  const cache_read = usage.modelInfo?.pricePerMillionTokens?.cache_read;
  const pricePerToken = {
    prompt: typeof prompt != "number" ? 0 : prompt / 1000,
    completion: typeof completion != "number" ? 0 : completion / 1000,
    cache_creation: typeof cache_creation != "number" ? 0 : cache_creation / 1000,
    cache_read: typeof cache_read != "number" ? 0 : cache_read / 1000,
  };
  let messageTokens = 0;
  let messageCostUSD = 0;
  let enhancedTokens = 0;
  let enhancedCostUSD = 0;
  const {
    completion_tokens = 0,
    prompt_tokens = 0,
    cache_creation_input_tokens = 0,
    extended_cache_creation_input_tokens = 0,
    cache_read_input_tokens = 0,
    thinking_tokens = 0,
  } = usage.usage || {};
  const totalTokens =
    completion_tokens +
    prompt_tokens +
    cache_creation_input_tokens +
    extended_cache_creation_input_tokens +
    cache_read_input_tokens +
    thinking_tokens;
  const calculateTokenCost = ({
    prompt_tokens,
    completion_tokens,
    cache_creation_input_tokens,
    extended_cache_creation_input_tokens,
    cache_read_input_tokens,
    thinking_tokens,
  }: {
    prompt_tokens: number;
    completion_tokens: number;
    cache_creation_input_tokens: number;
    extended_cache_creation_input_tokens: number;
    cache_read_input_tokens: number;
    thinking_tokens: number;
  }) => {
    if (modelPricing[usage.model!]?.costFunction) {
      return modelPricing[usage.model!].costFunction({
        promptTokens: prompt_tokens,
        completionTokens: completion_tokens,
        cacheCreationTokens: cache_creation_input_tokens,
        extendedCacheCreationTokens: extended_cache_creation_input_tokens,
        cacheReadTokens: cache_read_input_tokens,
        thinkingTokens: thinking_tokens,
        imageCompletionTokens: usage.usage?.image_completion_tokens || 0,
        model: usage.model,
      });
    }
    const {
      prompt,
      completion,
      cache_creation = 0,
      cache_read = 0,
      extended_cache_creation = 0,
    } = modelPricing[usage.model!] || pricePerToken;
    return (
      (prompt_tokens * prompt) / 1000 +
      (completion_tokens * completion) / 1000 +
      (cache_creation_input_tokens * cache_creation) / 1000 +
      (extended_cache_creation_input_tokens * extended_cache_creation) / 1000 +
      (cache_read_input_tokens * cache_read) / 1000
    );
  };
  const totalCostUSD = calculateTokenCost({
    prompt_tokens,
    completion_tokens,
    cache_creation_input_tokens,
    extended_cache_creation_input_tokens,
    cache_read_input_tokens,
    thinking_tokens,
  });
  const reasoning_tokens = usage.usage?.completion_tokens_details?.reasoning_tokens || 0;
  if (usage.type === "message") {
    messageTokens += totalTokens;
    messageCostUSD += totalCostUSD;
  } else {
    enhancedTokens += totalTokens;
    enhancedCostUSD += totalCostUSD;
  }
  return roundTokenUsage({
    totalCostUSD,
    totalTokens,
    totalCachedTokens: cache_read_input_tokens,
    enhancedTokens,
    enhancedCostUSD,
    messageTokens,
    messageCostUSD,
    totalReasoningTokens: reasoning_tokens,
  });
};
