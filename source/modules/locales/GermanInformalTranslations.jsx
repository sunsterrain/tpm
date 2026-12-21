import catalogData from "../catalogs/GermanInformalTranslations.json";
const options = {
  exports: {},
};
const exports = options.exports;
options.exports = {
  messages: catalogData,
};
const GermanInformalTranslations = options.exports;
const GermanInformalTranslationsApi = {
  ...options.exports,
  default: GermanInformalTranslations,
};
export { GermanInformalTranslationsApi };
