import catalogData from "../catalogs/GermanFormalTranslations.json";
const n = {
  exports: {}
};
const exports = n.exports;
n.exports = {
  messages: catalogData
};
const GermanFormalTranslationsApi = {
  ...n.exports,
  default: n.exports
};
export { GermanFormalTranslationsApi };
