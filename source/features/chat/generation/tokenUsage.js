// @ts-check
/** @typedef {import("../../../shared/types").TokenUsage} TokenUsage */
/** @typedef {import("../../../shared/types").UsageRecord} UsageRecord */

import { getModelPrice } from "../../models/modelPricingHelpers.js";
import { getLocalStorage } from "../../../services/storage/Storage.js";

/** Adds one request to the running totals. @param {TokenUsage | undefined} previousUsage @param {UsageRecord} message @returns {TokenUsage} */
export const accumulateTokenUsage = (
  previousUsage = {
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
      totalCostUSD: modelPrice.totalCostUSD + (previousUsage?.totalCostUSD || 0),
      totalTokens: modelPrice.totalTokens + (previousUsage?.totalTokens || 0),
      totalCachedTokens: modelPrice.totalCachedTokens + (previousUsage?.totalCachedTokens || 0),
      enhancedTokens: modelPrice.enhancedTokens + (previousUsage?.enhancedTokens || 0),
      enhancedCostUSD: modelPrice.enhancedCostUSD + (previousUsage?.enhancedCostUSD || 0),
      messageTokens: modelPrice.messageTokens + (previousUsage?.messageTokens || 0),
      messageCostUSD: modelPrice.messageCostUSD + (previousUsage?.messageCostUSD || 0),
      totalReasoningTokens:
        modelPrice.totalReasoningTokens + (previousUsage?.totalReasoningTokens || 0),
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
