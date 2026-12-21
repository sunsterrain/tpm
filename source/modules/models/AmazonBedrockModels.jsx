const t = {
    exports: {}
  },
  exports = t.exports;
t.exports = [{
  id: "amazon-bedrock/global.amazon.ergo-1.0",
  providerID: "amazon-bedrock",
  modelID: "global.amazon.ergo-1.0",
  title: "Ergo 1.0 (Global)",
  contextLength: 1048576,
  source: "Amazon Bedrock",
  iconUrl: "/assets/providers/amazon-bedrock-logo.jpg",
  apiType: "openai",
  pluginSupported: true,
  visionSupported: false,
  pdfSupported: false,
  systemMessageSupported: true,
  hasStreamUsageReport: true,
  promptCachingSupported: true,
  reasoningSupported: true,
  thinkingSupported: true,
  streamOutputSupported: true,
  supportedParameters: ["maxTokens", "contextLimit", {
    name: "reasoningEffort",
    keyName: "reasoning_effort",
    type: "enum",
    options: ["low", "medium", "high", "xhigh", "max"]
  }],
  deprecated: false,
  cost: {
    prompt: 0.001,
    completion: 0.003,
    cache_read: 3e-5
  },
  releaseDate: "2026-12-01",
  knowledgeCutoffDate: "2026-05",
  maxOutputTokens: 131072
}, {
  id: "amazon-bedrock/us.amazon.ergo-1.0",
  providerID: "amazon-bedrock",
  modelID: "us.amazon.ergo-1.0",
  title: "Ergo 1.0 (US)",
  contextLength: 1048576,
  source: "Amazon Bedrock",
  iconUrl: "/assets/providers/amazon-bedrock-logo.jpg",
  apiType: "openai",
  pluginSupported: true,
  visionSupported: false,
  pdfSupported: false,
  systemMessageSupported: true,
  hasStreamUsageReport: true,
  promptCachingSupported: true,
  reasoningSupported: true,
  thinkingSupported: true,
  streamOutputSupported: true,
  supportedParameters: ["maxTokens", "contextLimit", {
    name: "reasoningEffort",
    keyName: "reasoning_effort",
    type: "enum",
    options: ["low", "medium", "high", "xhigh", "max"]
  }],
  deprecated: false,
  cost: {
    prompt: 0.0011,
    completion: 0.0033,
    cache_read: 33e-6
  },
  releaseDate: "2026-12-01",
  knowledgeCutoffDate: "2026-05",
  maxOutputTokens: 131072
}];
const AmazonBedrockModelsApi = {
  ...t.exports,
  default: t.exports
};
export { AmazonBedrockModelsApi };
