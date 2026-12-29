import type { ModelResponseGenerator } from "../ModelResponseGenerator.ts";
import type { Message, Model, Provider } from "../../../../shared/types";
import { createProviderToolTimer } from "../../../providers/createProviderToolTimer.ts";
import { requestModelCompletion } from "../../../providers/requestModelCompletion.ts";

/** Sends the request to the model and passes on the text as it streams in. */
export async function requestModelReply(
  generator: ModelResponseGenerator,
  {
    characterID,
    effectiveModelInfo,
    functions,
    generationParams,
    inlineCharacterInfo,
    messages,
    priorityModelParams,
    promptCachingSupported,
    providerInfo,
    providerTools,
    runInBackground,
    thinkingOptions,
  }: {
    characterID: string;
    effectiveModelInfo: Model;
    functions: any[];
    generationParams: Record<string, any>;
    inlineCharacterInfo: any;
    messages: Message[];
    priorityModelParams: Record<string, any> | undefined;
    promptCachingSupported: any;
    providerInfo: Provider;
    providerTools: (string | undefined)[];
    runInBackground: ((...args: any[]) => any) | undefined;
    thinkingOptions: Record<string, any> | undefined;
  },
) {
  const providerToolTimer = createProviderToolTimer();
  await generator._checkTokenUsageLimit({
    modelID: effectiveModelInfo.id,
    characterID,
  });
  let reply = await requestModelCompletion({
    model: effectiveModelInfo.modelID,
    modelInfo: effectiveModelInfo,
    providerInfo,
    messages,
    customLLMDependencies: generator.customLLMDependencies,
    options: {
      ...priorityModelParams,
      stream: generationParams.streaming,
      contextLengthOverride: effectiveModelInfo.contextLength,
      onStreamTextChunk: (chunk: Message) => {
        const providerToolTiming = providerToolTimer.trackStream(chunk);
        const streamChunk = {
          ...chunk,
          ...(providerToolTiming
            ? {
                providerToolTiming,
              }
            : {}),
          model: effectiveModelInfo.id,
          inlineCharacterInfo,
        };
        generator._sendEvent("streamTextChunk", streamChunk);
      },
      signal: generator.abortController.signal,
      functions,
      providerTools,
      promptCachingEnabled: promptCachingSupported,
      onContextSkipped: (payload: Record<string, any>) => {
        generator._sendEvent("contextSkipped", payload);
      },
      onAborted: () => {
        generator._sendEvent("aborted");
      },
      onStreamError: (payload: Record<string, any>) => {
        generator._sendEvent("streamError", payload);
      },
      thinkingOptions,
      onRequestPrepared: generator.onRequestPrepared,
      cacheController: generator.cacheController,
      runInBackground,
      blobStorageController: generator.blobStorageController,
    },
  });
  if (reply?.response) {
    const providerToolTiming = providerToolTimer.finish();
    reply = {
      ...reply,
      response: {
        ...reply.response,
        ...(providerToolTiming
          ? {
              providerToolTiming,
            }
          : {}),
      },
    };
  }
  return reply;
}
