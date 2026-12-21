import catalogData from "../catalogs/HumanResourcesAgents.json";
const t = {
  exports: {}
};
const exports = t.exports;
t.exports = catalogData;
const HumanResourcesAgentsApi = {
  ...t.exports,
  default: t.exports
};
export { HumanResourcesAgentsApi };
