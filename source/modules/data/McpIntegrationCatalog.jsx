import catalogData from "../catalogs/McpIntegrationCatalog.json";
const options = {
  exports: {},
};
const exports = options.exports;
options.exports = catalogData;
const McpIntegrationCatalog = options.exports;
export { McpIntegrationCatalog as default };
