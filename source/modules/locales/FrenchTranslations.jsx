import catalogData from "../catalogs/FrenchTranslations.json";
const s = {
  exports: {}
};
const exports = s.exports;
s.exports = {
  messages: catalogData
};
const FrenchTranslationsApi = {
  ...s.exports,
  default: s.exports
};
export { FrenchTranslationsApi };
