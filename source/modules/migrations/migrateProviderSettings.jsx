import { tryParseJson } from "../ChatUtilities.jsx";
import { getLocalStorage } from "../Storage.jsx";
export const migrateProviderSettings = async () => {
  if (tryParseJson(getLocalStorage().getItem("TM_useProviderSettings"))) return;
  let e = tryParseJson(getLocalStorage().getItem("TM_useAPIKey")),
    t = tryParseJson(
      getLocalStorage().getItem("TM_useCurrentCompletionEndpoint"),
    ),
    r = tryParseJson(getLocalStorage().getItem("TM_useCurrentWhisperEndpoint")),
    o = tryParseJson(getLocalStorage().getItem("TM_useOpenAIOrgID")),
    a = tryParseJson(getLocalStorage().getItem("TM_useAnthropicAPIKey")),
    n = tryParseJson(
      getLocalStorage().getItem("TM_useCurrentAnthropicEndpoint"),
    ),
    i = tryParseJson(getLocalStorage().getItem("TM_useGeminiAPIKey"));
  if (!e && !a && !i) return;
  let p = {
    ...(e
      ? {
          openai: {
            apiKey: e,
            endpoint: t || "https://api.openai.com/v1/chat/completions",
            openAIOrgID: o,
            whisperEndpoint:
              r || "https://api.openai.com/v1/audio/transcriptions",
          },
        }
      : {}),
    ...(a
      ? {
          anthropic: {
            apiKey: a,
            endpoint: n || "https://api.anthropic.com/v1/messages",
          },
        }
      : {}),
    ...(i
      ? {
          google: {
            apiKey: i,
          },
        }
      : {}),
  };
  getLocalStorage().setItem("TM_useProviderSettings", JSON.stringify(p));
};
