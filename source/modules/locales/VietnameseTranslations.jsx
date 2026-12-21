import catalogData from "../catalogs/VietnameseTranslations.json";
const h = {
  exports: {}
};
const exports = h.exports;
h.exports = {
  messages: catalogData
};
const VietnameseTranslationsApi = {
  ...h.exports,
  default: h.exports
};
export { VietnameseTranslationsApi };
