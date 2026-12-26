import { buildGeminiContents } from "./buildGeminiContents.js";
import { normalizeToolParametersSchema } from "./normalizeToolParametersSchema.js";
import { resolveProviderTools } from "../openai/OpenAIChatCompletionsAdapter.js";
import { MEMORY_COMMAND_FUNCTION_ID } from "../../agents/MemoryCommandRuntime.js";
import {
  SEARCH_KB_PLUGIN,
  READ_KB_DOCUMENT_PLUGIN,
} from "../../../shared/constants/ApplicationConstants.js";
import { ATTACHMENTS_PLUGIN } from "../../attachments/attachmentsPlugin.js";
import { TOOLBOX_PLUGIN } from "../../plugins/Toolbox.js";

export const buildGeminiRequestBody = async ({
  messages,
  functions,
  providerTools,
  providerToolDefinitions,
  cacheController,
  blobStorageController,
  pdfSupported,
  multimodalFunctionResponseSupported,
  mixedToolsSupported,
}) => {
  const contents = await buildGeminiContents({
    messages: messages.filter((message) => message.role !== "system"),
    cacheController,
    blobStorageController,
    pdfSupported,
    multimodalFunctionResponseSupported,
  });
  const parts = messages
    .filter((message) => message.role === "system")
    .flatMap((message) =>
      Array.isArray(message.content)
        ? message.content
            .filter((part) => part.text)
            .map((part) => ({
              text: part.text,
            }))
        : {
            text: message.content,
          },
    );
  const builtInFunctions = (functions || []).filter(({ name }) =>
    [
      SEARCH_KB_PLUGIN.id,
      READ_KB_DOCUMENT_PLUGIN.id,
      ATTACHMENTS_PLUGIN.id,
      ...TOOLBOX_PLUGIN.pluginFunctions.map((pluginFunction) => pluginFunction.openaiSpec.name),
      MEMORY_COMMAND_FUNCTION_ID,
    ].includes(name),
  );
  const matchingFunctions = (functions || []).filter((item) => !builtInFunctions.includes(item));
  if (providerTools?.length && !mixedToolsSupported && matchingFunctions.length)
    throw Error(
      "Gemini API does not support using the provider tools and plugins together at the same time. Please turn off one of them and try again.",
    );
  const functionTools =
    mixedToolsSupported || !providerTools?.length
      ? [...matchingFunctions, ...builtInFunctions]
      : [];
  return {
    contents,
    ...(functionTools.length || providerTools?.length
      ? {
          tools: [
            ...resolveProviderTools({
              providerTools,
              providerToolDefinitions,
              apiType: "gemini",
            }),
            ...(functionTools.length
              ? [
                  {
                    function_declarations: functionTools.map((item) => ({
                      name: item.name,
                      description: item.description,
                      parameters: normalizeToolParametersSchema(item.parameters) || {
                        type: "object",
                        properties: {},
                      },
                    })),
                  },
                ]
              : []),
          ],
        }
      : {}),
    systemInstruction: parts.length
      ? {
          parts,
        }
      : undefined,
  };
};
