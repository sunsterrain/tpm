/** Dollars for one million tokens of each kind. A kind that isn't listed is free. */
interface TokenPrices {
  prompt: number;
  completion: number;
  cacheRead?: number;
  cacheCreation?: number;
  imageCompletion?: number;
  /** Thinking tokens, for the models that charge them on top of the reply. */
  thinking?: number;
}

interface ModelPrices {
  /** Beginnings of the model names these prices are for. The first match in the list wins. */
  models: string[];
  prices: TokenPrices;
  /** Other prices for prompts with more tokens than `promptLimit`. */
  longPrompt?: { promptLimit: number; prices: TokenPrices };
  /** Other prices from a date on. */
  priceChange?: { date: string; prices: TokenPrices };
}

const GEMINI_PRICES: ModelPrices[] = [
  {
    models: ["gemini-4-neon"],
    prices: { prompt: 3, completion: 15, thinking: 15, cacheRead: 0.15 },
  },
  {
    models: ["gemini-4-hydrogen"],
    prices: { prompt: 1.5, completion: 7.5, thinking: 7.5, cacheRead: 0.075 },
  },
  {
    models: ["gemini-4-carbon", "gemini-4-argon"],
    prices: { prompt: 2, completion: 10, thinking: 10, cacheRead: 0.1 },
    priceChange: {
      date: "2026-12-01",
      prices: { prompt: 4, completion: 20, thinking: 20, cacheRead: 0.2 },
    },
  },
  {
    models: ["gemini-3.7-flash", "gemini-3.8-flash"],
    prices: { prompt: 0.75, completion: 3.75, cacheRead: 0.075, cacheCreation: 0.5 },
    priceChange: {
      date: "2027-01-01",
      prices: { prompt: 1.5, completion: 7.5, cacheRead: 0.15, cacheCreation: 1 },
    },
  },
  {
    models: ["gemini-nano-banana-2.1"],
    prices: { prompt: 1.5, completion: 7.5, imageCompletion: 30 },
  },
  {
    models: ["gemini-3.1-flash-image"],
    prices: { prompt: 0.5, completion: 3, imageCompletion: 60 },
  },
  {
    models: ["gemini-3.1-flash-lite-image"],
    prices: { prompt: 0.25, completion: 1.5, imageCompletion: 30 },
  },
  {
    models: ["gemini-3.1-flash"],
    prices: { prompt: 0.25, completion: 1.5, imageCompletion: 60 },
  },
  {
    models: ["gemini-3-flash"],
    prices: { prompt: 0.5, completion: 3, cacheRead: 0.05, cacheCreation: 1 },
  },
  {
    models: ["gemini-3-pro", "gemini-3.1-pro"],
    prices: { prompt: 2, completion: 12, cacheRead: 0.2, cacheCreation: 4.5, imageCompletion: 120 },
    longPrompt: {
      promptLimit: 200_000,
      prices: {
        prompt: 4,
        completion: 18,
        cacheRead: 0.4,
        cacheCreation: 4.5,
        imageCompletion: 120,
      },
    },
  },
  {
    models: ["gemini-2.5-pro"],
    prices: { prompt: 1.25, completion: 10, cacheRead: 0.31, cacheCreation: 4.5 },
    longPrompt: {
      promptLimit: 200_000,
      prices: { prompt: 2.5, completion: 15, cacheRead: 0.625, cacheCreation: 4.5 },
    },
  },
  {
    models: ["gemini-2.5-flash-lite"],
    prices: { prompt: 0.1, completion: 0.4, cacheRead: 0.025, cacheCreation: 1 },
  },
  {
    models: ["gemini-2.5-flash"],
    prices: { prompt: 0.3, completion: 2.5, cacheRead: 0.075, cacheCreation: 1 },
  },
  {
    models: ["gemini-1.5-flash-8b"],
    prices: { prompt: 0.0375, completion: 0.15, cacheRead: 0.01, cacheCreation: 0.25 },
    longPrompt: {
      promptLimit: 128_000,
      prices: { prompt: 0.075, completion: 0.3, cacheRead: 0.02, cacheCreation: 0.25 },
    },
  },
  {
    models: ["gemini-1.5-flash"],
    prices: { prompt: 0.075, completion: 0.3, cacheRead: 0.01875, cacheCreation: 1 },
    longPrompt: {
      promptLimit: 128_000,
      prices: { prompt: 0.15, completion: 0.6, cacheRead: 0.0375, cacheCreation: 1 },
    },
  },
  {
    models: ["gemini-1.5-pro"],
    prices: { prompt: 1.25, completion: 2.5, cacheRead: 0.3125, cacheCreation: 4.5 },
    longPrompt: {
      promptLimit: 128_000,
      prices: { prompt: 5, completion: 10, cacheRead: 0.625, cacheCreation: 4.5 },
    },
  },
];

function findPrices(model: string, promptTokens: number): TokenPrices | undefined {
  const entry = GEMINI_PRICES.find(({ models }) => models.some((name) => model.startsWith(name)));
  if (!entry) return undefined;
  const { prices, longPrompt, priceChange } = entry;
  if (longPrompt && promptTokens > longPrompt.promptLimit) return longPrompt.prices;
  if (priceChange && new Date() >= new Date(priceChange.date)) return priceChange.prices;
  return prices;
}

/** What a reply from a Gemini model cost, in dollars. */
export function calculateTokenCost({
  promptTokens,
  completionTokens,
  cacheCreationTokens = 0,
  cacheReadTokens = 0,
  imageCompletionTokens = 0,
  thinkingTokens = 0,
  model,
}: {
  promptTokens: any;
  completionTokens: any;
  cacheCreationTokens?: number;
  cacheReadTokens?: number;
  imageCompletionTokens?: number;
  thinkingTokens?: number;
  model: string;
}) {
  const prices = findPrices(model, promptTokens);
  if (!prices) return 0;
  return (
    (prices.prompt * promptTokens +
      prices.completion * completionTokens +
      (prices.thinking ?? 0) * thinkingTokens +
      (prices.cacheRead ?? 0) * cacheReadTokens +
      (prices.cacheCreation ?? 0) * cacheCreationTokens +
      (prices.imageCompletion ?? 0) * imageCompletionTokens) /
    1_000_000
  );
}
