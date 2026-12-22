import catalogData from "../catalogs/BuiltInPluginCatalog.json";
const BuiltInPluginCatalog = catalogData;
const BuiltInPluginCatalogApi = {
  ...BuiltInPluginCatalog,
  default: BuiltInPluginCatalog,
};
export { BuiltInPluginCatalogApi };
export { BuiltInPluginCatalog as default };
