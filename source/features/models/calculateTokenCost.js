export const calculateTokenCost = ({
  promptTokens,
  completionTokens,
  cacheCreationTokens = 0,
  cacheReadTokens = 0,
  imageCompletionTokens = 0,
  thinkingTokens = 0,
  model,
}) => {
  if (model.startsWith("gemini-4-neon"))
    return (
      (3 * promptTokens +
        15 * (completionTokens + thinkingTokens) +
        0.15 * cacheReadTokens) /
      1_000_000
    );
  if (model.startsWith("gemini-4-hydrogen"))
    return (
      (1.5 * promptTokens +
        7.5 * (completionTokens + thinkingTokens) +
        0.075 * cacheReadTokens) /
      1_000_000
    );
  if (
    model.startsWith("gemini-4-carbon") ||
    model.startsWith("gemini-4-argon")
  ) {
    const date = new Date("2026-12-01");
    const isBeforePriceChange = new Date() < date;
    return (
      ((isBeforePriceChange ? 2 : 4) * promptTokens +
        (isBeforePriceChange ? 10 : 20) * (completionTokens + thinkingTokens) +
        (isBeforePriceChange ? 0.1 : 0.2) * cacheReadTokens) /
      1_000_000
    );
  }
  if (
    model.startsWith("gemini-3.7-flash") ||
    model.startsWith("gemini-3.8-flash")
  ) {
    const date = new Date("2027-01-01");
    const isBeforePriceChange = new Date() < date;
    return (
      ((isBeforePriceChange ? 0.75 : 1.5) * promptTokens +
        (isBeforePriceChange ? 3.75 : 7.5) * completionTokens +
        (isBeforePriceChange ? 0.075 : 0.15) * cacheReadTokens +
        (isBeforePriceChange ? 0.5 : 1) * cacheCreationTokens) /
      1_000_000
    );
  }
  if (model.startsWith("gemini-nano-banana-2.1"))
    return (
      (1.5 * promptTokens +
        7.5 * completionTokens +
        30 * imageCompletionTokens) /
      1_000_000
    );
  if (model.startsWith("gemini-3.1-flash-image"))
    return (
      (0.5 * promptTokens + 3 * completionTokens + 60 * imageCompletionTokens) /
      1_000_000
    );
  if (model.startsWith("gemini-3.1-flash-lite-image"))
    return (
      (0.25 * promptTokens +
        1.5 * completionTokens +
        30 * imageCompletionTokens) /
      1_000_000
    );
  if (model.startsWith("gemini-3.1-flash"))
    return (
      (0.25 * promptTokens +
        1.5 * completionTokens +
        60 * imageCompletionTokens) /
      1_000_000
    );
  if (model.startsWith("gemini-3-flash"))
    return (
      (0.5 * promptTokens +
        3 * completionTokens +
        0.05 * cacheReadTokens +
        +cacheCreationTokens) /
      1_000_000
    );
  if (model.startsWith("gemini-3-pro") || model.startsWith("gemini-3.1-pro")) {
    if (promptTokens <= 200_000)
      return (
        (2 * promptTokens +
          12 * completionTokens +
          0.2 * cacheReadTokens +
          4.5 * cacheCreationTokens +
          120 * imageCompletionTokens) /
        1_000_000
      );
    else
      return (
        (4 * promptTokens +
          18 * completionTokens +
          0.4 * cacheReadTokens +
          4.5 * cacheCreationTokens +
          120 * imageCompletionTokens) /
        1_000_000
      );
  }
  if (model.startsWith("gemini-2.5-pro")) {
    if (promptTokens <= 200_000)
      return (
        (1.25 * promptTokens +
          10 * completionTokens +
          0.31 * cacheReadTokens +
          4.5 * cacheCreationTokens) /
        1_000_000
      );
    else
      return (
        (2.5 * promptTokens +
          15 * completionTokens +
          0.625 * cacheReadTokens +
          4.5 * cacheCreationTokens) /
        1_000_000
      );
  }
  if (model.startsWith("gemini-2.5-flash-lite"))
    return (
      (0.1 * promptTokens +
        0.4 * completionTokens +
        0.025 * cacheReadTokens +
        +cacheCreationTokens) /
      1_000_000
    );
  if (model.startsWith("gemini-2.5-flash"))
    return (
      (0.3 * promptTokens +
        2.5 * completionTokens +
        0.075 * cacheReadTokens +
        +cacheCreationTokens) /
      1_000_000
    );
  if (model.startsWith("gemini-1.5-flash-8b")) {
    if (promptTokens <= 128_000)
      return (
        (0.0375 * promptTokens +
          0.15 * completionTokens +
          0.25 * cacheCreationTokens +
          0.01 * cacheReadTokens) /
        1_000_000
      );
    else
      return (
        (0.075 * promptTokens +
          0.3 * completionTokens +
          0.25 * cacheCreationTokens +
          0.02 * cacheReadTokens) /
        1_000_000
      );
  }
  if (model.startsWith("gemini-1.5-flash")) {
    if (promptTokens <= 128_000)
      return (
        (0.075 * promptTokens +
          0.3 * completionTokens +
          +cacheCreationTokens +
          0.01875 * cacheReadTokens) /
        1_000_000
      );
    else
      return (
        (0.15 * promptTokens +
          0.6 * completionTokens +
          +cacheCreationTokens +
          0.0375 * cacheReadTokens) /
        1_000_000
      );
  }
  if (model.startsWith("gemini-1.5-pro")) {
    if (promptTokens <= 128_000)
      return (
        (1.25 * promptTokens +
          2.5 * completionTokens +
          4.5 * cacheCreationTokens +
          0.3125 * cacheReadTokens) /
        1_000_000
      );
    else
      return (
        (5 * promptTokens +
          10 * completionTokens +
          4.5 * cacheCreationTokens +
          0.625 * cacheReadTokens) /
        1_000_000
      );
  }
  return 0;
};
