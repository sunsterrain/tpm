import catalogData from "../catalogs/ZaiModels.json";
const t = {
  exports: {}
};
const exports = t.exports;
t.exports = catalogData;
const ZaiModelsApi = {
  ...t.exports,
  default: t.exports
};
export { ZaiModelsApi };
