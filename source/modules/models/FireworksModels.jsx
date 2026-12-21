import catalogData from "../catalogs/FireworksModels.json";
const t = {
  exports: {}
};
const exports = t.exports;
t.exports = catalogData;
const FireworksModelsApi = {
  ...t.exports,
  default: t.exports
};
export { FireworksModelsApi };
