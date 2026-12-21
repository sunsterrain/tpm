import catalogData from "../catalogs/BuiltInPromptCatalog.json";
const t = {
  exports: {}
};
const exports = t.exports;
t.exports = catalogData;
const BuiltInPromptCatalogApi = {
  ...t.exports,
  default: t.exports
};
export { BuiltInPromptCatalogApi };
