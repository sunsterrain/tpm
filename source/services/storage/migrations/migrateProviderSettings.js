import { tryParseJson } from "../../../shared/utils/data.js";
import { getLocalStorage } from "../Storage.js";

export const migrateProviderSettings = async () => {
  if (tryParseJson(getLocalStorage().getItem("TM_useProviderSettings"))) return;
  const tryParseJsonResult = tryParseJson(
    getLocalStorage().getItem("TM_useAPIKey"),
  );
  const tryParseJsonResult2 = tryParseJson(
    getLocalStorage().getItem("TM_useCurrentCompletionEndpoint"),
  );
  const tryParseJsonResult3 = tryParseJson(
    getLocalStorage().getItem("TM_useCurrentWhisperEndpoint"),
  );
  const openAIOrgID = tryParseJson(
    getLocalStorage().getItem("TM_useOpenAIOrgID"),
  );
  const apiKey = tryParseJson(
    getLocalStorage().getItem("TM_useAnthropicAPIKey"),
  );
  const tryParseJsonResult6 = tryParseJson(
    getLocalStorage().getItem("TM_useCurrentAnthropicEndpoint"),
  );
  const tryParseJsonResult7 = tryParseJson(
    getLocalStorage().getItem("TM_useGeminiAPIKey"),
  );
  if (!tryParseJsonResult && !apiKey && !tryParseJsonResult7) return;
  const providerSettings = {
    ...(tryParseJsonResult
      ? {
          openai: {
            apiKey: tryParseJsonResult,
            endpoint:
              tryParseJsonResult2 ||
              "https://api.openai.com/v1/chat/completions",
            openAIOrgID,
            whisperEndpoint:
              tryParseJsonResult3 ||
              "https://api.openai.com/v1/audio/transcriptions",
          },
        }
      : {}),
    ...(apiKey
      ? {
          anthropic: {
            apiKey,
            endpoint:
              tryParseJsonResult6 || "https://api.anthropic.com/v1/messages",
          },
        }
      : {}),
    ...(tryParseJsonResult7
      ? {
          google: {
            apiKey: tryParseJsonResult7,
          },
        }
      : {}),
  };
  getLocalStorage().setItem(
    "TM_useProviderSettings",
    JSON.stringify(providerSettings),
  );
};
