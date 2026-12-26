import type { Model } from "../../../shared/types";
import {
  resolveProviderTools,
  mergeByName,
  openAIChatParameterDefinitions,
} from "./OpenAIChatCompletionsAdapter.ts";
import { applyModelParameters } from "../applyModelParameters.ts";

/** The request body: messages, tools and the parameters this model supports. The user's extra parameters win. */
export function buildOpenAIRequestBody({
  endpoint,
  model,
  modelInfo,
  stream,
  requestMessages,
  functions,
  providerTools,
  providerToolDefinitions,
  modelParameters,
  parameterDefinitions,
  extraParameters,
  extras,
}: {
  endpoint: any;
  model: any;
  modelInfo: any;
  stream: any;
  requestMessages: (...args: any[]) => any;
  functions: any;
  providerTools: any;
  providerToolDefinitions: any;
  modelParameters: any;
  parameterDefinitions: any;
  extraParameters: any;
  extras: Record<string, any>;
}) {
  const body = {
    model,
    stream,
    ...(modelInfo.hasStreamUsageReport &&
    stream &&
    endpoint === "https://api.openai.com/v1/chat/completions"
      ? {
          stream_options: {
            include_usage: true,
          },
        }
      : {}),
    messages: requestMessages,
    ...(functions?.length || providerTools?.length
      ? {
          tools: [
            ...resolveProviderTools({
              providerTools,
              providerToolDefinitions,
              apiType: "openai",
            }),
            ...(functions || []).map((item: any) => {
              const { annotations, ...rest } = item;
              return {
                type: "function",
                function: rest,
              };
            }),
          ],
          tool_choice: "auto",
        }
      : {}),
  };
  applyModelParameters({
    body,
    modelParameters,
    parameterDefinitions: mergeByName(openAIChatParameterDefinitions, parameterDefinitions),
  });
  return { ...body, ...extraParameters, ...extras };
}
