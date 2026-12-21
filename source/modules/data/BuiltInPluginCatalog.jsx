import catalogData from "../catalogs/BuiltInPluginCatalog.json";
const t = {
  exports: {},
};
const exports = t.exports;
t.exports = catalogData;
const BuiltInPluginCatalog = t.exports;
const BuiltInPluginCatalogApi = {
  ...t.exports,
  default: BuiltInPluginCatalog,
};
export { BuiltInPluginCatalogApi };
export { BuiltInPluginCatalog as default };
