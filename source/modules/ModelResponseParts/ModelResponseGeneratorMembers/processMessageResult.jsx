import {
  ProviderCatalogApiBinding2,
  UuidUtilitiesApiBinding2,
} from "../../ModelResponse.jsx";
import { BLOCK_SOURCE } from "../../ChatStorage.jsx";
export async function processMessageResult(
  value,
  { inlineCharacterInfo, functionNamePluginMap, modelInfo, characterID },
) {
  let response = value.response,
    usage = response.usage,
    finish = response.finish;
  this._sendEvent("tokenUsed", {
    model: modelInfo.id,
    characterID,
    usage,
    type: "message",
    recordedAt: new Date(),
  });
  let result = {
    ...value.response,
    model: modelInfo?.id,
    provider: modelInfo?.providerID || ProviderCatalogApiBinding2.T.id,
    inlineCharacterInfo,
    createdAt: new Date(),
    uuid: (0, UuidUtilitiesApiBinding2.f)(),
    ...(value.response.tool_calls
      ? {
          tool_calls: (value.response.tool_calls || []).map((item) => ({
            ...item,
            pluginUUID: functionNamePluginMap[item.function?.name]?.pluginUUID,
            pluginFunctionID:
              functionNamePluginMap[item.function?.name]?.pluginFunctionID,
            annotations:
              functionNamePluginMap[item.function?.name]?.annotations,
          })),
        }
      : {}),
  };
  if (!result.tmMetadata?.incomplete || !result.tool_calls) {
    result.content = (
      await this._saveOutputAttachments({
        blocks: result.content,
        source: {
          kind: BLOCK_SOURCE.ASSISTANT_OUTPUT,
          model: result.model,
        },
      })
    ).blocks;
    result.metaBlobs = (
      await this._saveOutputAttachments({
        blocks: result.metaBlobs,
        source: {
          kind: BLOCK_SOURCE.INTERNAL,
        },
      })
    ).blocks;
    this._sendEvent("messagesAdded", [result]);
    ["max_tokens", "length", "model_context_window_exceeded"].includes(
      finish,
    ) && this._sendEvent("maxTokensReached");
    return result;
  }
}
