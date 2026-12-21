import catalogData from "../catalogs/DesignAgents.json";
const t = {
  exports: {}
};
const exports = t.exports;
t.exports = catalogData;
const DesignAgentsApi = {
  ...t.exports,
  default: t.exports
};
export { DesignAgentsApi };
