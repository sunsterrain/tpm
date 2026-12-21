import { e7 } from "../ChatUtilities.jsx";
import { modelPricing } from "../ProviderCatalog.jsx";
export const getModelPrice = (e) => {
  let t = e.modelInfo?.pricePerMillionTokens?.prompt,
    r = e.modelInfo?.pricePerMillionTokens?.completion,
    o = e.modelInfo?.pricePerMillionTokens?.cache_creation,
    a = e.modelInfo?.pricePerMillionTokens?.cache_read,
    n = {
      prompt: "number" != typeof t ? 0 : t / 1e3,
      completion: "number" != typeof r ? 0 : r / 1e3,
      cache_creation: "number" != typeof o ? 0 : o / 1e3,
      cache_read: "number" != typeof a ? 0 : a / 1e3,
    },
    i = 0,
    p = 0,
    s = 0,
    u = 0,
    {
      completion_tokens = 0,
      prompt_tokens = 0,
      cache_creation_input_tokens = 0,
      extended_cache_creation_input_tokens = 0,
      cache_read_input_tokens = 0,
      thinking_tokens = 0,
    } = e.usage || {},
    f =
      completion_tokens +
      prompt_tokens +
      cache_creation_input_tokens +
      extended_cache_creation_input_tokens +
      cache_read_input_tokens +
      thinking_tokens,
    S = (({
      prompt_tokens: t,
      completion_tokens: r,
      cache_creation_input_tokens: o,
      extended_cache_creation_input_tokens: a,
      cache_read_input_tokens: i,
      thinking_tokens: p,
    }) => {
      if (modelPricing[e.model]?.costFunction)
        return (0, modelPricing[e.model].costFunction)({
          promptTokens: t,
          completionTokens: r,
          cacheCreationTokens: o,
          extendedCacheCreationTokens: a,
          cacheReadTokens: i,
          thinkingTokens: p,
          imageCompletionTokens: e.usage?.image_completion_tokens || 0,
          model: e.model,
        });
      let {
        prompt,
        completion,
        cache_creation = 0,
        cache_read = 0,
        extended_cache_creation = 0,
      } = modelPricing[e.model] || n;
      return (
        (t * prompt) / 1e3 +
        (r * completion) / 1e3 +
        (o * cache_creation) / 1e3 +
        (a * extended_cache_creation) / 1e3 +
        (i * cache_read) / 1e3
      );
    })({
      prompt_tokens,
      completion_tokens,
      cache_creation_input_tokens,
      extended_cache_creation_input_tokens,
      cache_read_input_tokens,
      thinking_tokens,
    }),
    y = e.usage?.completion_tokens_details?.reasoning_tokens || 0;
  if ("message" === e.type) {
    i += f;
    p += S;
  } else {
    s += f;
    u += S;
  }
  return e7({
    totalCostUSD: S,
    totalTokens: f,
    totalCachedTokens: cache_read_input_tokens,
    enhancedTokens: s,
    enhancedCostUSD: u,
    messageTokens: i,
    messageCostUSD: p,
    totalReasoningTokens: y,
  });
};
