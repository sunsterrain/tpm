import type { Message } from "../../shared/types";
export const PROVIDER_TOOL_CALL_TYPE = "tm_provider_tool_call";
export const PROVIDER_TOOL_IDS = {
  ANTHROPIC_CODE_EXECUTION: "anthropic_code_execution",
  OPENAI_CODE_EXECUTION: "openai_code_execution",
  GEMINI_CODE_EXECUTION: "gemini_code_execution",
};

export const PROVIDER_TOOL_CALL_RESULT_TYPE = "tm_provider_tool_call_result";
export const hasProviderToolCalls = (message: Message) =>
  !!message?.webSearch?.calls?.some(Boolean) ||
  (Array.isArray(message?.content) &&
    message.content.some((item: any) => item.type === PROVIDER_TOOL_CALL_TYPE));
