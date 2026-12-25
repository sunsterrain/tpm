import { tryParseJson } from "../../../shared/utils/data.js";
import { getLocalStorage } from "../Storage.js";

export const migrateProviderSettings = async () => {
  if (tryParseJson(getLocalStorage().getItem("TM_useProviderSettings"))) return;
  const openAIAPIKey = tryParseJson(getLocalStorage().getItem("TM_useAPIKey"));
  const completionEndpoint = tryParseJson(
    getLocalStorage().getItem("TM_useCurrentCompletionEndpoint"),
  );
  const whisperEndpoint = tryParseJson(
    getLocalStorage().getItem("TM_useCurrentWhisperEndpoint"),
  );
  const openAIOrgID = tryParseJson(
    getLocalStorage().getItem("TM_useOpenAIOrgID"),
  );
  const anthropicAPIKey = tryParseJson(
    getLocalStorage().getItem("TM_useAnthropicAPIKey"),
  );
  const anthropicEndpoint = tryParseJson(
    getLocalStorage().getItem("TM_useCurrentAnthropicEndpoint"),
  );
  const geminiAPIKey = tryParseJson(
    getLocalStorage().getItem("TM_useGeminiAPIKey"),
  );
  if (!openAIAPIKey && !anthropicAPIKey && !geminiAPIKey) return;
  const providerSettings = {
    ...(openAIAPIKey
      ? {
          openai: {
            apiKey: openAIAPIKey,
            endpoint:
              completionEndpoint ||
              "https://api.openai.com/v1/chat/completions",
            openAIOrgID,
            whisperEndpoint:
              whisperEndpoint ||
              "https://api.openai.com/v1/audio/transcriptions",
          },
        }
      : {}),
    ...(anthropicAPIKey
      ? {
          anthropic: {
            apiKey: anthropicAPIKey,
            endpoint:
              anthropicEndpoint || "https://api.anthropic.com/v1/messages",
          },
        }
      : {}),
    ...(geminiAPIKey
      ? {
          google: {
            apiKey: geminiAPIKey,
          },
        }
      : {}),
  };
  getLocalStorage().setItem(
    "TM_useProviderSettings",
    JSON.stringify(providerSettings),
  );
};
