import { getModelPrice } from "../getModelPrice.jsx";
export let estimatePromptCostUSD = (value2, value3, value4) =>
  getModelPrice({
    usage: {
      prompt_tokens: value2,
    },
    model: value3,
    modelInfo: value4,
  }).totalCostUSD;
