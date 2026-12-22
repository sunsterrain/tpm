import { getModelPrice } from "../getModelPrice.jsx";
export const estimatePromptCostUSD = (estimatedTokens, model, modelInfo) =>
  getModelPrice({
    usage: {
      prompt_tokens: estimatedTokens,
    },
    model,
    modelInfo,
  }).totalCostUSD;
