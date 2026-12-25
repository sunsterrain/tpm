import {
  resolveProviderTools,
  mergeByName,
  openAIChatParameterDefinitions,
} from "./OpenAIChatCompletionsAdapter.js";
import { applyModelParameters } from "../applyModelParameters.js";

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
            ...(functions || []).map((item) => {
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
