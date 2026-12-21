import catalogData from "../catalogs/GermanInformalTranslations.json";
const n = {
  exports: {},
};
const exports = n.exports;
n.exports = {
  messages: catalogData,
};
const GermanInformalTranslations = n.exports;
const GermanInformalTranslationsApi = {
  ...n.exports,
  default: GermanInformalTranslations,
};
export { GermanInformalTranslationsApi };
