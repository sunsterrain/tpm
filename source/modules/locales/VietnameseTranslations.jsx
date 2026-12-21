import catalogData from "../catalogs/VietnameseTranslations.json";
const options = {
  exports: {},
};
const exports = options.exports;
options.exports = {
  messages: catalogData,
};
const VietnameseTranslations = options.exports;
const VietnameseTranslationsApi = {
  ...options.exports,
  default: VietnameseTranslations,
};
export { VietnameseTranslationsApi };
