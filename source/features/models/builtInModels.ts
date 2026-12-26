import { providerModels } from "../providers/providerModels.ts";
import { openAIReasoningModels } from "./catalog/openAIReasoningModels.ts";
import { openAIGpt5Models } from "./catalog/openAIGpt5Models.ts";
import { openAIGpt6Models } from "./catalog/openAIGpt6Models.ts";
import { anthropicModels } from "./catalog/anthropicModels.ts";
import { openAIGpt4Models } from "./catalog/openAIGpt4Models.ts";
import { googleModels } from "./catalog/googleModels.ts";
import { googleGemini2Models } from "./catalog/googleGemini2Models.ts";
import { googleGemini1Models } from "./catalog/googleGemini1Models.ts";
import { openAILegacyModels } from "./catalog/openAILegacyModels.ts";
import { anthropicLegacyModels } from "./catalog/anthropicLegacyModels.ts";

export const builtInModels: Record<string, any> = {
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
