import type { Model } from "../../shared/types";
import { getModelPrice } from "./modelPricingHelpers.ts";

export const estimatePromptCostUSD = (estimatedTokens: any, model: any, modelInfo: Model) =>
  getModelPrice({
    usage: {
      prompt_tokens: estimatedTokens,
    },
    model,
    modelInfo,
  }).totalCostUSD;
