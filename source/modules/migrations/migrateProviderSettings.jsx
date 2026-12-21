import { tryParseJson } from "../ChatUtilities.jsx";
import { Storage_o } from "../Storage.jsx";
export const migrateProviderSettings = async () => {
  if (tryParseJson(Storage_o().getItem("TM_useProviderSettings"))) return;
  let e = tryParseJson(Storage_o().getItem("TM_useAPIKey")),
    t = tryParseJson(Storage_o().getItem("TM_useCurrentCompletionEndpoint")),
    r = tryParseJson(Storage_o().getItem("TM_useCurrentWhisperEndpoint")),
    o = tryParseJson(Storage_o().getItem("TM_useOpenAIOrgID")),
    a = tryParseJson(Storage_o().getItem("TM_useAnthropicAPIKey")),
    n = tryParseJson(Storage_o().getItem("TM_useCurrentAnthropicEndpoint")),
    i = tryParseJson(Storage_o().getItem("TM_useGeminiAPIKey"));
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
  Storage_o().setItem("TM_useProviderSettings", JSON.stringify(p));
};
