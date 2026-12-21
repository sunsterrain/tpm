import { handleMessagesCacheController } from "./handleMessagesCacheController.jsx";
import {
  ToolboxSection6,
  normalizeToolParametersSchema,
} from "../ClaudeRequestAdapter.jsx";
import { resolveProviderTools } from "../OpenAIChatCompletionsAdapter.jsx";
import { MEMORY_COMMAND_FUNCTION_ID } from "../../agents/MemoryCommandRuntime.jsx";
import {
  SEARCH_KB_PLUGIN,
  READ_KB_DOCUMENT_PLUGIN,
  ATTACHMENTS_PLUGIN,
} from "../../state/ApplicationConstants.jsx";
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
  let g = await handleMessagesCacheController({
      messages: messages.filter((o) => "system" !== o.role),
      cacheController,
      blobStorageController,
      pdfSupported,
      multimodalFunctionResponseSupported,
    }),
    f = messages
      .filter((o) => "system" === o.role)
      .flatMap((o) =>
        Array.isArray(o.content)
          ? o.content
              .filter((o) => o.text)
              .map((o) => ({
                text: o.text,
              }))
          : {
              text: o.content,
            },
      ),
    _ = (functions || []).filter(({ name }) =>
      [
        SEARCH_KB_PLUGIN.id,
        READ_KB_DOCUMENT_PLUGIN.id,
        ATTACHMENTS_PLUGIN.id,
        ...ToolboxSection6.f.pluginFunctions.map((o) => o.openaiSpec.name),
        MEMORY_COMMAND_FUNCTION_ID,
      ].includes(name),
    ),
    b = (functions || []).filter((o) => !_.includes(o));
  if (providerTools?.length && !mixedToolsSupported && b.length)
    throw Error(
      "Gemini API does not support using the provider tools and plugins together at the same time. Please turn off one of them and try again.",
    );
  let S = mixedToolsSupported || !providerTools?.length ? [...b, ..._] : [];
  return {
    contents: g,
    ...(S.length || providerTools?.length
      ? {
          tools: [
            ...resolveProviderTools({
              providerTools,
              providerToolDefinitions,
              apiType: "gemini",
            }),
            ...(S.length
              ? [
                  {
                    function_declarations: S.map((o) => ({
                      name: o.name,
                      description: o.description,
                      parameters: normalizeToolParametersSchema(
                        o.parameters,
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
    systemInstruction: f.length
      ? {
          parts: f,
        }
      : void 0,
  };
};
