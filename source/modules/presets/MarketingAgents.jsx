import catalogData from "../catalogs/MarketingAgents.json";
const t = {
  exports: {}
};
const exports = t.exports;
t.exports = catalogData;
const MarketingAgentsApi = {
  ...t.exports,
  default: t.exports
};
export { MarketingAgentsApi };
