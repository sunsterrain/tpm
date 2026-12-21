import catalogData from "../catalogs/GermanFormalTranslations.json";
const options = {
  exports: {},
};
const exports = options.exports;
options.exports = {
  messages: catalogData,
};
const GermanFormalTranslations = options.exports;
const GermanFormalTranslationsApi = {
  ...options.exports,
  default: GermanFormalTranslations,
};
export { GermanFormalTranslationsApi };
