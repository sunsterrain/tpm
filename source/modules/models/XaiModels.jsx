import catalogData from "../catalogs/XaiModels.json";
const t = {
  exports: {}
};
const exports = t.exports;
t.exports = catalogData;
const XaiModelsApi = {
  ...t.exports,
  default: t.exports
};
export { XaiModelsApi };
