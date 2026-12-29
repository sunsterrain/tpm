import type { Model, Provider } from "../../../shared/types";
import { PollAbortedError, wait } from "./ModelResponse.ts";
import { retrieveOpenAIResponse } from "../../providers/openai/retrieveOpenAIResponse.ts";
import { getProviderApiType } from "../../providers/ProviderCatalog.ts";

export const pollBackgroundMessage = async ({
  modelInfo,
  providerInfo,
  requestID,
  signal,
  pollProgressCallback,
}: {
  modelInfo: Model;
  providerInfo: Provider;
  requestID: string;
  signal: AbortSignal;
  pollProgressCallback: () => void;
}) => {
  const providerApiType = getProviderApiType({
    providerInfo,
    apiType: modelInfo.apiType,
  });
  const apiType = modelInfo.apiType || providerApiType?.type;
  const headers = Object.fromEntries(
    [...(providerInfo?.headerRows || []), ...(modelInfo?.headerRows || [])].map((item) => [
      item.key,
      item.value,
    ]),
  );
  const pollEndpoint = apiType === "openai-response-api" ? retrieveOpenAIResponse : null;
  if (!pollEndpoint) throw Error(`Unsupported API type: ${apiType}`);
  let pollDelay = 1000;
  for (;;) {
    try {
      if (signal?.aborted) throw new PollAbortedError("Poll aborted");
      await wait(pollDelay, signal);
      const pollResponse = await pollEndpoint({
        endpoint: modelInfo.endpoint || providerApiType?.endpoint,
        headers,
        requestID,
        signal,
      });
      if (pollResponse.status === "pending") {
        pollDelay = Math.min(2 * pollDelay, 15_000);
        pollProgressCallback?.();
        continue;
      }
      if (pollResponse.status === "failed" && pollResponse.error === "aborted")
        throw new PollAbortedError("Poll aborted due to cancellation request");
      return pollResponse;
    } catch (error) {
      console.error("Error polling background message:", error);
      throw error;
    }
  }
};
