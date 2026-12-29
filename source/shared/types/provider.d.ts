import type {
  BodyRow,
  HeaderRow,
  ModelApiType,
  SupportedParameter,
  ModelParameterName,
} from "./model";
import type { RequestUsage } from "./usage";

export interface ProviderApi {
  type: ModelApiType;
  /** Can contain setting names in braces, filled in from the user's provider settings. */
  endpoint: string;
  supportedParameters?: Array<ModelParameterName | SupportedParameter>;
  providerToolDefinitions?: any;
}

/** One field on a provider's settings form. */
export interface ProviderSettingDefinition {
  name: string;
  label: string;
  type: "password" | "text" | "boolean";
  placeholder?: string;
  description?: string;
  required?: boolean;
  defaultValue?: string | boolean;
}

export interface Provider {
  id: string;
  title: string;
  iconURL: string;
  guideURL: string;
  apiTypes: ProviderApi[];
  settingDefinitions: ProviderSettingDefinition[];
  headerRows: HeaderRow[];
  bodyRows?: BodyRow[];
  testAPIKeyEndpoint?: string;
  testModelID?: string;
  useTypingMindProxy?: string;
  /** Shipped with the app, as opposed to added by the user. */
  system?: boolean;
}

/** Body of a failed request to an AI provider or to the TypingMind proxy. */
export interface ProviderErrorBody {
  error?: any;
  code?: string | number;
  type?: string;
  message?: string;
  /** Text written for the user, sent by the TypingMind proxy. */
  userMessage?: string;
  paymentUrl?: string;
  param?: string;
  [key: string]: any;
}

/** One entry of OpenRouter's model list. */
export interface OpenRouterModel {
  id: string;
  name: string;
  description?: string;
  context_length?: number;
  /** Unix time in seconds. */
  created?: number;
  top_provider?: { max_completion_tokens?: number; context_length?: number; [key: string]: any };
  /** ISO date after which the model stops working. */
  expiration_date?: string | null;
  knowledge_cutoff?: string;
  architecture?: { input_modalities?: string[]; output_modalities?: string[] };
  supported_parameters?: string[];
  /** Dollars per token, as text. */
  pricing?: {
    prompt?: string;
    completion?: string;
    input_cache_write?: string;
    input_cache_read?: string;
  };
}

/** JSON Schema of a tool's parameters, as plugins and MCP servers send it. */
export interface ToolParameterSchema {
  type?: string | string[];
  title?: string;
  description?: string;
  format?: string;
  enum?: any[];
  nullable?: boolean;
  default?: unknown;
  example?: unknown;
  properties?: Record<string, ToolParameterSchema>;
  required?: string[];
  items?: ToolParameterSchema;
  anyOf?: ToolParameterSchema[];
  oneOf?: ToolParameterSchema[];
  allOf?: ToolParameterSchema[];
  [key: string]: any;
}

/** One chunk of a streamed OpenAI-style reply. */
export interface CompletionChunk {
  error?: any;
  type?: string;
  message?: string;
  usage?: RequestUsage | null;
  citations?: string[];
  choices?: { delta?: CompletionDelta; finish_reason?: string | null; [key: string]: any }[];
  [key: string]: any;
}

export interface CompletionDelta {
  content?: any;
  reasoning?: string;
  reasoning_content?: string;
  annotations?: any[];
  images?: any[];
  tool_calls?: any[];
  [key: string]: any;
}

/** Gemini's reply, whole or one streamed chunk. */
export interface GeminiResponse {
  candidates?: {
    finishReason?: string;
    content?: { parts?: any[] };
    groundingMetadata?: any;
    [key: string]: any;
  }[];
  responseId?: string;
  usageMetadata?: {
    promptTokenCount?: number;
    candidatesTokenCount?: number;
    cachedContentTokenCount?: number;
    totalTokenCount?: number;
    thoughtsTokenCount?: number;
    candidatesTokensDetails?: { modality: string; tokenCount: number }[];
    [key: string]: any;
  };
  [key: string]: any;
}
