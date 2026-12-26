import catalogData from "./BuiltInPluginCatalog.json";

const BuiltInPluginCatalog = catalogData;
const BuiltInPluginCatalogApi = {
  ...BuiltInPluginCatalog,
  default: BuiltInPluginCatalog,
};

export default BuiltInPluginCatalog;
