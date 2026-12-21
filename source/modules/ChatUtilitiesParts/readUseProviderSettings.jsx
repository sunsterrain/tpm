import { tryParseJson, StorageApi } from "../ChatUtilities.jsx";
export const readUseProviderSettings = async () => {
  if (tryParseJson((0, StorageApi.o)().getItem("TM_useProviderSettings"))) return;
  let e = tryParseJson((0, StorageApi.o)().getItem("TM_useAPIKey")),
    t = tryParseJson((0, StorageApi.o)().getItem("TM_useCurrentCompletionEndpoint")),
    r = tryParseJson((0, StorageApi.o)().getItem("TM_useCurrentWhisperEndpoint")),
    o = tryParseJson((0, StorageApi.o)().getItem("TM_useOpenAIOrgID")),
    a = tryParseJson((0, StorageApi.o)().getItem("TM_useAnthropicAPIKey")),
    n = tryParseJson((0, StorageApi.o)().getItem("TM_useCurrentAnthropicEndpoint")),
    i = tryParseJson((0, StorageApi.o)().getItem("TM_useGeminiAPIKey"));
  if (!e && !a && !i) return;
  let p = {
    ...(e ? {
      openai: {
        apiKey: e,
        endpoint: t || "https://api.openai.com/v1/chat/completions",
        openAIOrgID: o,
        whisperEndpoint: r || "https://api.openai.com/v1/audio/transcriptions"
      }
    } : {}),
    ...(a ? {
      anthropic: {
        apiKey: a,
        endpoint: n || "https://api.anthropic.com/v1/messages"
      }
    } : {}),
    ...(i ? {
      google: {
        apiKey: i
      }
    } : {})
  };
  (0, StorageApi.o)().setItem("TM_useProviderSettings", JSON.stringify(p));
};
