export const secretEditButtonClasses =
  "flex h-9 w-9 items-center justify-center rounded-lg text-slate-900 transition-colors hover:bg-slate-900/20 active:bg-slate-900/25 disabled:cursor-default disabled:bg-transparent disabled:text-neutral-400 dark:text-white dark:hover:bg-white/10 dark:active:bg-white/15";

export const API_KEY_USED_FOR_PATTERN = /^API key used for (.+) requests\.$/;
export const API_ENDPOINT_USED_FOR_PATTERN =
  /^API endpoint used for (.+) requests\.$/;

export const ROUTE_THROUGH_TYPINGMIND_PATTERN =
  /^Route (.+) requests through TypingMind\. Turn this off if your custom endpoint already handles requests\.$/;

export const apiSettingTextMessages = new Map([
  [
    "API Key",
    {
      id: "yRnk5W" /* API Key */,
    },
  ],
  [
    "Org ID",
    {
      id: "-WAhpv" /* Org ID */,
    },
  ],
  [
    "Optional OpenAI organization ID used to scope requests to your org.",
    {
      id: "xlrGHY" /* Optional OpenAI organization ID used to scope requests to your org. */,
    },
  ],
  [
    "Chat Completions Endpoint",
    {
      id: "6ooUjO" /* Chat Completions Endpoint */,
    },
  ],
  [
    "API endpoint used for OpenAI Chat Completion requests. If you use a customized endpoint, the endpoint must be 100% compatible with OpenAI's Chat Completion endpoint; otherwise, the app functionalities may not work properly.",
    {
      id: "nquHd3" /* API endpoint used for OpenAI Chat Completion requests. If you use a customized endpoint, t... */,
    },
  ],
  [
    "Responses API Endpoint",
    {
      id: "3_2Ug_" /* Responses API Endpoint */,
    },
  ],
  [
    "Whisper Endpoint",
    {
      id: "8uuCpi" /* Whisper Endpoint */,
    },
  ],
  [
    "Endpoint",
    {
      id: "FCKppt" /* Endpoint */,
    },
  ],
  [
    "OpenAI Chat Completions Endpoint",
    {
      id: "RazEn3" /* OpenAI Chat Completions Endpoint */,
    },
  ],
  [
    "Route requests via TypingMind Cloud",
    {
      id: "7aE5UL" /* Route requests via TypingMind Cloud */,
    },
  ],
  [
    "Anthropic Messages API Endpoint",
    {
      id: "CbuJhI" /* Anthropic Messages API Endpoint */,
    },
  ],
  [
    "API endpoint used for Alibaba Cloud OpenAI-compatible Responses API requests. If using a custom endpoint, make sure it is a proxy server that already handles CORS requests.",
    {
      id: "Lei8TB" /* API endpoint used for Alibaba Cloud OpenAI-compatible Responses API requests. If using a c... */,
    },
  ],
]);

export const unableToSaveProviderSettingsMessage = {
  id: "m-zVUp" /* Unable to save provider settings. Please try again. */,
};
