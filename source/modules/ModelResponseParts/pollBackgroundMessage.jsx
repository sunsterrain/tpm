import { ProviderCatalogApiBinding, GeminiRequestAdapterSection2Binding, PollAbortedError, wait } from "../ModelResponse.jsx";
export const pollBackgroundMessage = async ({
  modelInfo,
  providerInfo,
  requestID,
  signal,
  pollProgressCallback
}) => {
  let d = (0, ProviderCatalogApiBinding.D)({
      providerInfo,
      apiType: modelInfo.apiType
    }),
    p = modelInfo.apiType || d?.type,
    m = Object.fromEntries([...(providerInfo?.headerRows || []), ...(modelInfo?.headerRows || [])].map(o => [o.key, o.value])),
    h = "openai-response-api" === p ? GeminiRequestAdapterSection2Binding.Y : null;
  if (!h) throw Error(`Unsupported API type: ${p}`);
  let g = 1e3;
  for (;;) try {
    if (signal?.aborted) throw new PollAbortedError("Poll aborted");
    await wait(g, signal);
    let s = await h({
      endpoint: modelInfo.endpoint || d?.endpoint,
      headers: m,
      requestID,
      signal
    });
    if ("pending" === s.status) {
      g = Math.min(2 * g, 15e3), pollProgressCallback?.();
      continue;
    }
    if ("failed" === s.status && "aborted" === s.error) throw new PollAbortedError("Poll aborted due to cancellation request");
    return s;
  } catch (error2) {
    throw console.error("Error polling background message:", error2), error2;
  }
};
