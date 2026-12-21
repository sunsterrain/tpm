import catalogData from "../catalogs/OpenRouterModels.json";
const t = {
  exports: {}
};
const exports = t.exports;
t.exports = catalogData;
const OpenRouterModelsApi = {
  ...t.exports,
  default: t.exports
};
export { OpenRouterModelsApi };
