import catalogData from "../catalogs/OpenCodeGoModels.json";
const t = {
  exports: {}
};
const exports = t.exports;
t.exports = catalogData;
const OpenCodeGoModelsApi = {
  ...t.exports,
  default: t.exports
};
export { OpenCodeGoModelsApi };
