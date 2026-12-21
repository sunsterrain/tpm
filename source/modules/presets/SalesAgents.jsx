import catalogData from "../catalogs/SalesAgents.json";
const t = {
  exports: {}
};
const exports = t.exports;
t.exports = catalogData;
const SalesAgentsApi = {
  ...t.exports,
  default: t.exports
};
export { SalesAgentsApi };
