let WebSearchActionLabelsApi;
WebSearchActionLabelsApi = {
  e: /^Find "(.*)" in (\S+)$/s,
  q: /^Open (\S+)$/,
  J: /^Read page (\S+)$/,
  G: /^Search "(.*)"$/s,
  X: ({
    pattern,
    url
  }) => `Find "${pattern}" in ${url}`,
  w: o => `Open ${o}`,
  L: o => `Read page ${o}`,
  s: o => `Search "${o}"`
};
export { WebSearchActionLabelsApi };
