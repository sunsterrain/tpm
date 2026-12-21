import { tryParseJson } from "../ChatUtilities.jsx";
import { getLocalStorage } from "../Storage.jsx";
export const migrateProviderSettings = async () => {
  if (tryParseJson(getLocalStorage().getItem("TM_useProviderSettings"))) return;
  let tryParseJsonResult = tryParseJson(
      getLocalStorage().getItem("TM_useAPIKey"),
    ),
    tryParseJsonResult2 = tryParseJson(
      getLocalStorage().getItem("TM_useCurrentCompletionEndpoint"),
    ),
    tryParseJsonResult3 = tryParseJson(
      getLocalStorage().getItem("TM_useCurrentWhisperEndpoint"),
    ),
    tryParseJsonResult4 = tryParseJson(
      getLocalStorage().getItem("TM_useOpenAIOrgID"),
    ),
    tryParseJsonResult5 = tryParseJson(
      getLocalStorage().getItem("TM_useAnthropicAPIKey"),
    ),
    tryParseJsonResult6 = tryParseJson(
      getLocalStorage().getItem("TM_useCurrentAnthropicEndpoint"),
    ),
    tryParseJsonResult7 = tryParseJson(
      getLocalStorage().getItem("TM_useGeminiAPIKey"),
    );
  if (!tryParseJsonResult && !tryParseJsonResult5 && !tryParseJsonResult7)
    return;
  let value = {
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
  getLocalStorage().setItem("TM_useProviderSettings", JSON.stringify(value));
};
