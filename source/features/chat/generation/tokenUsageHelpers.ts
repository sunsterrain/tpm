export const roundTokenUsage = (tokenUsage: any) =>
  tokenUsage
    ? Object.keys(tokenUsage).reduce<Record<string, any>>((accumulator, tokenUsageKey) => {
        if (typeof tokenUsage[tokenUsageKey] == "number") {
          accumulator[tokenUsageKey] = Math.round(10_000 * tokenUsage[tokenUsageKey]) / 10_000;
        } else {
          accumulator[tokenUsageKey] = tokenUsage[tokenUsageKey];
        }
        return accumulator;
      }, {})
    : tokenUsage;
