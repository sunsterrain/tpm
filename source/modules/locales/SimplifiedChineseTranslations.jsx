import catalogData from "../catalogs/SimplifiedChineseTranslations.json";
const n = {
  exports: {},
};
const exports = n.exports;
n.exports = {
  messages: catalogData,
};
const SimplifiedChineseTranslations = n.exports;
const SimplifiedChineseTranslationsApi = {
  ...n.exports,
  default: SimplifiedChineseTranslations,
};
export { SimplifiedChineseTranslationsApi };
