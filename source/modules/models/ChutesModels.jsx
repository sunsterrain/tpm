import catalogData from "../catalogs/ChutesModels.json";
const t = {
  exports: {}
};
const exports = t.exports;
t.exports = catalogData;
const ChutesModelsApi = {
  ...t.exports,
  default: t.exports
};
export { ChutesModelsApi };
