import catalogData from "../catalogs/AlibabaCloudModels.json";
const t = {
  exports: {}
};
const exports = t.exports;
t.exports = catalogData;
const AlibabaCloudModelsApi = {
  ...t.exports,
  default: t.exports
};
export { AlibabaCloudModelsApi };
