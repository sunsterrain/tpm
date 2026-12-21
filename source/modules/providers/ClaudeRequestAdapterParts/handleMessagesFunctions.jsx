import { handleMessagesCacheController } from "./handleMessagesCacheController.jsx";
import { ApplicationConstantsApi, ToolboxSection6, MemoryCommandRuntimeSection5, OpenAIChatCompletionsAdapterSection1, H } from "../ClaudeRequestAdapter.jsx";
export const handleMessagesFunctions = async ({
  messages,
  functions,
  providerTools,
  providerToolDefinitions,
  cacheController,
  blobStorageController,
  pdfSupported,
  multimodalFunctionResponseSupported,
  mixedToolsSupported
}) => {
  let g = await handleMessagesCacheController({
      messages: messages.filter(o => "system" !== o.role),
      cacheController,
      blobStorageController,
      pdfSupported,
      multimodalFunctionResponseSupported
    }),
    f = messages.filter(o => "system" === o.role).flatMap(o => Array.isArray(o.content) ? o.content.filter(o => o.text).map(o => ({
      text: o.text
    })) : {
      text: o.content
    }),
    _ = (functions || []).filter(({
      name
    }) => [ApplicationConstantsApi.V.id, ApplicationConstantsApi.K.id, ApplicationConstantsApi.H.id, ...ToolboxSection6.f.pluginFunctions.map(o => o.openaiSpec.name), MemoryCommandRuntimeSection5.h].includes(name)),
    b = (functions || []).filter(o => !_.includes(o));
  if (providerTools?.length && !mixedToolsSupported && b.length) throw Error("Gemini API does not support using the provider tools and plugins together at the same time. Please turn off one of them and try again.");
  let S = mixedToolsSupported || !providerTools?.length ? [...b, ..._] : [];
  return {
    contents: g,
    ...(S.length || providerTools?.length ? {
      tools: [...(0, OpenAIChatCompletionsAdapterSection1.v)({
        providerTools,
        providerToolDefinitions,
        apiType: "gemini"
      }), ...(S.length ? [{
        function_declarations: S.map(o => ({
          name: o.name,
          description: o.description,
          parameters: H(o.parameters) || {
            type: "object",
            properties: {}
          }
        }))
      }] : [])]
    } : {}),
    systemInstruction: f.length ? {
      parts: f
    } : void 0
  };
};
