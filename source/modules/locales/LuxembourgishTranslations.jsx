import catalogData from "../catalogs/LuxembourgishTranslations.json";
const n = {
  exports: {}
};
const exports = n.exports;
n.exports = {
  messages: catalogData
};
const LuxembourgishTranslationsApi = {
  ...n.exports,
  default: n.exports
};
export { LuxembourgishTranslationsApi };
