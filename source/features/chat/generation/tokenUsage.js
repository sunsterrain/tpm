import { getModelPrice } from "../../models/modelPricingHelpers.js";
import { getLocalStorage } from "../../../services/storage/Storage.js";

export const accumulateTokenUsage = (
  modelPrice2 = {
    totalCostUSD: 0,
    totalTokens: 0,
    enhancedTokens: 0,
    enhancedCostUSD: 0,
    messageTokens: 0,
    messageCostUSD: 0,
  },
  message,
) => {
  try {
    const modelPrice = getModelPrice(message);
    return {
      totalCostUSD: modelPrice.totalCostUSD + (modelPrice2?.totalCostUSD || 0),
      totalTokens: modelPrice.totalTokens + (modelPrice2?.totalTokens || 0),
      totalCachedTokens:
        modelPrice.totalCachedTokens + (modelPrice2?.totalCachedTokens || 0),
      enhancedTokens:
        modelPrice.enhancedTokens + (modelPrice2?.enhancedTokens || 0),
      enhancedCostUSD:
        modelPrice.enhancedCostUSD + (modelPrice2?.enhancedCostUSD || 0),
      messageTokens:
        modelPrice.messageTokens + (modelPrice2?.messageTokens || 0),
      messageCostUSD:
        modelPrice.messageCostUSD + (modelPrice2?.messageCostUSD || 0),
      totalReasoningTokens:
        modelPrice.totalReasoningTokens +
        (modelPrice2?.totalReasoningTokens || 0),
      recordedAt: message.recordedAt,
    };
  } catch (error) {
    console.error("failed to update new token usage:", error);
    throw error;
  }
};

export const removeLegacyTokenUsage = async () => {
  getLocalStorage().removeItem("TM_useTokenUsage");
};
