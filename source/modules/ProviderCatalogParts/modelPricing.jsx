import { calculateTokenCost } from "./calculateTokenCost.jsx";
import { R } from "../ProviderCatalog.jsx";
export function createModelPricing() {
  return {
    "gpt-6.2-astra": {
      prompt: 0.008,
      completion: 0.04,
      cache_read: 4e-4,
      cache_creation: 0.01
    },
    "gpt-6.2-sol": {
      prompt: 0.002,
      completion: 0.01,
      cache_read: 1e-4,
      cache_creation: 0.0025
    },
    "gpt-6-astra-pro": {
      prompt: 0.01,
      completion: 0.05,
      cache_read: 0.001,
      cache_creation: 0.0125
    },
    "gpt-6-astra": {
      prompt: 0.01,
      completion: 0.05,
      cache_read: 0.001,
      cache_creation: 0.0125
    },
    "gpt-6.1-sol": {
      prompt: 0.002,
      completion: 0.01,
      cache_read: 1e-4,
      cache_creation: 0.0025
    },
    "gpt-6.1-sol-pro": {
      prompt: 0.002,
      completion: 0.01,
      cache_read: 1e-4,
      cache_creation: 0.0025
    },
    "gpt-6.1-terra": {
      prompt: 0.001,
      completion: 0.005,
      cache_read: 5e-5,
      cache_creation: 0.00125
    },
    "gpt-6-sol": {
      prompt: 0.002,
      completion: 0.01,
      cache_read: 2e-4,
      cache_creation: 0.0025
    },
    "gpt-6-luna": {
      prompt: 1e-4,
      completion: 5e-4,
      cache_read: 1e-5,
      cache_creation: 125e-6
    },
    "gpt-5.6-sol": {
      prompt: 0.005,
      completion: 0.03,
      cache_read: 5e-4,
      cache_creation: 0.00625
    },
    "gpt-5.6-sol-fast": {
      prompt: 0.01,
      completion: 0.06,
      cache_read: 0.001,
      cache_creation: 0.0125
    },
    "gpt-5.6-terra": {
      prompt: 0.002,
      completion: 0.012,
      cache_read: 2e-4,
      cache_creation: 0.0025
    },
    "gpt-5.6-luna": {
      prompt: 2e-4,
      completion: 0.0012,
      cache_read: 2e-5,
      cache_creation: 25e-5
    },
    "gpt-5.5": {
      prompt: 0.005,
      completion: 0.03,
      cache_read: 5e-4
    },
    "gpt-5.5-pro": {
      prompt: 0.03,
      completion: 0.18
    },
    "gpt-5.4-2026-03-05": {
      prompt: 0.0025,
      completion: 0.015,
      cache_read: 25e-5
    },
    "gpt-5.4-mini": {
      prompt: 75e-5,
      completion: 0.0045,
      cache_read: 75e-6
    },
    "gpt-5.4-nano": {
      prompt: 2e-4,
      completion: 0.00125,
      cache_read: 2e-5
    },
    "gpt-5.4-pro-2026-03-05": {
      prompt: 0.03,
      completion: 0.18
    },
    "gpt-5-pro": {
      prompt: 0.015,
      completion: 0.12
    },
    "gpt-5-codex": {
      prompt: 0.00125,
      completion: 0.01,
      cache_read: 125e-6
    },
    "gpt-5.1-codex": {
      prompt: 0.00125,
      completion: 0.01,
      cache_read: 125e-6
    },
    "gpt-5.1": {
      prompt: 0.00125,
      completion: 0.01,
      cache_read: 125e-6
    },
    "gpt-5.1-codex-max": {
      prompt: 0.00125,
      completion: 0.01,
      cache_read: 125e-6
    },
    "gpt-5.1-chat-latest": {
      prompt: 0.00125,
      completion: 0.01,
      cache_read: 125e-6
    },
    "gpt-5.2": {
      prompt: 0.00175,
      completion: 0.014,
      cache_read: 0.18 / 1e3
    },
    "gpt-5.2-chat-latest": {
      prompt: 0.00175,
      completion: 0.014,
      cache_read: 0.18 / 1e3
    },
    "gpt-5.2-pro": {
      prompt: 0.021,
      completion: 0.168
    },
    "gpt-5.2-codex": {
      prompt: 0.00175,
      completion: 0.014,
      cache_read: 175e-6
    },
    "gpt-5.3-codex": {
      prompt: 0.00175,
      completion: 0.014,
      cache_read: 175e-6
    },
    "gpt-5.3-chat-latest": {
      prompt: 0.00175,
      completion: 0.014,
      cache_read: 175e-6
    },
    "gpt-5": {
      prompt: 0.00125,
      completion: 0.01,
      cache_read: 125e-6
    },
    "gpt-5-mini": {
      prompt: 25e-5,
      completion: 0.002,
      cache_read: 25e-6
    },
    "gpt-5-nano": {
      prompt: 5e-5,
      completion: 4e-4,
      cache_read: 5e-6
    },
    "gpt-5-chat-latest": {
      prompt: 0.00125,
      completion: 0.01,
      cache_read: 125e-6
    },
    "o1-pro": {
      prompt: 0.15,
      completion: 0.6
    },
    "codex-mini-latest": {
      prompt: 0.0015,
      completion: 0.006,
      cache_read: 375e-6
    },
    "o3-mini": {
      prompt: 0.0011,
      completion: 0.0044,
      cache_read: 55e-5
    },
    o1: {
      prompt: 0.015,
      completion: 0.06,
      cache_read: 0.0075
    },
    "o1-preview": {
      prompt: 0.015,
      completion: 0.06,
      cache_read: 0.0075
    },
    "o1-mini": {
      prompt: 0.0011,
      completion: 0.0044,
      cache_read: 55e-5
    },
    o3: {
      prompt: 0.002,
      completion: 0.008,
      cache_read: 5e-4
    },
    "o3-pro": {
      prompt: 0.02,
      completion: 0.08
    },
    "o4-mini": {
      prompt: 0.0011,
      completion: 0.0044,
      cache_read: 275e-6
    },
    "gpt-4": {
      prompt: 0.03,
      completion: 0.06
    },
    "gpt-4-0613": {
      prompt: 0.03,
      completion: 0.06
    },
    "gpt-4-1106-preview": {
      prompt: 0.01,
      completion: 0.03
    },
    "gpt-4-0125-preview": {
      prompt: 0.01,
      completion: 0.03
    },
    "chatgpt-4o-latest": {
      prompt: 0.005,
      completion: 0.015
    },
    "gpt-4o": {
      prompt: 0.0025,
      completion: 0.01,
      cache_read: 0.00125
    },
    "gpt-4o-search-preview": {
      prompt: 0.0025,
      completion: 0.01
    },
    "gpt-4o-mini-search-preview": {
      prompt: 15e-5,
      completion: 6e-4
    },
    "gpt-4.5-preview": {
      prompt: 0.075,
      completion: 0.15,
      cache_read: 0.0375
    },
    "gpt-4.1": {
      prompt: 0.002,
      completion: 0.008,
      cache_read: 5e-4
    },
    "gpt-4.1-mini": {
      prompt: 4e-4,
      completion: 0.0016,
      cache_read: 1e-4
    },
    "gpt-4.1-nano": {
      prompt: 1e-4,
      completion: 4e-4,
      cache_read: 25e-6
    },
    "gpt-4o-2024-08-06": {
      prompt: 0.0025,
      completion: 0.01,
      cache_read: 0.00125
    },
    "gpt-4o-2024-11-20": {
      prompt: 0.0025,
      completion: 0.01,
      cache_read: 0.00125
    },
    "gpt-4o-mini": {
      prompt: 15e-5,
      completion: 6e-4,
      cache_read: 75e-6
    },
    "gpt-4-turbo": {
      prompt: 0.01,
      completion: 0.03
    },
    "gpt-4-turbo-preview": {
      prompt: 0.01,
      completion: 0.03
    },
    "gpt-3.5-turbo": {
      prompt: 5e-4,
      completion: 0.0015
    },
    "gpt-3.5-turbo-16k": {
      prompt: 0.003,
      completion: 0.004
    },
    "gpt-3.5-turbo-1106": {
      prompt: 0.0015,
      completion: 0.002
    },
    "gpt-3.5-turbo-0125": {
      prompt: 5e-4,
      completion: 0.0015
    },
    "claude-3-5-sonnet-20240620": {
      prompt: 0.003,
      completion: 0.015,
      cache_creation: 0.00375,
      extended_cache_creation: 0.006,
      cache_read: 3e-4
    },
    "claude-3-7-sonnet-latest": {
      prompt: 0.003,
      completion: 0.015,
      cache_creation: 0.00375,
      extended_cache_creation: 0.006,
      cache_read: 3e-4
    },
    "claude-opus-4-0": {
      prompt: 0.015,
      completion: 0.075,
      cache_creation: 0.01875,
      extended_cache_creation: 0.03,
      cache_read: 0.0015
    },
    "claude-opus-4-1": {
      prompt: 0.015,
      completion: 0.075,
      cache_creation: 0.01875,
      extended_cache_creation: 0.03,
      cache_read: 0.0015
    },
    "claude-opus-4-5-20251101": {
      prompt: 0.005,
      completion: 0.025,
      cache_creation: 0.0065,
      extended_cache_creation: 0.01,
      cache_read: 5e-4
    },
    "claude-opus-4-6": {
      prompt: 0.005,
      completion: 0.025,
      cache_creation: 0.00625,
      extended_cache_creation: 0.01,
      cache_read: 5e-4
    },
    "claude-opus-4-6-1m": {
      prompt: 0.005,
      completion: 0.025,
      cache_creation: 0.00625,
      extended_cache_creation: 0.01,
      cache_read: 5e-4
    },
    "claude-opus-4-7": {
      prompt: 0.005,
      completion: 0.025,
      cache_creation: 0.00625,
      extended_cache_creation: 0.01,
      cache_read: 5e-4
    },
    "claude-opus-4-8": {
      prompt: 0.005,
      completion: 0.025,
      cache_creation: 0.00625,
      extended_cache_creation: 0.01,
      cache_read: 5e-4
    },
    "claude-opus-5-5": {
      prompt: 0.004,
      completion: 0.02,
      cache_creation: 0.005,
      extended_cache_creation: 0.008,
      cache_read: 2e-4
    },
    "claude-opus-5": {
      prompt: 0.005,
      completion: 0.025,
      cache_creation: 0.00625,
      extended_cache_creation: 0.01,
      cache_read: 5e-4
    },
    "claude-fable-5-2": {
      prompt: 0.008,
      completion: 0.04,
      cache_creation: 0.01,
      extended_cache_creation: 0.016,
      cache_read: 2e-4
    },
    "claude-fable-5-1": {
      prompt: 0.01,
      completion: 0.05,
      cache_creation: 0.0125,
      extended_cache_creation: 0.02,
      cache_read: 25e-5
    },
    "claude-fable-5": {
      prompt: 0.01,
      completion: 0.05,
      cache_creation: 0.0125,
      extended_cache_creation: 0.02,
      cache_read: 0.001
    },
    "claude-sonnet-5-5": {
      prompt: 0.002,
      completion: 0.01,
      cache_creation: 0.0025,
      extended_cache_creation: 0.004,
      cache_read: 2e-4
    },
    "claude-sonnet-5": {
      prompt: 0.002,
      completion: 0.01,
      cache_creation: 0.0025,
      extended_cache_creation: 0.004,
      cache_read: 2e-4
    },
    "claude-sonnet-4-0": {
      prompt: 0.003,
      completion: 0.015,
      cache_creation: 0.00375,
      extended_cache_creation: 0.006,
      cache_read: 3e-4
    },
    "claude-sonnet-4-6": {
      prompt: 0.003,
      completion: 0.015,
      cache_creation: 0.00375,
      extended_cache_creation: 0.006,
      cache_read: 3e-4
    },
    "claude-sonnet-4-6-1m": {
      prompt: 0.003,
      completion: 0.015,
      cache_creation: 0.00375,
      extended_cache_creation: 0.006,
      cache_read: 3e-4
    },
    "claude-sonnet-4-5": {
      prompt: 0.003,
      completion: 0.015,
      cache_creation: 0.00375,
      extended_cache_creation: 0.006,
      cache_read: 3e-4
    },
    "claude-sonnet-4-5-1m": {
      prompt: 0.003,
      completion: 0.015,
      cache_creation: 0.00375,
      extended_cache_creation: 0.006,
      cache_read: 3e-4
    },
    "claude-sonnet-4-0-1m": {
      prompt: 0.006,
      completion: 0.0225,
      cache_creation: 0.00375,
      extended_cache_creation: 0.006,
      cache_read: 3e-4
    },
    "claude-3-5-sonnet-20241022": {
      prompt: 0.003,
      completion: 0.015,
      cache_creation: 0.00375,
      extended_cache_creation: 0.006,
      cache_read: 3e-4
    },
    "claude-3-opus-20240229": {
      prompt: 0.015,
      completion: 0.075
    },
    "claude-3-sonnet-20240229": {
      prompt: 0.003,
      completion: 0.015
    },
    "claude-3-haiku-20240307": {
      prompt: 25e-5,
      completion: 0.00125,
      cache_creation: 3e-4,
      extended_cache_creation: 5e-4,
      cache_read: 3e-5
    },
    "claude-3-5-haiku-20241022": {
      prompt: 8e-4,
      completion: 0.004,
      cache_creation: 0.001,
      extended_cache_creation: 0.0016,
      cache_read: 8e-5
    },
    "claude-haiku-5-5": {
      prompt: 1e-4,
      prompt_tooltip: ">100k tokens: $0.50",
      completion: 5e-4,
      completion_tooltip: ">100k tokens: $2.50",
      cache_creation: 125e-6,
      cache_creation_tooltip: ">100k tokens: $0.625",
      extended_cache_creation: 2e-4,
      cache_read: 1e-5,
      cache_read_tooltip: ">100k tokens: $0.05",
      costFunction: ({
        promptTokens = 0,
        completionTokens = 0,
        cacheCreationTokens = 0,
        extendedCacheCreationTokens = 0,
        cacheReadTokens = 0
      }) => {
        let n = {
          prompt: 0.1,
          completion: 0.5,
          cacheCreation: 0.125,
          extendedCacheCreation: 0.2,
          cacheRead: 0.01
        };
        return promptTokens + cacheCreationTokens + extendedCacheCreationTokens + cacheReadTokens > 1e5 && (n = {
          prompt: 0.5,
          completion: 2.5,
          cacheCreation: 0.625,
          extendedCacheCreation: 1,
          cacheRead: 0.05
        }), (n.prompt * promptTokens + n.completion * completionTokens + n.cacheCreation * cacheCreationTokens + n.extendedCacheCreation * extendedCacheCreationTokens + n.cacheRead * cacheReadTokens) / 1e6;
      }
    },
    "claude-haiku-4-5-20251001": {
      prompt: 0.001,
      completion: 0.005,
      cache_creation: 0.00125,
      extended_cache_creation: 0.002,
      cache_read: 1e-4
    },
    "claude-v1": {
      prompt: 0.01102,
      completion: 0.03268
    },
    "claude-v1-100k": {
      prompt: 0.01102,
      completion: 0.03268
    },
    "claude-instant-v1": {
      prompt: 0.00163,
      completion: 0.00551
    },
    "claude-instant-v1-100k": {
      prompt: 0.00163,
      completion: 0.00551
    },
    "claude-1": {
      prompt: 0.01102,
      completion: 0.03268
    },
    "claude-1-100k": {
      prompt: 0.01102,
      completion: 0.03268
    },
    "claude-instant-1-100k": {
      prompt: 0.00163,
      completion: 0.00551
    },
    "gemini-pro": {
      prompt: 5e-4,
      completion: 0.0015
    },
    "gemini-1.5-pro": {
      prompt: 0.00125,
      prompt_tooltip: ">128k tokens: $2.50",
      completion: 0.005,
      completion_tooltip: ">128k tokens: $10.00",
      cache_creation: 0.0045,
      cache_read: 3125e-7,
      cache_read_tooltip: ">128k tokens: $0.625",
      costFunction: calculateTokenCost
    },
    "gemini-1.5-flash-latest": {
      prompt: 75e-6,
      prompt_tooltip: ">128k tokens: $0.15",
      completion: 3e-4,
      completion_tooltip: ">128k tokens: $0.6",
      cache_creation: 0.001,
      cache_read: 1875e-8,
      cache_read_tooltip: ">128k tokens: $0.0375",
      costFunction: calculateTokenCost
    },
    "gemini-1.5-pro-exp-0801": {
      prompt: 0.00125,
      prompt_tooltip: ">128k tokens: $2.50",
      completion: 0.005,
      completion_tooltip: ">128k tokens: $10",
      cache_creation: 0.0045,
      cache_read: 3125e-7,
      cache_read_tooltip: ">128k tokens: $0.625",
      costFunction: calculateTokenCost
    },
    "gemini-1.5-flash-exp-0827": {
      prompt: 75e-6,
      prompt_tooltip: ">128k tokens: $0.15",
      completion: 3e-4,
      completion_tooltip: ">128k tokens: $0.6",
      cache_creation: 0.001,
      cache_read: 1875e-8,
      cache_read_tooltip: ">128k tokens: $0.0375",
      costFunction: calculateTokenCost
    },
    "gemini-1.5-flash-8b-exp-0827": {
      prompt: 375e-7,
      prompt_tooltip: ">128k tokens: $0.075",
      completion: 15e-5,
      completion_tooltip: ">128k tokens: $0.3",
      cache_creation: 25e-5,
      cache_read: 1e-5,
      cache_read_tooltip: ">128k tokens: $0.02",
      costFunction: calculateTokenCost
    },
    "gemini-1.5-pro-exp-0827": {
      prompt: 0.00125,
      prompt_tooltip: ">128k tokens: $2.50",
      completion: 0.005,
      completion_tooltip: ">128k tokens: $10",
      cache_creation: 0.0045,
      cache_read: 3125e-7,
      cache_read_tooltip: ">128k tokens: $0.625",
      costFunction: calculateTokenCost
    },
    "gemini-1.5-pro-002": {
      prompt: 0.00125,
      prompt_tooltip: ">128k tokens: $2.50",
      completion: 0.005,
      completion_tooltip: ">128k tokens: $10",
      cache_creation: 0.0045,
      cache_read: 3125e-7,
      cache_read_tooltip: ">128k tokens: $0.625",
      costFunction: calculateTokenCost
    },
    "gemini-1.5-flash-002": {
      prompt: 75e-6,
      prompt_tooltip: ">128k tokens: $0.15",
      completion: 3e-4,
      completion_tooltip: ">128k tokens: $0.6",
      cache_creation: 0.001,
      cache_read: 1875e-8,
      cache_read_tooltip: ">128k tokens: $0.0375",
      costFunction: calculateTokenCost
    },
    "gemini-1.5-flash-8b-exp-0924": {
      prompt: 375e-7,
      prompt_tooltip: ">128k tokens: $0.075",
      completion: 15e-5,
      completion_tooltip: ">128k tokens: $0.3",
      cache_creation: 25e-5,
      cache_read: 1e-5,
      cache_read_tooltip: ">128k tokens: $0.02",
      costFunction: calculateTokenCost
    },
    "gemini-2.5-pro-preview-03-25": {
      prompt: 0.00125,
      prompt_tooltip: ">200k tokens: $2.50",
      completion: 0.01,
      completion_tooltip: ">200k tokens: $15",
      cache_creation: 0.0045,
      cache_read: 31e-5,
      cache_read_tooltip: ">200k tokens: $0.625",
      costFunction: calculateTokenCost
    },
    "gemini-2.5-flash-preview-04-17": {
      prompt: 15e-5,
      completion: 6e-4,
      completion_tooltip: "Thinking: $3.5",
      cache_creation: 0.001,
      cache_read: 375e-7,
      costFunction: calculateTokenCost
    },
    "gemini-2.5-flash-preview-05-20": {
      prompt: 0.00125,
      prompt_tooltip: ">200k tokens: $2.50",
      completion: 0.01,
      completion_tooltip: ">200k tokens: $15",
      cache_creation: 0.0045,
      cache_read: 31e-5,
      cache_read_tooltip: ">200k tokens: $0.625",
      costFunction: calculateTokenCost
    },
    "gemini-2.5-pro-preview-05-06": {
      prompt: 0.00125,
      prompt_tooltip: ">200k tokens: $2.50",
      completion: 0.01,
      completion_tooltip: ">200k tokens: $15",
      cache_creation: 0.0045,
      cache_read: 31e-5,
      cache_read_tooltip: ">200k tokens: $0.625",
      costFunction: calculateTokenCost
    },
    "gemini-2.0-flash": {
      prompt: 1e-4,
      completion: 4e-4,
      cache_creation: 0.001,
      cache_read: 25e-6
    },
    "gemini-2.0-flash-lite": {
      prompt: 75e-6,
      completion: 3e-4
    },
    "gemini-2.5-pro-preview-06-05": {
      prompt: 0.00125,
      prompt_tooltip: ">200k tokens: $2.50",
      completion: 0.01,
      completion_tooltip: ">200k tokens: $15",
      cache_creation: 0.0045,
      cache_read: 31e-5,
      cache_read_tooltip: ">200k tokens: $0.625",
      costFunction: calculateTokenCost
    },
    "gemini-2.5-flash": {
      prompt: 3e-4,
      completion: 0.0025,
      cache_creation: 0.001,
      cache_read: 75e-6,
      costFunction: calculateTokenCost
    },
    "gemini-2.5-flash-preview-09-2025": {
      prompt: 3e-4,
      completion: 0.0025,
      cache_creation: 0.001,
      cache_read: 75e-6,
      costFunction: calculateTokenCost
    },
    "gemini-2.5-flash-lite-preview-06-17": {
      prompt: 1e-4,
      completion: 4e-4,
      cache_creation: 0.001,
      cache_read: 25e-6,
      costFunction: calculateTokenCost
    },
    "gemini-2.5-flash-lite-preview-09-2025": {
      prompt: 1e-4,
      completion: 4e-4,
      cache_creation: 0.001,
      cache_read: 25e-6,
      costFunction: calculateTokenCost
    },
    "gemini-2.5-pro": {
      prompt: 0.00125,
      prompt_tooltip: ">200k tokens: $2.50",
      completion: 0.01,
      completion_tooltip: ">200k tokens: $15",
      cache_creation: 0.0045,
      cache_read: 31e-5,
      cache_read_tooltip: ">200k tokens: $0.625",
      costFunction: calculateTokenCost
    },
    "gemini-2.5-flash-image-preview": {
      prompt: 3e-4,
      completion: 0.03
    },
    "gemini-4-neon": {
      prompt: 0.003,
      completion: 0.015,
      cache_read: 15e-5,
      costFunction: calculateTokenCost
    },
    "gemini-4-hydrogen": {
      prompt: 0.0015,
      completion: 0.0075,
      cache_read: 75e-6,
      costFunction: calculateTokenCost
    },
    "gemini-4-carbon": {
      prompt: 0.002,
      prompt_tooltip: "Starting Dec 1, 2026: $4",
      completion: 0.01,
      completion_tooltip: "Starting Dec 1, 2026: $20",
      cache_read: 1e-4,
      cache_read_tooltip: "Starting Dec 1, 2026: $0.20",
      costFunction: calculateTokenCost
    },
    "gemini-4-argon": {
      prompt: 0.002,
      prompt_tooltip: "Starting Dec 1, 2026: $4",
      completion: 0.01,
      completion_tooltip: "Starting Dec 1, 2026: $20",
      cache_read: 1e-4,
      cache_read_tooltip: "Starting Dec 1, 2026: $0.20",
      costFunction: calculateTokenCost
    },
    "gemini-nano-banana-2.1": {
      prompt: 0.0015,
      completion: 0.0075,
      costFunction: calculateTokenCost
    },
    "gemini-3.1-flash-image": {
      prompt: 5e-4,
      completion: 0.003,
      costFunction: calculateTokenCost
    },
    "gemini-3.1-flash-image-preview": {
      prompt: 25e-5,
      completion: 0.0015,
      costFunction: calculateTokenCost
    },
    "gemini-3.1-flash-lite-image": {
      prompt: 25e-5,
      completion: 0.0015,
      costFunction: calculateTokenCost
    },
    "gemini-3.1-flash-lite-preview": {
      prompt: 25e-5,
      completion: 0.0015,
      cache_creation: 0.001,
      cache_read: 25e-6
    },
    "gemini-3.1-flash-lite": {
      prompt: 25e-5,
      completion: 0.0015,
      cache_creation: 0.001,
      cache_read: 25e-6
    },
    "gemini-3.5-flash": {
      prompt: 0.0015,
      completion: 0.009,
      cache_creation: 0.001,
      cache_read: 15e-5
    },
    "gemini-3.7-flash": {
      prompt: 75e-5,
      prompt_tooltip: "Starting Jan 1, 2027: $1.50",
      completion: 0.00375,
      completion_tooltip: "Starting Jan 1, 2027: $7.50",
      cache_creation: 5e-4,
      cache_read: 75e-6,
      cache_read_tooltip: "Starting Jan 1, 2027: $0.15",
      costFunction: calculateTokenCost
    },
    "gemini-3.8-flash": {
      prompt: 75e-5,
      prompt_tooltip: "Starting Jan 1, 2027: $1.50",
      completion: 0.00375,
      completion_tooltip: "Starting Jan 1, 2027: $7.50",
      cache_creation: 5e-4,
      cache_read: 75e-6,
      cache_read_tooltip: "Starting Jan 1, 2027: $0.15",
      costFunction: calculateTokenCost
    },
    "gemini-3.6-flash": {
      prompt: 0.0015,
      completion: 0.0075,
      cache_creation: 0.001,
      cache_read: 15e-5
    },
    "gemini-3.5-flash-lite": {
      prompt: 3e-4,
      completion: 0.0025,
      cache_creation: 0.001,
      cache_read: 0.03 / 1e3
    },
    "gemini-3-pro-image": {
      prompt: 0.002,
      completion: 0.012,
      costFunction: calculateTokenCost
    },
    "gemini-3-pro-image-preview": {
      prompt: 0.002,
      completion: 0.012,
      costFunction: calculateTokenCost
    },
    "gemini-3-pro-preview": {
      prompt: 0.002,
      prompt_tooltip: ">200k tokens: $4",
      completion: 0.012,
      completion_tooltip: ">200k tokens: $18",
      cache_creation: 0.0045,
      cache_read: 2e-4,
      cache_read_tooltip: ">200k tokens: $0.4",
      costFunction: calculateTokenCost
    },
    "gemini-3-flash-preview": {
      prompt: 5e-4,
      completion: 0.003,
      cache_creation: 0.001,
      cache_read: 5e-5,
      costFunction: calculateTokenCost
    },
    "gemini-3.1-pro-preview": {
      prompt: 0.002,
      prompt_tooltip: ">200k tokens: $4",
      completion: 0.012,
      completion_tooltip: ">200k tokens: $18",
      cache_creation: 0.0045,
      cache_read: 2e-4,
      cache_read_tooltip: ">200k tokens: $0.4",
      costFunction: calculateTokenCost
    },
    ...R.filter(e => e.cost).reduce((e, t) => (e[t.id] = t.cost, e), {})
  };
}
