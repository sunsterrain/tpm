import { e7 } from "../ChatUtilities.jsx";
import { modelPricing } from "../ProviderCatalog.jsx";
export const getModelPrice = (value) => {
  const prompt = value.modelInfo?.pricePerMillionTokens?.prompt;
  const completion = value.modelInfo?.pricePerMillionTokens?.completion;
  const cache_creation = value.modelInfo?.pricePerMillionTokens?.cache_creation;
  const cache_read = value.modelInfo?.pricePerMillionTokens?.cache_read;
  const options = {
    prompt: typeof prompt != "number" ? 0 : prompt / 1e3,
    completion: typeof completion != "number" ? 0 : completion / 1e3,
    cache_creation:
      typeof cache_creation != "number" ? 0 : cache_creation / 1e3,
    cache_read: typeof cache_read != "number" ? 0 : cache_read / 1e3,
  };
  let number = 0;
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
  } = value.usage || {};
  const amount =
    completion_tokens +
    prompt_tokens +
    cache_creation_input_tokens +
    extended_cache_creation_input_tokens +
    cache_read_input_tokens +
    thinking_tokens;
  const totalCostUSD = (({
    prompt_tokens,
    completion_tokens,
    cache_creation_input_tokens,
    extended_cache_creation_input_tokens,
    cache_read_input_tokens,
    thinking_tokens,
  }) => {
    if (modelPricing[value.model]?.costFunction)
      return (0, modelPricing[value.model].costFunction)({
        promptTokens: prompt_tokens,
        completionTokens: completion_tokens,
        cacheCreationTokens: cache_creation_input_tokens,
        extendedCacheCreationTokens: extended_cache_creation_input_tokens,
        cacheReadTokens: cache_read_input_tokens,
        thinkingTokens: thinking_tokens,
        imageCompletionTokens: value.usage?.image_completion_tokens || 0,
        model: value.model,
      });
    const {
      prompt,
      completion,
      cache_creation = 0,
      cache_read = 0,
      extended_cache_creation = 0,
    } = modelPricing[value.model] || options;
    return (
      (prompt_tokens * prompt) / 1e3 +
      (completion_tokens * completion) / 1e3 +
      (cache_creation_input_tokens * cache_creation) / 1e3 +
      (extended_cache_creation_input_tokens * extended_cache_creation) / 1e3 +
      (cache_read_input_tokens * cache_read) / 1e3
    );
  })({
    prompt_tokens,
    completion_tokens,
    cache_creation_input_tokens,
    extended_cache_creation_input_tokens,
    cache_read_input_tokens,
    thinking_tokens,
  });
  const reasoning_tokens =
    value.usage?.completion_tokens_details?.reasoning_tokens || 0;
  if (value.type === "message") {
    number += amount;
    messageCostUSD += totalCostUSD;
  } else {
    enhancedTokens += amount;
    enhancedCostUSD += totalCostUSD;
  }
  return e7({
    totalCostUSD,
    totalTokens: amount,
    totalCachedTokens: cache_read_input_tokens,
    enhancedTokens,
    enhancedCostUSD,
    messageTokens: number,
    messageCostUSD,
    totalReasoningTokens: reasoning_tokens,
  });
};
