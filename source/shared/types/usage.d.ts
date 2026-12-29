import type { DateValue } from "./attachment";
import type { TokenPrice } from "./model";

/** Token counts as reported by the provider for one request. */
export interface RequestUsage {
  prompt_tokens?: number;
  completion_tokens?: number;
  cache_creation_input_tokens?: number;
  extended_cache_creation_input_tokens?: number;
  cache_read_input_tokens?: number;
  thinking_tokens?: number;
  image_completion_tokens?: number;
  completion_tokens_details?: { reasoning_tokens?: number };
  [key: string]: any;
}

/** One finished request, as passed to `getModelPrice`. */
export interface UsageRecord {
  chatID?: string;
  /** Model id. */
  model: string;
  /** "message" for replies. Anything else (titles, summaries, plugins) counts as enhanced usage. */
  type?: string;
  usage?: RequestUsage;
  modelInfo?: { pricePerMillionTokens?: Partial<TokenPrice> };
  recordedAt?: DateValue;
}

/** Running totals shown for a chat and for the whole account. */
export interface TokenUsage {
  totalCostUSD: number;
  totalTokens: number;
  totalCachedTokens?: number;
  totalReasoningTokens?: number;
  /** Usage by background work such as titles and summaries. */
  enhancedTokens: number;
  enhancedCostUSD: number;
  messageTokens: number;
  messageCostUSD: number;
  recordedAt?: DateValue;
}
