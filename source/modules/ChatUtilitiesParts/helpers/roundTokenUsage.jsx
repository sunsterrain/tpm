export const roundTokenUsage = (tokenUsage) =>
  tokenUsage
    ? Object.keys(tokenUsage).reduce((accumulator, tokenUsageKey) => {
        if (typeof tokenUsage[tokenUsageKey] == "number") {
          accumulator[tokenUsageKey] =
            Math.round(1e4 * tokenUsage[tokenUsageKey]) / 1e4;
        } else {
          accumulator[tokenUsageKey] = tokenUsage[tokenUsageKey];
        }
        return accumulator;
      }, {})
    : tokenUsage;
