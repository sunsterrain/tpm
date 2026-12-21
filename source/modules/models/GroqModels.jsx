import catalogData from "../catalogs/GroqModels.json";
const t = {
  exports: {}
};
const exports = t.exports;
t.exports = catalogData;
const GroqModelsApi = {
  ...t.exports,
  default: t.exports
};
export { GroqModelsApi };
