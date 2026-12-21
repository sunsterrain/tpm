import { PollAbortedError, wait } from "../ModelResponse.jsx";
import { handleEndpointRequestID } from "../providers/GeminiRequestAdapter.jsx";
import { getProviderApiType } from "../ProviderCatalog.jsx";
export const pollBackgroundMessage = async ({
  modelInfo,
  providerInfo,
  requestID,
  signal,
  pollProgressCallback,
}) => {
  let providerApiType = getProviderApiType({
      providerInfo,
      apiType: modelInfo.apiType,
    }),
    apiType = modelInfo.apiType || providerApiType?.type,
    value = Object.fromEntries(
      [
        ...(providerInfo?.headerRows || []),
        ...(modelInfo?.headerRows || []),
      ].map((item) => [item.key, item.value]),
    ),
    callback =
      "openai-response-api" === apiType ? handleEndpointRequestID : null;
  if (!callback) throw Error(`Unsupported API type: ${apiType}`);
  let number = 1e3;
  for (;;)
    try {
      if (signal?.aborted) throw new PollAbortedError("Poll aborted");
      await wait(number, signal);
      let callbackResult = await callback({
        endpoint: modelInfo.endpoint || providerApiType?.endpoint,
        headers: value,
        requestID,
        signal,
      });
      if ("pending" === callbackResult.status) {
        number = Math.min(2 * number, 15e3);
        pollProgressCallback?.();
        continue;
      }
      if (
        "failed" === callbackResult.status &&
        "aborted" === callbackResult.error
      )
        throw new PollAbortedError("Poll aborted due to cancellation request");
      return callbackResult;
    } catch (error2) {
      console.error("Error polling background message:", error2);
      throw error2;
    }
};
