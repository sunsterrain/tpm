export const SAMPLE_PDF_DATA_URL =
  "data:application/pdf;base64,JVBERi0xLjQKMSAwIG9iago8PCAvVHlwZSAvQ2F0YWxvZyAvUGFnZXMgMiAwIFIgPj4KZW5kb2JqCjIgMCBvYmoKPDwgL1R5cGUgL1BhZ2VzIC9LaWRzIFszIDAgUl0gL0NvdW50IDEgPj4KZW5kb2JqCjMgMCBvYmoKPDwgL1R5cGUgL1BhZ2UgL1BhcmVudCAyIDAgUiAvTWVkaWFCb3ggWzAgMCAxMDAgMTAwXSAvQ29udGVudHMgNCAwIFIgPj4KZW5kb2JqCjQgMCBvYmoKPDwgL0xlbmd0aCAxNTYgPj4Kc3RyZWFtCnEKMCAwIDAgcmcKMTAgNDUgNSAyNSByZSBmCjEwIDQyIDI1IDUgcmUgZgozMCA0NSA1IDI1IHJlIGYKMzAgMTUgNSAyNSByZSBmCjUwIDcwIDI1IDUgcmUgZgo3MCA0NSA1IDI1IHJlIGYKNTAgNDIgMjUgNSByZSBmCjUwIDE1IDUgMjUgcmUgZgo1MCAxMCAyNSA1IHJlIGYKUQplbmRzdHJlYW0KZW5kb2JqCnhyZWYKMCA1CjAwMDAwMDAwMDAgNjU1MzUgZiAKMDAwMDAwMDAwOSAwMDAwMCBuIAowMDAwMDAwMDU4IDAwMDAwIG4gCjAwMDAwMDAxMTUgMDAwMDAwIG4gCjAwMDAwMDAyMDIgMDAwMDAwIG4gCnRyYWlsZXIKPDwgL1NpemUgNSAvUm9vdCAxIDAgUiA+PgpzdGFydHhyZWYKNDA5CiUlRU9GCg==";

export const defaultApiEndpoints = {
  openai: "https://api.openai.com/v1/chat/completions",
  "openai-response-api": "https://api.openai.com/v1/responses",
  claude: "https://api.anthropic.com/v1/messages",
  gemini: "https://generativelanguage.googleapis.com/v1beta/models",
};

export const modelInputClasses =
  "px-4 h-11 w-full text-sm bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 dark:placeholder:text-slate-400 placeholder:opacity-50 focus:ring-blue-600 focus:ring-2 focus:ring-inset border-none rounded-xl disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400";

export const formLabelClasses =
  "block antialiased text-sm font-semibold text-slate-900 leading-5 dark:text-white mb-2";

export const modelSectionHeadingClasses =
  "text-sm font-semibold text-slate-900 dark:text-white antialiased";

export const mapOpenRouterModel = (openRouterModel) => {
  let pricePerMillionTokens;
  const startsWithPrefix =
    openRouterModel.id.startsWith("anthropic/") ||
    openRouterModel.id.startsWith("~anthropic/");
  const visionSupported =
    openRouterModel.architecture?.input_modalities?.includes("image");
  const output_modalities = openRouterModel.architecture?.output_modalities;
  const canGenerateImages =
    openRouterModel.id !== "openrouter/auto" &&
    output_modalities?.includes("image");
  const pluginSupported =
    openRouterModel.supported_parameters?.includes("tools") ||
    openRouterModel.supported_parameters?.includes("tool_choice");
  const pdfSupported =
    openRouterModel.architecture?.input_modalities?.includes("file");
  const reasoningSupported =
    openRouterModel.supported_parameters?.includes("reasoning") ||
    openRouterModel.supported_parameters?.includes("include_reasoning");
  if (openRouterModel.pricing) {
    const getFixed = (completion) => {
      const completionPrice = Number(completion || 0);
      return completionPrice === -1
        ? -1
        : Number((1e6 * completionPrice).toFixed(4));
    };
    pricePerMillionTokens = {
      prompt: getFixed(openRouterModel.pricing?.prompt),
      completion: getFixed(openRouterModel.pricing?.completion),
      cache_creation: getFixed(openRouterModel.pricing?.input_cache_write),
      cache_read: getFixed(openRouterModel.pricing?.input_cache_read),
    };
    if (
      pricePerMillionTokens.prompt === -1 ||
      pricePerMillionTokens.completion === -1
    ) {
      pricePerMillionTokens = undefined;
    }
  }
  const result = {
    modelID: openRouterModel.id,
    title: openRouterModel.name,
    contextLength: openRouterModel.context_length || 128e3,
    iconUrl: "/assets/providers/openrouter-logo.png",
    endpoint: startsWithPrefix
      ? "https://openrouter.ai/api/v1/messages"
      : "https://openrouter.ai/api/v1/chat/completions",
    description: openRouterModel.description || openRouterModel.name,
    apiType: startsWithPrefix ? "claude" : "openai",
    pluginSupported,
    visionSupported,
    pdfSupported,
    systemMessageSupported: true,
    hasStreamUsageReport: true,
    promptCachingSupported:
      openRouterModel.pricing?.input_cache_read !== undefined,
    reasoningSupported,
    thinkingSupported: reasoningSupported,
    streamOutputSupported: true,
    deprecated:
      !!openRouterModel.expiration_date &&
      new Date(openRouterModel.expiration_date) < new Date(),
    knowledgeCutoffDate: openRouterModel.knowledge_cutoff,
    supportedParameters: [],
    bodyRows: canGenerateImages
      ? [
          {
            key: "modalities",
            value: JSON.stringify(output_modalities),
            type: "object",
          },
        ]
      : [],
    pricePerMillionTokens,
  };
  if (openRouterModel.supported_parameters?.includes("temperature")) {
    result.supportedParameters.push("temperature");
  }
  if (openRouterModel.supported_parameters?.includes("top_p")) {
    result.supportedParameters.push("topP");
  }
  if (openRouterModel.supported_parameters?.includes("max_tokens")) {
    result.supportedParameters.push("maxTokens", "contextLimit");
  }
  if (reasoningSupported) {
    result.supportedParameters.push(
      startsWithPrefix
        ? {
            name: "reasoningEffort",
            transformer: "claudeThinkingAdaptive",
            options: ["low", "medium", "high"],
          }
        : "reasoningEffort",
    );
  }
  if (openRouterModel.supported_parameters?.includes("frequency_penalty")) {
    result.supportedParameters.push("frequencyPenalty");
  }
  if (openRouterModel.supported_parameters?.includes("presence_penalty")) {
    result.supportedParameters.push("presencePenalty");
  }
  if (startsWithPrefix) {
    result.supportedParameters.push("promptCachingEnabled");
  }
  if (openRouterModel.top_provider?.max_completion_tokens) {
    result.maxOutputTokens = openRouterModel.top_provider.max_completion_tokens;
  }
  if (openRouterModel.created) {
    result.releaseDate = new Date(1e3 * openRouterModel.created)
      .toISOString()
      .split("T")[0];
  }
  return result;
};

export const customParamTypeOptions = ["string", "number", "boolean", "object"];
export const detailEditButtonClasses =
  "focus-visible:outline-slate-900 text-slate-900 dark:text-white disabled:cursor-default disabled:bg-transparent disabled:text-neutral-400 transition-colors hover:bg-slate-900/20 active:bg-slate-900/25 h-10 flex items-center justify-center rounded-xl gap-2";
