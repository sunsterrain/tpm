import catalogData from "../catalogs/SimplifiedChineseTranslations.json";
const n = {
  exports: {}
};
const exports = n.exports;
n.exports = {
  messages: catalogData
};
const SimplifiedChineseTranslationsApi = {
  ...n.exports,
  default: n.exports
};
export { SimplifiedChineseTranslationsApi };
