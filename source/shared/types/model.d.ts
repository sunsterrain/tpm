import type { DateValue } from "./attachment";

export type ModelApiType =
  | "openai"
  | "openai-response-api"
  | "claude"
  | "gemini"
  | "bedrock-claude";
export type ProviderTool = "PROVIDER_WEB_SEARCH" | "PROVIDER_CODE_EXECUTION" | (string & {});

/** US dollars per million tokens. */
export interface TokenPrice {
  prompt: number;
  completion: number;
  cache_creation?: number;
  cache_read?: number;
}

/**
 * The settings that can be changed per chat, agent or workspace. `null` means "leave it to the provider",
 * so the value isn't sent. Defaults are in features/models/modelDefaults.ts.
 */
export interface ModelParameters {
  /** Tone, language, style and format asked for in replies. */
  outputTone?: string;
  outputLanguage?: string;
  outputStyle?: string;
  outputFormat?: string;
  temperature: number | null;
  presencePenalty: number | null;
  frequencyPenalty: number | null;
  topP: number | null;
  topK: number | null;
  maxTokens: number | null;
  safetySettings: any;
  reasoningEffort: string | null;
  imageSize: string | null;
  promptCachingEnabled: boolean;
  /** Number of earlier messages to send. 0 sends all of them. */
  contextLimit: number;
  extraModelParamsEnabled: boolean;
  systemMessage?: string;
}

export type ModelParameterName = keyof ModelParameters;

/** A parameter whose choices or request field differ from the usual ones for this model. */
export interface SupportedParameter {
  name: ModelParameterName;
  /** Path in the request body, such as "reasoning.effort". */
  keyName?: string;
  type?: "enum" | (string & {});
  options?: string[];
  transformer?: "geminiThinkingBugdet" | "claudeThinkingAdaptive" | (string & {});
}

export interface HeaderRow {
  key: string;
  value: string;
  required?: boolean;
  isAuthHeader?: boolean;
}

export interface BodyRow {
  key: string;
  value?: any;
  type?: string;
}

export interface ModelCapabilities {
  pluginSupported?: boolean;
  visionSupported?: boolean;
  pdfSupported?: boolean;
  systemMessageSupported?: boolean;
  streamOutputSupported?: boolean;
  promptCachingSupported?: boolean;
  reasoningSupported?: boolean;
  thinkingSupported?: boolean;
  backgroundSupported?: boolean;
  userIdentitySupported?: boolean;
  hasStreamUsageReport?: boolean;
  externalImageURLSupported?: boolean;
  externalPDFURLSupported?: boolean;
  mixedToolsSupported?: boolean;
  responseModalitiesSupported?: boolean;
  thinkingBindingControls?: boolean;
}

/** A model in the catalog. */
export interface Model extends ModelCapabilities {
  /** True for a model the organisation runs through its own server. */
  isOrgRemoteModel?: boolean;
  /** Unique in the app. Chats and settings refer to models by this. */
  id: string;
  /** The name the provider knows it by, sent in requests. */
  modelID: string;
  providerID: string;
  title: string;
  source: string;
  apiType: ModelApiType;
  contextLength: number;
  maxOutputTokens?: number;
  details?: string;
  iconUrl?: string;
  cost?: TokenPrice;
  releaseDate?: string;
  knowledgeCutoffDate?: string | null;
  providerTools?: ProviderTool[];
  supportedParameters?: Array<ModelParameterName | SupportedParameter>;
  /** Cheaper model used for background work such as chat titles. */
  fastCheapFallback?: string;
  bodyParams?: Record<string, any>;
  bodyRows?: BodyRow[];
  anthropicBetaHeaders?: string[];
  new?: boolean;
  old?: boolean;
  deprecated?: boolean;
  availableSoon?: boolean;
  useTypingMindProxy?: boolean;
  expireTypingMindProxyAt?: DateValue;
  capabilitiesAutoCheck?: any;
  connectionParams?: any;
  description?: string;
  endpoint?: string;
  headerRows?: any[];
  installed?: boolean;
  pricePerMillionTokens?: Partial<TokenPrice>;
  system?: boolean;
  useProxy?: boolean;
}

/** A model the user added, saved by features/models/customModel/saveCustomModel.ts. */
export interface CustomModel extends ModelCapabilities {
  id: string;
  modelID: string;
  title: string;
  description?: string;
  iconUrl?: string;
  endpoint: string;
  apiType: ModelApiType;
  contextLength: number;
  headerRows?: HeaderRow[];
  bodyRows?: BodyRow[];
  skipAPIKey?: boolean;
  providerTools?: ProviderTool[];
  supportedParameters?: Model["supportedParameters"];
  capabilitiesAutoCheck?: boolean;
  pricePerMillionTokens?: Partial<TokenPrice>;
  createdAt?: DateValue;
  /** Send requests through TypingMind's proxy until the given time. */
  useTypingMindProxy?: boolean;
  expireTypingMindProxyAt?: number | null;
  useProxy?: boolean;
}

/** The part of a model that is copied onto a chat, so the chat still shows it after the model is gone. */
export interface ModelSummary {
  id: string;
  title: string;
  iconUrl?: string;
}
