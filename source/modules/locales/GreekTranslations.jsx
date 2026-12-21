import catalogData from "../catalogs/GreekTranslations.json";
const options = {
  exports: {},
};
const exports = options.exports;
options.exports = {
  messages: catalogData,
};
const GreekTranslations = options.exports;
const GreekTranslationsApi = {
  ...options.exports,
  default: GreekTranslations,
};
export { GreekTranslationsApi };
