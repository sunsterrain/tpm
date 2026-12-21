import catalogData from "../catalogs/GreekTranslations.json";
const n = {
  exports: {},
};
const exports = n.exports;
n.exports = {
  messages: catalogData,
};
const GreekTranslations = n.exports;
const GreekTranslationsApi = {
  ...n.exports,
  default: GreekTranslations,
};
export { GreekTranslationsApi };
