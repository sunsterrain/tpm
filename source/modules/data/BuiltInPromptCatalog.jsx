import catalogData from "../catalogs/BuiltInPromptCatalog.json";
const options = {
  exports: {},
};
const exports = options.exports;
options.exports = catalogData;
const BuiltInPromptCatalog = options.exports;
export { BuiltInPromptCatalog as default };
