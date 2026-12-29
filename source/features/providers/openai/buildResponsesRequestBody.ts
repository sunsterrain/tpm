import type { ProviderTool } from "../../../shared/types";
import type { Model } from "../../../shared/types";
import { resolveProviderTools, mergeByName } from "./OpenAIChatCompletionsAdapter.ts";
import { applyModelParameters } from "../applyModelParameters.ts";

const responsesParameterDefinitions = [
  {
    name: "temperature",
    keyName: "temperature",
    type: "number",
  },
  {
    name: "presencePenalty",
    keyName: "presence_penalty",
    type: "number",
  },
  {
    name: "frequencyPenalty",
    keyName: "frequency_penalty",
    type: "number",
  },
  {
    name: "topP",
    keyName: "top_p",
    type: "number",
  },
  {
    name: "maxTokens",
    keyName: "max_output_tokens",
    type: "number",
  },
  {
    name: "reasoningEffort",
    keyName: "reasoning.effort",
    type: "enum",
    options: ["low", "medium", "high"],
  },
];

/** The request body: input, tools and the parameters this model supports. The user's extra parameters win. */
export function buildResponsesRequestBody({
  model,
  modelInfo,
  thinkingOptions,
  supportsEncryptedReasoning,
  shouldStream,
  requestInput,
  shouldRunInBackground,
  runInBackground,
  usesFlexTier,
  functions,
  providerTools,
  providerToolDefinitions,
  temperature,
  presencePenalty,
  frequencyPenalty,
  topP,
  maxTokens,
  reasoningEffort,
  parameterDefinitions,
  parsedJson,
  extras,
  promptCachingEnabled,
}: {
  model: string | undefined;
  modelInfo: Model | undefined;
  thinkingOptions: Record<string, any> | undefined;
  supportsEncryptedReasoning: boolean;
  shouldStream: boolean | null | undefined;
  requestInput: (...args: any[]) => any;
  shouldRunInBackground: boolean | null | undefined;
  runInBackground: boolean;
  usesFlexTier: boolean;
  functions: any[] | undefined;
  providerTools: any[] | undefined;
  providerToolDefinitions: ProviderTool[];
  temperature: number | null | undefined;
  presencePenalty: any;
  frequencyPenalty: any;
  topP: number | null | undefined;
  maxTokens: any;
  reasoningEffort: string | undefined;
  parameterDefinitions: any[];
  parsedJson: any;
  extras: Record<string, any>;
  promptCachingEnabled: any;
}) {
  let body: any = {
    model,
    ...(modelInfo?.reasoningSupported || modelInfo?.thinkingSupported
      ? {
          reasoning: {
            summary: thinkingOptions ? "auto" : undefined,
          },
          include: supportsEncryptedReasoning ? ["reasoning.encrypted_content"] : [],
        }
      : {}),
    stream: shouldStream,
    input: requestInput,
    store: !!shouldRunInBackground || undefined,
    background: !!runInBackground || undefined,
    service_tier: usesFlexTier ? "flex" : undefined,
    ...(functions?.length || providerTools?.length
      ? {
          tools: [
            ...resolveProviderTools({
              providerTools,
              providerToolDefinitions,
              apiType: "openai-response-api",
            }),
            ...(functions || []).map((item) => {
              const type = item.type || "function";
              return type !== "function"
                ? {
                    ...item,
                    type,
                  }
                : {
                    ...item,
                    type,
                    strict: item.strict ?? false,
                  };
            }),
          ],
          tool_choice: "auto",
        }
      : {}),
  };
  applyModelParameters({
    body,
    modelParameters: {
      temperature,
      presencePenalty,
      frequencyPenalty,
      topP,
      maxTokens: parseInt(maxTokens),
      reasoningEffort,
    },
    parameterDefinitions: mergeByName(responsesParameterDefinitions, parameterDefinitions),
  });
  body = {
    ...body,
    ...parsedJson,
    ...extras,
    reasoning:
      parsedJson.reasoning || extras.reasoning
        ? {
            ...body.reasoning,
            ...parsedJson.reasoning,
            ...extras.reasoning,
          }
        : body.reasoning,
  };
  if (promptCachingEnabled === false) {
    body.prompt_cache_options = {
      mode: "explicit",
    };
  } else if (promptCachingEnabled === "extended") {
    body.prompt_cache_options = {
      ...body.prompt_cache_options,
      ttl: "12h",
    };
  }
  return body;
}
