import catalogData from "../catalogs/ArabicTranslations.json";
const options = {
  exports: {},
};
const exports = options.exports;
options.exports = {
  messages: catalogData,
};
const ArabicTranslations = options.exports;
const ArabicTranslationsApi = {
  ...options.exports,
  default: ArabicTranslations,
};
export { ArabicTranslationsApi };
