import catalogData from "../catalogs/ItalianTranslations.json";
const e = {
  exports: {}
};
const exports = e.exports;
e.exports = {
  messages: catalogData
};
const ItalianTranslationsApi = {
  ...e.exports,
  default: e.exports
};
export { ItalianTranslationsApi };
