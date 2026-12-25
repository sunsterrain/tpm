import { providerModels } from "../providers/providerModels.js";
import { openAIReasoningModels } from "./catalog/openAIReasoningModels.js";
import { openAIGpt5Models } from "./catalog/openAIGpt5Models.js";
import { openAIGpt6Models } from "./catalog/openAIGpt6Models.js";
import { anthropicModels } from "./catalog/anthropicModels.js";
import { openAIGpt4Models } from "./catalog/openAIGpt4Models.js";
import { googleModels } from "./catalog/googleModels.js";
import { googleGemini2Models } from "./catalog/googleGemini2Models.js";
import { googleGemini1Models } from "./catalog/googleGemini1Models.js";
import { openAILegacyModels } from "./catalog/openAILegacyModels.js";
import { anthropicLegacyModels } from "./catalog/anthropicLegacyModels.js";

export const builtInModels = {
  ...openAIReasoningModels,
  ...openAIGpt5Models,
  ...openAIGpt6Models,
  ...anthropicModels,
  ...openAIGpt4Models,
  ...googleModels,
  ...googleGemini2Models,
  ...googleGemini1Models,
  ...openAILegacyModels,
  ...anthropicLegacyModels,
  ...Object.fromEntries(providerModels.map((providerModel) => [providerModel.id, providerModel])),
};
