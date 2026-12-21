import catalogData from "../catalogs/GreekTranslations.json";
const n = {
  exports: {}
};
const exports = n.exports;
n.exports = {
  messages: catalogData
};
const GreekTranslationsApi = {
  ...n.exports,
  default: n.exports
};
export { GreekTranslationsApi };
