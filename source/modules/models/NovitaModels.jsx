import catalogData from "../catalogs/NovitaModels.json";
const t = {
  exports: {}
};
const exports = t.exports;
t.exports = catalogData;
const NovitaModelsApi = {
  ...t.exports,
  default: t.exports
};
export { NovitaModelsApi };
