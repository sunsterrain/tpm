import catalogData from "../catalogs/LegalAgents.json";
const t = {
  exports: {}
};
const exports = t.exports;
t.exports = catalogData;
const LegalAgentsApi = {
  ...t.exports,
  default: t.exports
};
export { LegalAgentsApi };
