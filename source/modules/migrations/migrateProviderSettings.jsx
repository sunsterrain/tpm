import { tryParseJson } from "../ChatUtilities.jsx";
import { getLocalStorage } from "../Storage.jsx";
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
  const tryParseJsonResult4 = tryParseJson(
    getLocalStorage().getItem("TM_useOpenAIOrgID"),
  );
  const tryParseJsonResult5 = tryParseJson(
    getLocalStorage().getItem("TM_useAnthropicAPIKey"),
  );
  const tryParseJsonResult6 = tryParseJson(
    getLocalStorage().getItem("TM_useCurrentAnthropicEndpoint"),
  );
  const tryParseJsonResult7 = tryParseJson(
    getLocalStorage().getItem("TM_useGeminiAPIKey"),
  );
  if (!tryParseJsonResult && !tryParseJsonResult5 && !tryParseJsonResult7)
    return;
  const providerSettings = {
    ...(tryParseJsonResult
      ? {
          openai: {
            apiKey: tryParseJsonResult,
            endpoint:
              tryParseJsonResult2 ||
              "https://api.openai.com/v1/chat/completions",
            openAIOrgID: tryParseJsonResult4,
            whisperEndpoint:
              tryParseJsonResult3 ||
              "https://api.openai.com/v1/audio/transcriptions",
          },
        }
      : {}),
    ...(tryParseJsonResult5
      ? {
          anthropic: {
            apiKey: tryParseJsonResult5,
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
