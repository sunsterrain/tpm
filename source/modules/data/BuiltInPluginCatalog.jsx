import catalogData from "../catalogs/BuiltInPluginCatalog.json";
const t = {
  exports: {}
};
const exports = t.exports;
t.exports = catalogData;
const BuiltInPluginCatalogApi = {
  ...t.exports,
  default: t.exports
};
export { BuiltInPluginCatalogApi };
