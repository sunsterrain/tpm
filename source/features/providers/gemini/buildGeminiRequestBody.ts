import type { CacheController } from "../../chat/generation/generatorTypes.ts";
import type { BlobStorageController } from "../../chat/generation/generatorTypes.ts";
import type { ProviderTool } from "../../../shared/types";
import type { ContentPart, Message } from "../../../shared/types";
import { buildGeminiContents } from "./buildGeminiContents.ts";
import { normalizeToolParametersSchema } from "./normalizeToolParametersSchema.ts";
import { resolveProviderTools } from "../openai/OpenAIChatCompletionsAdapter.ts";
import { MEMORY_COMMAND_FUNCTION_ID } from "../../agents/MemoryCommandRuntime.ts";
import {
  SEARCH_KB_PLUGIN,
  READ_KB_DOCUMENT_PLUGIN,
} from "../../../shared/constants/ApplicationConstants.ts";
import { ATTACHMENTS_PLUGIN } from "../../attachments/attachmentsPlugin.ts";
import { TOOLBOX_PLUGIN } from "../../plugins/Toolbox.ts";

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
}: {
  messages: Message[];
  functions: any;
  providerTools: any[] | undefined;
  providerToolDefinitions: ProviderTool[];
  cacheController?: CacheController;
  blobStorageController?: BlobStorageController;
  pdfSupported: boolean | undefined;
  multimodalFunctionResponseSupported: boolean;
  mixedToolsSupported: boolean | undefined;
}) => {
  const contents = await buildGeminiContents({
    messages: messages.filter((message: Message) => message.role !== "system"),
    cacheController,
    blobStorageController,
    pdfSupported,
    multimodalFunctionResponseSupported,
  });
  const parts = messages
    .filter((message: Message) => message.role === "system")
    .flatMap((message: Message) =>
      Array.isArray(message.content)
        ? message.content
            .filter((part: ContentPart) => part.text)
            .map((part: ContentPart) => ({
              text: part.text,
            }))
        : {
            text: message.content,
          },
    );
  const builtInFunctions = (functions || []).filter(({ name }: { name: string }) =>
    [
      SEARCH_KB_PLUGIN.id,
      READ_KB_DOCUMENT_PLUGIN.id,
      ATTACHMENTS_PLUGIN.id,
      ...TOOLBOX_PLUGIN.pluginFunctions.map((pluginFunction) => pluginFunction.openaiSpec.name),
      MEMORY_COMMAND_FUNCTION_ID,
    ].includes(name),
  );
  const matchingFunctions = (functions || []).filter(
    (item: any) => !builtInFunctions.includes(item),
  );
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
