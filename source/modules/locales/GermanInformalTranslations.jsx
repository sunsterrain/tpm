import catalogData from "../catalogs/GermanInformalTranslations.json";
const n = {
  exports: {}
};
const exports = n.exports;
n.exports = {
  messages: catalogData
};
const GermanInformalTranslationsApi = {
  ...n.exports,
  default: n.exports
};
export { GermanInformalTranslationsApi };
