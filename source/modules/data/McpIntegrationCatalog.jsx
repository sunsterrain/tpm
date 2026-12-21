import catalogData from "../catalogs/McpIntegrationCatalog.json";
const t = {
  exports: {}
};
const exports = t.exports;
t.exports = catalogData;
const McpIntegrationCatalogApi = {
  ...t.exports,
  default: t.exports
};
export { McpIntegrationCatalogApi };
