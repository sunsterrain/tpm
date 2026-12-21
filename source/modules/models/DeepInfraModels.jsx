import catalogData from "../catalogs/DeepInfraModels.json";
const t = {
  exports: {}
};
const exports = t.exports;
t.exports = catalogData;
const DeepInfraModelsApi = {
  ...t.exports,
  default: t.exports
};
export { DeepInfraModelsApi };
