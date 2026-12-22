import catalogData from "../catalogs/BuiltInPluginCatalog.json";
const BuiltInPluginCatalog = catalogData;
const BuiltInPluginCatalogApi = {
  ...BuiltInPluginCatalog,
  default: BuiltInPluginCatalog,
};
export { BuiltInPluginCatalog as default };
