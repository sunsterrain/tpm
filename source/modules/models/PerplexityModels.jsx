import catalogData from "../catalogs/PerplexityModels.json";
const t = {
  exports: {}
};
const exports = t.exports;
t.exports = catalogData;
const PerplexityModelsApi = {
  ...t.exports,
  default: t.exports
};
export { PerplexityModelsApi };
