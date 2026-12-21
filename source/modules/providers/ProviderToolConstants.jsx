let ProviderToolConstantsApi;
let s = "tm_provider_tool_call";
ProviderToolConstantsApi = {
  $: {
    ANTHROPIC_CODE_EXECUTION: "anthropic_code_execution",
    OPENAI_CODE_EXECUTION: "openai_code_execution",
    GEMINI_CODE_EXECUTION: "gemini_code_execution"
  },
  m: s,
  e: "tm_provider_tool_call_result",
  o: o => !!o?.webSearch?.calls?.some(Boolean) || Array.isArray(o?.content) && o.content.some(o => o.type === s)
};
export { ProviderToolConstantsApi };
