import { getModelPrice } from "../getModelPrice.jsx";
export let accumulateTokenUsage = (
  value2 = {
    totalCostUSD: 0,
    totalTokens: 0,
    enhancedTokens: 0,
    enhancedCostUSD: 0,
    messageTokens: 0,
    messageCostUSD: 0,
  },
  value3,
) => {
  try {
    let modelPrice = getModelPrice(value3);
    return {
      totalCostUSD: modelPrice.totalCostUSD + (value2?.totalCostUSD || 0),
      totalTokens: modelPrice.totalTokens + (value2?.totalTokens || 0),
      totalCachedTokens:
        modelPrice.totalCachedTokens + (value2?.totalCachedTokens || 0),
      enhancedTokens: modelPrice.enhancedTokens + (value2?.enhancedTokens || 0),
      enhancedCostUSD:
        modelPrice.enhancedCostUSD + (value2?.enhancedCostUSD || 0),
      messageTokens: modelPrice.messageTokens + (value2?.messageTokens || 0),
      messageCostUSD: modelPrice.messageCostUSD + (value2?.messageCostUSD || 0),
      totalReasoningTokens:
        modelPrice.totalReasoningTokens + (value2?.totalReasoningTokens || 0),
      recordedAt: value3.recordedAt,
    };
  } catch (error) {
    console.error("failed to update new token usage:", error);
    throw error;
  }
};
