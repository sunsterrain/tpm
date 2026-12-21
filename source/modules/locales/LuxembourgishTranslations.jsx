import catalogData from "../catalogs/LuxembourgishTranslations.json";
const n = {
  exports: {},
};
const exports = n.exports;
n.exports = {
  messages: catalogData,
};
const LuxembourgishTranslations = n.exports;
const LuxembourgishTranslationsApi = {
  ...n.exports,
  default: LuxembourgishTranslations,
};
export { LuxembourgishTranslationsApi };
