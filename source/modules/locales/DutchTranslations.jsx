import catalogData from "../catalogs/DutchTranslations.json";
const options = {
  exports: {},
};
const exports = options.exports;
options.exports = {
  messages: catalogData,
};
const DutchTranslations = options.exports;
const DutchTranslationsApi = {
  ...options.exports,
  default: DutchTranslations,
};
export { DutchTranslationsApi };
