import catalogData from "../catalogs/OllamaCloudModels.json";
const t = {
  exports: {}
};
const exports = t.exports;
t.exports = catalogData;
const OllamaCloudModelsApi = {
  ...t.exports,
  default: t.exports
};
export { OllamaCloudModelsApi };
