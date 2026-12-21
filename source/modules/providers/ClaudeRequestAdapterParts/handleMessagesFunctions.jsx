import { handleMessagesCacheController } from "./handleMessagesCacheController.jsx";
import { ToolboxSection6, H } from "../ClaudeRequestAdapter.jsx";
import { v as OpenAIChatCompletionsAdapter_v } from "../OpenAIChatCompletionsAdapter.jsx";
import { h as MemoryCommandRuntime_h } from "../../agents/MemoryCommandRuntime.jsx";
import { ApplicationConstants_V, ApplicationConstants_K, H as ApplicationConstants_H } from "../../state/ApplicationConstants.jsx";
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
    }) => [ApplicationConstants_V.id, ApplicationConstants_K.id, ApplicationConstants_H.id, ...ToolboxSection6.f.pluginFunctions.map(o => o.openaiSpec.name), MemoryCommandRuntime_h].includes(name)),
    b = (functions || []).filter(o => !_.includes(o));
  if (providerTools?.length && !mixedToolsSupported && b.length) throw Error("Gemini API does not support using the provider tools and plugins together at the same time. Please turn off one of them and try again.");
  let S = mixedToolsSupported || !providerTools?.length ? [...b, ..._] : [];
  return {
    contents: g,
    ...(S.length || providerTools?.length ? {
      tools: [...OpenAIChatCompletionsAdapter_v({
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
