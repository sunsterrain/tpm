const t = {
    exports: {}
  },
  exports = t.exports;
t.exports = [{
  id: "sakana/sakana-namazu",
  providerID: "sakana",
  modelID: "sakana-namazu",
  title: "Sakana Namazu",
  contextLength: 262144,
  source: "Sakana AI",
  iconUrl: "/assets/providers/sakana-logo.jpg",
  apiType: "openai-response-api",
  pluginSupported: true,
  visionSupported: true,
  pdfSupported: true,
  systemMessageSupported: true,
  hasStreamUsageReport: true,
  promptCachingSupported: true,
  reasoningSupported: true,
  thinkingSupported: true,
  streamOutputSupported: true,
  supportedParameters: ["temperature", "topP", "maxTokens", "contextLimit", "reasoningEffort"],
  deprecated: false,
  cost: {
    prompt: 95e-5,
    completion: 0.004,
    cache_read: 15e-5
  },
  releaseDate: "2026-08-03",
  maxOutputTokens: 65536
}, {
  id: "sakana/fugu",
  providerID: "sakana",
  modelID: "fugu",
  title: "Fugu",
  contextLength: 1e6,
  source: "Sakana AI",
  iconUrl: "/assets/providers/sakana-logo.jpg",
  apiType: "openai-response-api",
  pluginSupported: true,
  visionSupported: true,
  pdfSupported: true,
  systemMessageSupported: true,
  hasStreamUsageReport: true,
  promptCachingSupported: false,
  reasoningSupported: true,
  thinkingSupported: true,
  streamOutputSupported: true,
  supportedParameters: ["maxTokens", "contextLimit", "reasoningEffort"],
  deprecated: false,
  releaseDate: "2026-06-15",
  maxOutputTokens: 1e6
}, {
  id: "sakana/fugu-ultra",
  providerID: "sakana",
  modelID: "fugu-ultra",
  title: "Fugu Ultra",
  contextLength: 1e6,
  source: "Sakana AI",
  iconUrl: "/assets/providers/sakana-logo.jpg",
  apiType: "openai-response-api",
  pluginSupported: true,
  visionSupported: true,
  pdfSupported: true,
  systemMessageSupported: true,
  hasStreamUsageReport: true,
  promptCachingSupported: true,
  reasoningSupported: true,
  thinkingSupported: true,
  streamOutputSupported: true,
  supportedParameters: ["maxTokens", "contextLimit", "reasoningEffort"],
  deprecated: false,
  cost: {
    prompt: 0.005,
    completion: 0.03,
    cache_read: 5e-4
  },
  releaseDate: "2026-06-15",
  maxOutputTokens: 1e6
}];
const SakanaModelsApi = {
  ...t.exports,
  default: t.exports
};
export { SakanaModelsApi };
