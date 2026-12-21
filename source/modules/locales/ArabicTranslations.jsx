import catalogData from "../catalogs/ArabicTranslations.json";
const o = {
  exports: {},
};
const exports = o.exports;
o.exports = {
  messages: catalogData,
};
const ArabicTranslations = o.exports;
const ArabicTranslationsApi = {
  ...o.exports,
  default: ArabicTranslations,
};
export { ArabicTranslationsApi };
