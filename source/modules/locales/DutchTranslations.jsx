import catalogData from "../catalogs/DutchTranslations.json";
const n = {
  exports: {}
};
const exports = n.exports;
n.exports = {
  messages: catalogData
};
const DutchTranslationsApi = {
  ...n.exports,
  default: n.exports
};
export { DutchTranslationsApi };
