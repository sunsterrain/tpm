import { e7 } from "../ChatUtilities.jsx";
import { modelPricing } from "../ProviderCatalog.jsx";
export const getModelPrice = (value) => {
  let prompt2 = value.modelInfo?.pricePerMillionTokens?.prompt,
    completion2 = value.modelInfo?.pricePerMillionTokens?.completion,
    cache_creation2 = value.modelInfo?.pricePerMillionTokens?.cache_creation,
    cache_read2 = value.modelInfo?.pricePerMillionTokens?.cache_read,
    options = {
      prompt: typeof prompt2 != "number" ? 0 : prompt2 / 1e3,
      completion: typeof completion2 != "number" ? 0 : completion2 / 1e3,
      cache_creation:
        typeof cache_creation2 != "number" ? 0 : cache_creation2 / 1e3,
      cache_read: typeof cache_read2 != "number" ? 0 : cache_read2 / 1e3,
    },
    number = 0,
    number2 = 0,
    number3 = 0,
    number4 = 0,
    {
      completion_tokens = 0,
      prompt_tokens = 0,
      cache_creation_input_tokens = 0,
      extended_cache_creation_input_tokens = 0,
      cache_read_input_tokens = 0,
      thinking_tokens = 0,
    } = value.usage || {},
    amount =
      completion_tokens +
      prompt_tokens +
      cache_creation_input_tokens +
      extended_cache_creation_input_tokens +
      cache_read_input_tokens +
      thinking_tokens,
    value2 = (({
      prompt_tokens: prompt_tokens2,
      completion_tokens: completion_tokens2,
      cache_creation_input_tokens: cache_creation_input_tokens2,
      extended_cache_creation_input_tokens:
        extended_cache_creation_input_tokens2,
      cache_read_input_tokens: cache_read_input_tokens2,
      thinking_tokens: thinking_tokens2,
    }) => {
      if (modelPricing[value.model]?.costFunction)
        return (0, modelPricing[value.model].costFunction)({
          promptTokens: prompt_tokens2,
          completionTokens: completion_tokens2,
          cacheCreationTokens: cache_creation_input_tokens2,
          extendedCacheCreationTokens: extended_cache_creation_input_tokens2,
          cacheReadTokens: cache_read_input_tokens2,
          thinkingTokens: thinking_tokens2,
          imageCompletionTokens: value.usage?.image_completion_tokens || 0,
          model: value.model,
        });
      let {
        prompt,
        completion,
        cache_creation = 0,
        cache_read = 0,
        extended_cache_creation = 0,
      } = modelPricing[value.model] || options;
      return (
        (prompt_tokens2 * prompt) / 1e3 +
        (completion_tokens2 * completion) / 1e3 +
        (cache_creation_input_tokens2 * cache_creation) / 1e3 +
        (extended_cache_creation_input_tokens2 * extended_cache_creation) /
          1e3 +
        (cache_read_input_tokens2 * cache_read) / 1e3
      );
    })({
      prompt_tokens,
      completion_tokens,
      cache_creation_input_tokens,
      extended_cache_creation_input_tokens,
      cache_read_input_tokens,
      thinking_tokens,
    }),
    reasoning_tokens =
      value.usage?.completion_tokens_details?.reasoning_tokens || 0;
  if (value.type === "message") {
    number += amount;
    number2 += value2;
  } else {
    number3 += amount;
    number4 += value2;
  }
  return e7({
    totalCostUSD: value2,
    totalTokens: amount,
    totalCachedTokens: cache_read_input_tokens,
    enhancedTokens: number3,
    enhancedCostUSD: number4,
    messageTokens: number,
    messageCostUSD: number2,
    totalReasoningTokens: reasoning_tokens,
  });
};
