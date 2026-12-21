import catalogData from "../catalogs/BuiltInPluginCatalog.json";
const options = {
  exports: {},
};
const exports = options.exports;
options.exports = catalogData;
const BuiltInPluginCatalog = options.exports;
const BuiltInPluginCatalogApi = {
  ...options.exports,
  default: BuiltInPluginCatalog,
};
export { BuiltInPluginCatalogApi };
export { BuiltInPluginCatalog as default };
