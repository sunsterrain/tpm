import type { Model } from "../../../shared/types";
import { applyModelParameters } from "../applyModelParameters.ts";
import { mergeByName } from "../openai/OpenAIChatCompletionsAdapter.ts";
import {
  REASONING_EFFORT_RATIOS,
  GEMINI_MAX_THINKING_BUDGET,
  GEMINI_MIN_THINKING_BUDGET,
} from "../../../shared/constants/ApplicationConstants.ts";

function getThinkingBudget({
  reasoningEffort,
  maxTokens,
  modelInfo,
}: {
  reasoningEffort: string | undefined;
  maxTokens: any;
  modelInfo: any;
}) {
  const effortRatio = reasoningEffort ? REASONING_EFFORT_RATIOS[reasoningEffort] : 0;
  if (effortRatio === 0) return 0;
  const maxOutputTokens = parseInt(maxTokens) || modelInfo.maxOutputTokens;
  return maxOutputTokens && effortRatio
    ? Math.max(
        Math.min(Math.trunc(effortRatio * maxOutputTokens), GEMINI_MAX_THINKING_BUDGET),
        GEMINI_MIN_THINKING_BUDGET,
      )
    : null;
}

const geminiParameterDefinitions = [
  {
    name: "temperature",
    keyName: "generationConfig.temperature",
    type: "number",
  },
  {
    name: "topP",
    keyName: "generationConfig.topP",
    type: "number",
  },
  {
    name: "topK",
    keyName: "generationConfig.topK",
    type: "number",
  },
  {
    name: "maxTokens",
    keyName: "generationConfig.maxOutputTokens",
    type: "number",
  },
  {
    name: "reasoningEffort",
    keyName: "generationConfig.thinkingConfig.thinkingLevel",
    type: "enum",
    options: ["low", "high"],
  },
  {
    name: "imageSize",
    keyName: "generationConfig.imageConfig.imageSize",
    type: "enum",
    options: ["1K", "2K", "4K"],
  },
];

/** The full request body: contents, tools and the parameters this model supports. */
export function buildGeminiBody({
  modelInfo,
  systemInstructionOrNone,
  contents,
  tools,
  thinkingOptions,
  safetySettings,
  parsedJson,
  extras,
  temperature,
  topP,
  topK,
  maxTokens,
  reasoningEffort,
  imageSize,
  parameterDefinitions,
}: {
  modelInfo: Model | undefined;
  systemInstructionOrNone: { parts: { text: string | null | undefined }[] } | undefined;
  contents: any[];
  tools: any[] | undefined;
  thinkingOptions: Record<string, any> | undefined;
  safetySettings: ArrayLike<unknown> | Record<string, unknown> | undefined;
  parsedJson: any;
  extras: Record<string, any>;
  temperature: number | null | undefined;
  topP: number | null | undefined;
  topK: number | undefined;
  maxTokens: number | undefined;
  reasoningEffort: string | undefined;
  imageSize: any;
  parameterDefinitions: any[];
}) {
  const body = {
    system_instruction:
      modelInfo!.systemMessageSupported !== false ? systemInstructionOrNone : undefined,
    contents,
    tools,
    toolConfig:
      tools?.length && modelInfo?.mixedToolsSupported
        ? {
            includeServerSideToolInvocations: true,
          }
        : undefined,
    generationConfig: {
      ...(modelInfo!.responseModalitiesSupported
        ? {
            responseModalities: ["Text", "Image"],
          }
        : {}),
      ...(modelInfo!.thinkingSupported
        ? {
            thinkingConfig: {
              includeThoughts: !!thinkingOptions?.enabled,
            },
          }
        : {}),
    },
    safetySettings: safetySettings
      ? Object.entries(safetySettings).map(([category, safetySetting]) => ({
          category,
          threshold: safetySetting,
        }))
      : undefined,
    ...parsedJson,
    ...extras,
  };
  applyModelParameters({
    body,
    modelParameters: {
      temperature,
      topP,
      topK,
      maxTokens,
      reasoningEffort,
      imageSize,
    },
    parameterDefinitions: mergeByName(geminiParameterDefinitions, parameterDefinitions),
    parameterTransformers: {
      geminiThinkingBugdet: ({ parameterDefinition }: { parameterDefinition: any }) => {
        const thinkingBudget = getThinkingBudget({ reasoningEffort, maxTokens, modelInfo });
        return typeof thinkingBudget == "number"
          ? {
              keyName:
                parameterDefinition.keyName ||
                "generationConfig.thinkingConfig.thinkingBudgetTokens",
              value: thinkingBudget,
            }
          : null;
      },
    },
  });
  return body;
}
