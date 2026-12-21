export let formatTokenCount = (value2) =>
  value2 >= 1e6
    ? `${(value2 / 1e6).toFixed(0)}M`
    : value2 >= 1e3
      ? `${(value2 / 1e3).toFixed(0)}K`
      : value2;
