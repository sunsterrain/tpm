import catalogData from "../catalogs/FrenchTranslations.json";
const s = {
  exports: {},
};
const exports = s.exports;
s.exports = {
  messages: catalogData,
};
const FrenchTranslations = s.exports;
const FrenchTranslationsApi = {
  ...s.exports,
  default: FrenchTranslations,
};
export { FrenchTranslationsApi };
