import catalogData from "../catalogs/SimplifiedChineseTranslations.json";
const options = {
  exports: {},
};
const exports = options.exports;
options.exports = {
  messages: catalogData,
};
const SimplifiedChineseTranslations = options.exports;
const SimplifiedChineseTranslationsApi = {
  ...options.exports,
  default: SimplifiedChineseTranslations,
};
export { SimplifiedChineseTranslationsApi };
