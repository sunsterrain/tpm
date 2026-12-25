import { PollAbortedError, wait } from "./ModelResponse.js";
import { retrieveOpenAIResponse } from "../../providers/openai/retrieveOpenAIResponse.js";
import { getProviderApiType } from "../../providers/ProviderCatalog.js";

export const pollBackgroundMessage = async ({
  modelInfo,
  providerInfo,
  requestID,
  signal,
  pollProgressCallback,
}) => {
  const providerApiType = getProviderApiType({
    providerInfo,
    apiType: modelInfo.apiType,
  });
  const apiType = modelInfo.apiType || providerApiType?.type;
  const headers = Object.fromEntries(
    [...(providerInfo?.headerRows || []), ...(modelInfo?.headerRows || [])].map(
      (item) => [item.key, item.value],
    ),
  );
  const pollEndpoint =
    apiType === "openai-response-api" ? retrieveOpenAIResponse : null;
  if (!pollEndpoint) throw Error(`Unsupported API type: ${apiType}`);
  let number = 1e3;
  for (;;) {
    try {
      if (signal?.aborted) throw new PollAbortedError("Poll aborted");
      await wait(number, signal);
      const pollEndpointResult = await pollEndpoint({
        endpoint: modelInfo.endpoint || providerApiType?.endpoint,
        headers,
        requestID,
        signal,
      });
      if (pollEndpointResult.status === "pending") {
        number = Math.min(2 * number, 15e3);
        pollProgressCallback?.();
        continue;
      }
      if (
        pollEndpointResult.status === "failed" &&
        pollEndpointResult.error === "aborted"
      )
        throw new PollAbortedError("Poll aborted due to cancellation request");
      return pollEndpointResult;
    } catch (error) {
      console.error("Error polling background message:", error);
      throw error;
    }
  }
};
