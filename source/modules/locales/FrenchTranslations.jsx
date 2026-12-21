import catalogData from "../catalogs/FrenchTranslations.json";
const options = {
  exports: {},
};
const exports = options.exports;
options.exports = {
  messages: catalogData,
};
const FrenchTranslations = options.exports;
const FrenchTranslationsApi = {
  ...options.exports,
  default: FrenchTranslations,
};
export { FrenchTranslationsApi };
