let s = "tm_provider_tool_call";
const ProviderToolConstants_$ = {
  ANTHROPIC_CODE_EXECUTION: "anthropic_code_execution",
  OPENAI_CODE_EXECUTION: "openai_code_execution",
  GEMINI_CODE_EXECUTION: "gemini_code_execution"
};
const ProviderToolConstants_e = "tm_provider_tool_call_result";
const ProviderToolConstants_o = o => !!o?.webSearch?.calls?.some(Boolean) || Array.isArray(o?.content) && o.content.some(o => o.type === s);
export { ProviderToolConstants_o, s as m, ProviderToolConstants_e, ProviderToolConstants_$ };
