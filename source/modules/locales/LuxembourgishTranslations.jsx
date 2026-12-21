import catalogData from "../catalogs/LuxembourgishTranslations.json";
const options = {
  exports: {},
};
const exports = options.exports;
options.exports = {
  messages: catalogData,
};
const LuxembourgishTranslations = options.exports;
const LuxembourgishTranslationsApi = {
  ...options.exports,
  default: LuxembourgishTranslations,
};
export { LuxembourgishTranslationsApi };
