import { handleMessagesCacheController } from "./handleMessagesCacheController.jsx";
import { normalizeToolParametersSchema } from "../ClaudeRequestAdapter.jsx";
import { resolveProviderTools } from "../OpenAIChatCompletionsAdapter.jsx";
import { MEMORY_COMMAND_FUNCTION_ID } from "../../agents/MemoryCommandRuntime.jsx";
import {
  SEARCH_KB_PLUGIN,
  READ_KB_DOCUMENT_PLUGIN,
  ATTACHMENTS_PLUGIN,
} from "../../state/ApplicationConstants.jsx";
import { TOOLBOX_PLUGIN } from "../../Toolbox.jsx";
export const handleMessagesFunctions = async ({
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
  let handleMessagesCacheControllerResult = await handleMessagesCacheController(
      {
        messages: messages.filter((message) => message.role !== "system"),
        cacheController,
        blobStorageController,
        pdfSupported,
        multimodalFunctionResponseSupported,
      },
    ),
    list = messages
      .filter((message) => message.role === "system")
      .flatMap((item) =>
        Array.isArray(item.content)
          ? item.content
              .filter((item2) => item2.text)
              .map((item2) => ({
                text: item2.text,
              }))
          : {
              text: item.content,
            },
      ),
    _ = (functions || []).filter(({ name }) =>
      [
        SEARCH_KB_PLUGIN.id,
        READ_KB_DOCUMENT_PLUGIN.id,
        ATTACHMENTS_PLUGIN.id,
        ...TOOLBOX_PLUGIN.pluginFunctions.map(
          (pluginFunction) => pluginFunction.openaiSpec.name,
        ),
        MEMORY_COMMAND_FUNCTION_ID,
      ].includes(name),
    ),
    filtered = (functions || []).filter((item) => !_.includes(item));
  if (providerTools?.length && !mixedToolsSupported && filtered.length)
    throw Error(
      "Gemini API does not support using the provider tools and plugins together at the same time. Please turn off one of them and try again.",
    );
  let items =
    mixedToolsSupported || !providerTools?.length ? [...filtered, ..._] : [];
  return {
    contents: handleMessagesCacheControllerResult,
    ...(items.length || providerTools?.length
      ? {
          tools: [
            ...resolveProviderTools({
              providerTools,
              providerToolDefinitions,
              apiType: "gemini",
            }),
            ...(items.length
              ? [
                  {
                    function_declarations: items.map((item) => ({
                      name: item.name,
                      description: item.description,
                      parameters: normalizeToolParametersSchema(
                        item.parameters,
                      ) || {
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
    systemInstruction: list.length
      ? {
          parts: list,
        }
      : undefined,
  };
};
