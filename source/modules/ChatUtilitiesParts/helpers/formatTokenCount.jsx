export const formatTokenCount = (contextLength) =>
  contextLength >= 1e6
    ? `${(contextLength / 1e6).toFixed(0)}M`
    : contextLength >= 1e3
      ? `${(contextLength / 1e3).toFixed(0)}K`
      : contextLength;
