let PROVIDER_TOOL_CALL_TYPE = "tm_provider_tool_call";
const PROVIDER_TOOL_IDS = {
  ANTHROPIC_CODE_EXECUTION: "anthropic_code_execution",
  OPENAI_CODE_EXECUTION: "openai_code_execution",
  GEMINI_CODE_EXECUTION: "gemini_code_execution",
};
const PROVIDER_TOOL_CALL_RESULT_TYPE = "tm_provider_tool_call_result";
const hasProviderToolCalls = (o) =>
  !!o?.webSearch?.calls?.some(Boolean) ||
  (Array.isArray(o?.content) &&
    o.content.some((o) => o.type === PROVIDER_TOOL_CALL_TYPE));
export {
  hasProviderToolCalls,
  PROVIDER_TOOL_CALL_TYPE,
  PROVIDER_TOOL_CALL_RESULT_TYPE,
  PROVIDER_TOOL_IDS,
};
