import type { ModelResponseGenerator } from "../ModelResponseGenerator.ts";
import type { Model } from "../../../../shared/types";
import { BLOCK_SOURCE } from "../../../../services/storage/chatStorageHelpers.ts";
import { CUSTOM_PROVIDER } from "../../../providers/ProviderCatalog.ts";
import { v4 as uuidv4 } from "uuid";
import { saveOutputAttachments } from "./saveOutputAttachments.ts";

export async function processMessageResult(
  generator: ModelResponseGenerator,
  messageResult: any,
  {
    inlineCharacterInfo,
    functionNamePluginMap,
    modelInfo,
    characterID,
  }: {
    inlineCharacterInfo: any;
    functionNamePluginMap: any;
    modelInfo: Model;
    characterID: string;
  },
) {
  const response = messageResult.response;
  const usage = response.usage;
  const finish = response.finish;
  generator._sendEvent("tokenUsed", {
    model: modelInfo.id,
    characterID,
    usage,
    type: "message",
    recordedAt: new Date(),
  });
  const result = {
    ...messageResult.response,
    model: modelInfo?.id,
    provider: modelInfo?.providerID || CUSTOM_PROVIDER.id,
    inlineCharacterInfo,
    createdAt: new Date(),
    uuid: uuidv4(),
    ...(messageResult.response.tool_calls
      ? {
          tool_calls: (messageResult.response.tool_calls || []).map((item: any) => ({
            ...item,
            pluginUUID: functionNamePluginMap[item.function?.name]?.pluginUUID,
            pluginFunctionID: functionNamePluginMap[item.function?.name]?.pluginFunctionID,
            annotations: functionNamePluginMap[item.function?.name]?.annotations,
          })),
        }
      : {}),
  };
  if (!result.tmMetadata?.incomplete || !result.tool_calls) {
    result.content = (
      await saveOutputAttachments(generator, {
        blocks: result.content,
        source: {
          kind: BLOCK_SOURCE.ASSISTANT_OUTPUT,
          model: result.model,
        },
      })
    ).blocks;
    result.metaBlobs = (
      await saveOutputAttachments(generator, {
        blocks: result.metaBlobs,
        source: {
          kind: BLOCK_SOURCE.INTERNAL,
        },
      })
    ).blocks;
    generator._sendEvent("messagesAdded", [result]);
    if (["max_tokens", "length", "model_context_window_exceeded"].includes(finish)) {
      generator._sendEvent("maxTokensReached");
    }
    return result;
  }
}
