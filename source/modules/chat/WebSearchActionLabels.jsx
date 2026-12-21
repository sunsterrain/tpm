const WebSearchActionLabels_e = /^Find "(.*)" in (\S+)$/s;
const WebSearchActionLabels_q = /^Open (\S+)$/;
const WebSearchActionLabels_J = /^Read page (\S+)$/;
const WebSearchActionLabels_G = /^Search "(.*)"$/s;
const WebSearchActionLabels_X = ({
  pattern,
  url
}) => `Find "${pattern}" in ${url}`;
const WebSearchActionLabels_w = o => `Open ${o}`;
const WebSearchActionLabels_L = o => `Read page ${o}`;
const WebSearchActionLabels_s = o => `Search "${o}"`;
export { WebSearchActionLabels_G, WebSearchActionLabels_e, WebSearchActionLabels_q, WebSearchActionLabels_J, WebSearchActionLabels_s, WebSearchActionLabels_L, WebSearchActionLabels_w, WebSearchActionLabels_X };
