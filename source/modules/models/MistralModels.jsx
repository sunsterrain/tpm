import catalogData from "../catalogs/MistralModels.json";
const t = {
  exports: {}
};
const exports = t.exports;
t.exports = catalogData;
const MistralModelsApi = {
  ...t.exports,
  default: t.exports
};
export { MistralModelsApi };
