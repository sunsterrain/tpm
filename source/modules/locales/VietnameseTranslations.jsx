import catalogData from "../catalogs/VietnameseTranslations.json";
const h = {
  exports: {},
};
const exports = h.exports;
h.exports = {
  messages: catalogData,
};
const VietnameseTranslations = h.exports;
const VietnameseTranslationsApi = {
  ...h.exports,
  default: VietnameseTranslations,
};
export { VietnameseTranslationsApi };
