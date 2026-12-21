import catalogData from "../catalogs/DutchTranslations.json";
const n = {
  exports: {},
};
const exports = n.exports;
n.exports = {
  messages: catalogData,
};
const DutchTranslations = n.exports;
const DutchTranslationsApi = {
  ...n.exports,
  default: DutchTranslations,
};
export { DutchTranslationsApi };
