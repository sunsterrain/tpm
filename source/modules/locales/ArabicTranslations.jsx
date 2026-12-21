import catalogData from "../catalogs/ArabicTranslations.json";
const o = {
  exports: {}
};
const exports = o.exports;
o.exports = {
  messages: catalogData
};
const ArabicTranslationsApi = {
  ...o.exports,
  default: o.exports
};
export { ArabicTranslationsApi };
